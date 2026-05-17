import type { Subscription } from './subscription';

const KEY = 'rationalwallet.subs.v1';

function read(): Subscription[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function write(subs: Subscription[]): void {
  localStorage.setItem(KEY, JSON.stringify(subs));
}

export function load(): Subscription[] {
  return read();
}

export function save(subs: Subscription[]): void {
  write(subs);
}

export function exportJson(): string {
  return JSON.stringify(read(), null, 2);
}

export function clear(): void {
  localStorage.removeItem(KEY);
}
