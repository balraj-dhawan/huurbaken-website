'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm, useWatch, type FieldErrors } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { pathFor, type Locale } from '@/i18n/routes';
import type { Dictionary, ErrorCode } from '@/i18n/dictionaries/types';
import {
  leadOptions,
  leadSchema,
  needsUnits,
  type LeadInput,
} from '@/lib/lead-schema';
import { track } from '@/lib/track';
import { Arrow } from './icons';

const stepFields = [
  ['type', 'city', 'postcode', 'units', 'tenancy'],
  ['reason', 'timeline', 'notes'],
  ['name', 'email', 'phone', 'method', 'consent'],
] as const;
const compactFields = [
  'type',
  'city',
  'name',
  'email',
  'phone',
  'consent',
] as const;

function draft(mode: LeadInput['mode']): LeadInput {
  return {
    mode,
    type: '',
    city: '',
    postcode: '',
    units: '',
    tenancy: '',
    reason: '',
    timeline: '',
    notes: '',
    name: '',
    email: '',
    phone: '',
    method: '',
    consent: false,
    website: '',
    startedAt: Date.now(),
  };
}

export function LeadForm({
  locale,
  copy,
  demo,
  compact = false,
}: {
  locale: Locale;
  copy: Dictionary['form'];
  demo: string;
  compact?: boolean;
}) {
  const mode = compact ? 'compact' : 'full';
  const key = `hb-draft-${mode}`;
  const id = useId();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [network, setNetwork] = useState('');
  const [complete, setComplete] = useState(false);
  const focusHeading = useRef(false);
  const animateStep = useRef(false);
  const stepPanel = useRef<HTMLDivElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const started = useRef(false);
  const sending = useRef(false);
  const {
    control,
    register,
    reset,
    getValues,
    getFieldState,
    subscribe,
    handleSubmit,
    trigger,
    setFocus,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    defaultValues: draft(mode),
    shouldFocusError: false,
  });
  const type = useWatch({ control, name: 'type' });

  useEffect(() => {
    try {
      const stored = sessionStorage.getItem(key);
      if (!stored) return;
      const saved = JSON.parse(stored);
      reset({ ...draft(mode), ...saved.values, mode, website: '' });
      if (
        !compact &&
        Number.isInteger(saved.step) &&
        saved.step >= 0 &&
        saved.step <= 2
      ) {
        queueMicrotask(() => setStep(saved.step));
      }
    } catch {
      /* Local storage is optional. */
    }
  }, [compact, key, mode, reset]);

  useEffect(() => {
    function persist(values: LeadInput) {
      const { website: _website, ...saved } = values;
      void _website;
      try {
        sessionStorage.setItem(key, JSON.stringify({ step, values: saved }));
      } catch {
        /* Local storage is optional. */
      }
    }
    const unsubscribe = subscribe({
      formState: { values: true },
      callback: ({ values }) => persist(values),
    });
    return unsubscribe;
  }, [key, step, subscribe]);

  useEffect(() => {
    if (focusHeading.current) {
      focusHeading.current = false;
      heading.current?.focus();
    }

    if (!animateStep.current) return;
    animateStep.current = false;
    const panel = stepPanel.current;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!panel || reducedMotion.matches) return;

    void import('motion/mini')
      .then(({ animate }) => {
        if (panel.isConnected && !reducedMotion.matches) {
          animate(
            panel,
            { opacity: [0.75, 1], transform: ['translateY(4px)', 'none'] },
            { duration: 0.18 },
          );
        }
      })
      .catch(() => {
        // Form controls remain usable if the animation cannot load.
      });
  }, [step]);

  function markStart() {
    if (started.current) return;
    started.current = true;
    track('form_start', { locale, mode });
  }

  function moveTo(next: number, focus = true) {
    focusHeading.current = focus;
    animateStep.current = next !== step;
    setNetwork('');
    setStep(next);
    try {
      const { website: _website, ...values } = getValues();
      void _website;
      sessionStorage.setItem(key, JSON.stringify({ step: next, values }));
    } catch {
      /* Local storage is optional. */
    }
    track('form_step', { locale, mode, step: next + 1 });
  }

  function showErrors(
    fieldErrors: FieldErrors<LeadInput> | Record<string, string>,
  ) {
    const fields = compact ? compactFields : stepFields.flat();
    const field = fields.find((item) => fieldErrors[item]);
    if (field) {
      const targetStep = stepFields.findIndex((group) =>
        group.some((item) => item === field),
      );
      if (!compact && targetStep !== step) {
        moveTo(targetStep, false);
        requestAnimationFrame(() => setFocus(field));
      } else setFocus(field);
    } else if (fieldErrors.startedAt) {
      setNetwork(copy.errors.fast);
    } else {
      setNetwork(copy.errors.invalid);
    }
  }

  async function advance() {
    const fields = stepFields[step];
    if (await trigger([...fields])) moveTo(step + 1);
    else {
      const first = fields.find((field) => getFieldState(field).invalid);
      if (first) setFocus(first);
    }
  }

  async function submit(values: LeadInput) {
    if (sending.current) return;
    sending.current = true;
    setNetwork('');
    try {
      const response = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const result = await response.json();
      if (response.ok && result.ok && typeof result.reference === 'string') {
        try {
          sessionStorage.removeItem(key);
          sessionStorage.setItem('hb-reference', result.reference);
        } catch {
          /* The confirmation remains available without a saved reference. */
        }
        setComplete(true);
        track('lead_submit_success', { locale, mode });
        router.push(pathFor(locale, 'thanks'));
        return;
      }
      if (response.status === 400 && result.errors) {
        const fieldErrors = result.errors as Record<string, string>;
        const allowed = [...stepFields.flat(), 'startedAt'] as const;
        for (const field of allowed)
          if (fieldErrors[field])
            setError(field, { message: fieldErrors[field] });
        showErrors(fieldErrors);
      } else {
        setNetwork(response.status === 429 ? copy.rate : copy.network);
      }
    } catch {
      setNetwork(copy.network);
    } finally {
      sending.current = false;
    }
  }

  function field(
    name: keyof typeof copy.labels,
    render: (attributes: {
      id: string;
      'aria-invalid': boolean;
      'aria-describedby'?: string;
    }) => ReactNode,
    optional = false,
  ) {
    const message = errors[name]?.message;
    const error = message
      ? (copy.errors[message as ErrorCode] ?? copy.errors.invalid)
      : undefined;
    const inputId = `${id}-${name}`;
    return (
      <div className={`field field-${name}`}>
        <label htmlFor={inputId}>
          {copy.labels[name]}
          {optional && <span> · {copy.optional}</span>}
        </label>
        {render({
          id: inputId,
          'aria-invalid': Boolean(error),
          'aria-describedby': error ? `${inputId}-error` : undefined,
        })}
        {error && (
          <p className="field-error" id={`${inputId}-error`}>
            {error}
          </p>
        )}
      </div>
    );
  }

  function select(name: keyof typeof leadOptions, optional = false) {
    return field(
      name,
      (attrs) => (
        <select {...attrs} {...register(name)}>
          <option value="">{copy.select}</option>
          {leadOptions[name].map((value, index) => (
            <option key={value} value={value}>
              {copy.options[name][index]}
            </option>
          ))}
        </select>
      ),
      optional,
    );
  }

  const consentError = errors.consent ? copy.errors.consent : undefined;
  const contact = (
    <>
      {field('name', (attrs) => (
        <input
          {...attrs}
          {...register('name')}
          autoComplete="name"
          maxLength={120}
        />
      ))}
      {field(
        'email',
        (attrs) => (
          <input
            {...attrs}
            {...register('email')}
            type="email"
            autoComplete="email"
            maxLength={254}
            aria-describedby={[attrs['aria-describedby'], `${id}-hint`]
              .filter(Boolean)
              .join(' ')}
          />
        ),
        true,
      )}
      {field(
        'phone',
        (attrs) => (
          <input
            {...attrs}
            {...register('phone')}
            type="tel"
            autoComplete="tel"
            maxLength={40}
            aria-describedby={[attrs['aria-describedby'], `${id}-hint`]
              .filter(Boolean)
              .join(' ')}
          />
        ),
        true,
      )}
      <p id={`${id}-hint`} className="form-hint">
        {copy.contactHint}
      </p>
      {!compact && select('method', true)}
      <div className="consent-box">
        <label>
          <input
            type="checkbox"
            id={`${id}-consent`}
            {...register('consent')}
            aria-invalid={Boolean(consentError)}
            aria-describedby={consentError ? `${id}-consent-error` : undefined}
          />
          <span>{copy.labels.consent}</span>
        </label>
        {consentError && (
          <p className="field-error" id={`${id}-consent-error`}>
            {consentError}
          </p>
        )}
        <Link href={pathFor(locale, 'privacy')}>{copy.privacy}</Link>
      </div>
    </>
  );

  return (
    <form
      className="lead-form"
      noValidate
      onFocusCapture={markStart}
      onSubmit={(event) => {
        if (!compact && step < 2) {
          event.preventDefault();
          void advance();
        } else void handleSubmit(submit, showErrors)(event);
      }}
    >
      {!compact && (
        <ol className="form-progress" aria-label={copy.progress}>
          {copy.steps.map((label, index) => (
            <li
              key={label}
              aria-current={index === step ? 'step' : undefined}
              data-reached={index <= step}
            >
              <span>{index + 1}</span>
              {label}
            </li>
          ))}
        </ol>
      )}
      <div hidden aria-hidden="true">
        <label>
          {copy.labels.website}
          <input {...register('website')} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div key={step} ref={stepPanel}>
        {!compact && (
          <h2 className="form-heading" ref={heading} tabIndex={-1}>
            {copy.steps[step]}
          </h2>
        )}
        <div className="form-grid">
          {(compact || step === 0) && (
            <>
              {select('type')}
              {field('city', (attrs) => (
                <input
                  {...attrs}
                  {...register('city')}
                  autoComplete="address-level2"
                  maxLength={120}
                />
              ))}
              {!compact && (
                <>
                  {field('postcode', (attrs) => (
                    <input
                      {...attrs}
                      {...register('postcode')}
                      inputMode="numeric"
                      autoComplete="postal-code"
                      maxLength={5}
                    />
                  ))}
                  {needsUnits(type) &&
                    field('units', (attrs) => (
                      <input
                        {...attrs}
                        {...register('units')}
                        inputMode="numeric"
                        maxLength={4}
                      />
                    ))}
                  {select('tenancy')}
                </>
              )}
            </>
          )}
          {!compact && step === 1 && (
            <>
              {select('reason', true)}
              {select('timeline', true)}
              {field(
                'notes',
                (attrs) => (
                  <textarea
                    {...attrs}
                    {...register('notes')}
                    rows={4}
                    maxLength={1000}
                  />
                ),
                true,
              )}
            </>
          )}
          {(compact || step === 2) && contact}
        </div>
      </div>
      <p className="form-demo">{demo}</p>
      {network && (
        <p role="alert" className="field-error form-error">
          {network}
        </p>
      )}
      <div className="form-actions">
        {!compact && step > 0 && (
          <button
            type="button"
            className="button button-back"
            onClick={() => moveTo(step - 1)}
          >
            {copy.back}
          </button>
        )}
        <button
          type="submit"
          className="button button-primary"
          disabled={isSubmitting || complete}
        >
          {isSubmitting || complete
            ? copy.sending
            : !compact && step < 2
              ? copy.next
              : copy.submit}
          <Arrow />
        </button>
      </div>
    </form>
  );
}
