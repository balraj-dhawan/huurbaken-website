import { z } from 'zod/mini';

export const leadOptions = {
  type: ['apartment', 'house', 'building', 'mixed', 'portfolio'],
  tenancy: ['let', 'partial', 'vacant', 'unsure'],
  reason: ['inheritance', 'retirement', 'condition', 'other'],
  timeline: ['weeks', 'months', 'flexible'],
  method: ['email', 'phone'],
} as const;

export function needsUnits(type: string) {
  return type === 'building' || type === 'mixed' || type === 'portfolio';
}

export const leadSchema = z
  .object({
    mode: z.enum(['compact', 'full']),
    type: z.union([z.enum(leadOptions.type), z.literal('')], {
      error: 'required',
    }),
    city: z
      .string()
      .check(z.trim(), z.minLength(1, 'required'), z.maxLength(120, 'invalid')),
    postcode: z.string().check(z.trim()),
    units: z.string().check(z.trim()),
    tenancy: z.union([z.enum(leadOptions.tenancy), z.literal('')], {
      error: 'required',
    }),
    reason: z.union([z.enum(leadOptions.reason), z.literal('')], {
      error: 'invalid',
    }),
    timeline: z.union([z.enum(leadOptions.timeline), z.literal('')], {
      error: 'invalid',
    }),
    notes: z.string().check(z.trim(), z.maxLength(1000, 'notes')),
    name: z
      .string()
      .check(z.trim(), z.minLength(1, 'required'), z.maxLength(120, 'invalid')),
    email: z.string().check(z.trim(), z.maxLength(254, 'email')),
    phone: z.string().check(z.trim(), z.maxLength(40, 'phone')),
    method: z.union([z.enum(leadOptions.method), z.literal('')], {
      error: 'invalid',
    }),
    consent: z.boolean({ error: 'consent' }),
    website: z.string().check(z.maxLength(0, 'spam')),
    startedAt: z.int('invalid').check(z.positive('invalid')),
  })
  .check(
    z.superRefine((data, context) => {
      const issue = (field: keyof LeadInput, message: string) =>
        context.addIssue({ code: 'custom', path: [field], message });
      if (!data.type) issue('type', 'required');
      if (data.mode === 'full') {
        if (!data.postcode) issue('postcode', 'required');
        else if (!/^\d{5}$/.test(data.postcode)) issue('postcode', 'postcode');
        if (needsUnits(data.type) && !/^[1-9]\d{0,3}$/.test(data.units))
          issue('units', 'units');
        if (!data.tenancy) issue('tenancy', 'required');
      }
      if (data.email && !z.email().safeParse(data.email).success)
        issue('email', 'email');
      if (
        data.phone &&
        (!/^\+?[\d ().-]+$/.test(data.phone) ||
          !/^\d{7,15}$/.test(data.phone.replace(/\D/g, '')))
      )
        issue('phone', 'phone');
      if (
        (!data.email && !data.phone) ||
        (data.method === 'email' && !data.email)
      )
        issue('email', 'contact');
      if (data.method === 'phone' && !data.phone) issue('phone', 'contact');
      if (!data.consent) issue('consent', 'consent');
      if (Date.now() - data.startedAt < 3000) issue('startedAt', 'fast');
    }),
  );

export type Lead = z.output<typeof leadSchema>;
export type LeadInput = z.input<typeof leadSchema>;
