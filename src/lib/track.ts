type LeadEvent = 'form_start' | 'form_step' | 'lead_submit_success';

export function track(
  event: LeadEvent,
  properties: { locale: string; mode: string; step?: number },
) {
  const layer = (window as Window & { dataLayer?: Record<string, unknown>[] })
    .dataLayer;
  if (Array.isArray(layer)) layer.push({ ...properties, event });
}
