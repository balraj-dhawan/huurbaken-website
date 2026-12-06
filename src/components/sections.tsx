import type { Entry } from '@/i18n/dictionaries/types';
import { Arrow, Elevation } from './icons';

export function TextLink({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <a className="text-link" href={href}>
      {children}
      <Arrow diagonal />
    </a>
  );
}

export function Steps({
  items,
  heading: Heading = 'h3',
}: {
  items: Entry[];
  heading?: 'h2' | 'h3';
}) {
  return (
    <ol className="steps">
      {items.map((item, index) => (
        <li key={item.title}>
          <span aria-hidden="true" className="step-index">
            0{index + 1}
          </span>
          <Heading>{item.title}</Heading>
          <p>{item.body}</p>
        </li>
      ))}
    </ol>
  );
}

export function PropertyCards({
  items,
  heading: Heading = 'h3',
}: {
  items: Entry[];
  heading?: 'h2' | 'h3';
}) {
  return (
    <ul className="property-grid">
      {items.map((item, index) => (
        <li key={item.title}>
          <Elevation index={index} />
          <Heading>{item.title}</Heading>
          <p>{item.body}</p>
        </li>
      ))}
    </ul>
  );
}

export function FAQ({ items }: { items: Entry[] }) {
  return (
    <div className="faq-list">
      {items.map((item) => (
        <details key={item.title}>
          <summary>
            {item.title}
            <span className="faq-plus" aria-hidden="true" />
          </summary>
          <p>{item.body}</p>
        </details>
      ))}
    </div>
  );
}

export function Closing({
  href,
  heading,
  body,
  label,
}: {
  href: string;
  heading: string;
  body: string;
  label: string;
}) {
  return (
    <section className="closing">
      <div className="frame closing-inner">
        <div>
          <h2>{heading}</h2>
          <p>{body}</p>
        </div>
        <a className="button button-light" href={href}>
          {label}
          <Arrow diagonal />
        </a>
      </div>
    </section>
  );
}
