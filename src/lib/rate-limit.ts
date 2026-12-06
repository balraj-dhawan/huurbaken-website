const windowMs = 10 * 60 * 1000;
const limit = 8;
const buckets = new Map<string, { count: number; expiresAt: number }>();

export function allowLead(ip: string, now = Date.now()) {
  for (const [key, bucket] of buckets) {
    if (bucket.expiresAt <= now) buckets.delete(key);
  }
  const bucket = buckets.get(ip);
  if (bucket) {
    if (bucket.count >= limit) return false;
    bucket.count++;
  } else {
    if (buckets.size >= 10_000) return false;
    buckets.set(ip, { count: 1, expiresAt: now + windowMs });
  }
  return true;
}
