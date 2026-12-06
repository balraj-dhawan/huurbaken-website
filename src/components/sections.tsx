import Link from 'next/link';
import type { Entry } from '@/i18n/dictionaries/types';
import { Arrow, Elevation } from './icons';

export function TextLink({ href, children }: { href: string; children: string }) {
  return <Link className="text-link" href={href}>{children}<Arrow diagonal/></Link>;
}

export function Steps({ items }: { items: Entry[] }) {
  return <ol className="steps">{items.map((item, index) => <li key={item.title}>
    <span aria-hidden="true" className="step-index">0{index + 1}</span><h3>{item.title}</h3><p>{item.body}</p>
  </li>)}</ol>;
}

export function PropertyCards({ items }: { items: Entry[] }) {
  return <ul className="property-grid">{items.map((item, index) => <li key={item.title}>
    <Elevation index={index}/><h3>{item.title}</h3><p>{item.body}</p>
  </li>)}</ul>;
}

export function FAQ({ items }: { items: Entry[] }) {
  return <div className="faq-list">{items.map(item => <details key={item.title}>
    <summary>{item.title}<span className="faq-plus" aria-hidden="true"/></summary><p>{item.body}</p>
  </details>)}</div>;
}

export function Closing({ href, heading, body, label }: { href: string; heading: string; body: string; label: string }) {
  return <section className="closing"><div className="frame closing-inner"><div><h2>{heading}</h2><p>{body}</p></div><Link className="button button-light" href={href}>{label}<Arrow diagonal/></Link></div></section>;
}
