import { leadSchema } from '@/lib/lead-schema';
import { allowLead } from '@/lib/rate-limit';
import { createReference } from '@/lib/reference';

export const runtime = 'nodejs';
const maximumBytes = 16_384;

async function readPayload(request: Request): Promise<unknown> {
  if (
    !request.headers
      .get('content-type')
      ?.toLowerCase()
      .startsWith('application/json')
  )
    return null;
  const stream = request.body?.getReader();
  if (!stream) return null;
  const decoder = new TextDecoder();
  let size = 0;
  let body = '';
  try {
    for (;;) {
      const { value, done } = await stream.read();
      if (done) break;
      size += value.byteLength;
      if (size > maximumBytes) {
        await stream.cancel();
        return null;
      }
      body += decoder.decode(value, { stream: true });
    }
    return JSON.parse(body + decoder.decode());
  } catch {
    return null;
  } finally {
    stream.releaseLock();
  }
}

export async function POST(request: Request) {
  const forwarded =
    request.headers.get('x-vercel-forwarded-for') ??
    request.headers.get('x-forwarded-for') ??
    '';
  const ip = forwarded.split(',')[0]?.trim().slice(0, 64) || 'unknown';
  if (!allowLead(ip))
    return Response.json(
      { ok: false, code: 'rate' },
      { status: 429, headers: { 'Retry-After': '600' } },
    );
  const parsed = leadSchema.safeParse(await readPayload(request));
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const field = String(issue.path[0] ?? 'form');
      if (!Object.hasOwn(errors, field)) errors[field] = issue.message;
    }
    return Response.json({ ok: false, errors }, { status: 400 });
  }

  const reference = createReference();
  const webhook = process.env.LEAD_WEBHOOK_URL;
  if (webhook) {
    try {
      const endpoint = new URL(webhook);
      if (
        endpoint.protocol !== 'https:' ||
        endpoint.username ||
        endpoint.password
      )
        throw new Error('Invalid webhook URL');
      const {
        type,
        city,
        postcode,
        units,
        tenancy,
        reason,
        timeline,
        notes,
        name,
        email,
        phone,
        method,
        consent,
        mode,
      } = parsed.data;
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Idempotency-Key': reference,
        },
        body: JSON.stringify({
          reference,
          type,
          city,
          postcode,
          units,
          tenancy,
          reason,
          timeline,
          notes,
          name,
          email,
          phone,
          method,
          consent,
          mode,
        }),
        signal: AbortSignal.timeout(5000),
        redirect: 'error',
      });
      if (!response.ok) throw new Error('Webhook rejected the lead');
    } catch {
      console.error('[lead] optional webhook delivery failed');
      return Response.json({ ok: false, code: 'delivery' }, { status: 502 });
    }
  }
  console.info('[lead] accepted', {
    reference,
    destination: webhook ? 'webhook' : 'demo',
  });
  return Response.json({ ok: true, reference });
}
