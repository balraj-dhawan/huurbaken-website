'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
function getReference() {
  try {
    return sessionStorage.getItem('hb-reference') ?? '—';
  } catch {
    return '—';
  }
}

export function LeadConfirmation() {
  const reference = useSyncExternalStore(subscribe, getReference, () => '—');
  return <output id="lead-reference">{reference}</output>;
}
