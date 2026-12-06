import type { Locale } from '@/i18n/routes';

export function LeadForm({ locale, compact }: { locale: Locale; compact?: boolean }) {
  return <div data-locale={locale} data-compact={compact}/>;
}
