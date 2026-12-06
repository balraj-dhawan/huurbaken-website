import { randomBytes } from 'node:crypto';

export const referencePattern = /^HB-\d{4}-[0-9A-F]{6}$/;
export function createReference() {
  return `HB-${new Date().getUTCFullYear()}-${randomBytes(3).toString('hex').toUpperCase()}`;
}
