// Domain model for a subscription. Mirrors the Java app's Subscription.java
// but with stronger types and an annualized-cost helper that the original was
// recomputing inline everywhere.

export type Frequency = 'monthly' | 'yearly';

export type Priority = 1 | 2 | 3 | 4 | 5;

export type Subscription = {
  id: string;
  name: string;
  cost: number; // per period
  frequency: Frequency;
  lastUsed: string; // ISO date (yyyy-mm-dd)
  priority: Priority;
  essential: boolean;
  createdAt: number;
};

export type Verdict = 'essential' | 'wasteful' | 'active';

export const PRIORITY_LABELS: Record<Priority, string> = {
  1: 'Low',
  2: 'Medium',
  3: 'High',
  4: 'Very High',
  5: 'Critical',
};

/** Days between `lastUsed` and today. Negative → future date, clamped to 0. */
export function daysInactive(sub: Subscription, now: Date = new Date()): number {
  const used = parseLocalDate(sub.lastUsed);
  if (!used) return 0;
  const ms = startOfDay(now).getTime() - startOfDay(used).getTime();
  return Math.max(0, Math.round(ms / 86_400_000));
}

/**
 * Higher priority gets a longer grace period before being flagged as
 * wasteful. Matches the Java app: threshold = 30 + priority * 10.
 */
export function inactivityThreshold(priority: Priority): number {
  return 30 + priority * 10;
}

export function annualCost(sub: Subscription): number {
  return sub.frequency === 'monthly' ? sub.cost * 12 : sub.cost;
}

export function monthlyEquivalent(sub: Subscription): number {
  return sub.frequency === 'monthly' ? sub.cost : sub.cost / 12;
}

export function verdict(sub: Subscription, now: Date = new Date()): Verdict {
  if (sub.essential) return 'essential';
  if (daysInactive(sub, now) > inactivityThreshold(sub.priority)) return 'wasteful';
  return 'active';
}

// ─── Summary aggregations the dashboard cards consume ──────────────────

export type Summary = {
  totalMonthlyBurn: number;
  totalAnnualBurn: number;
  wastefulAnnual: number;   // money you save if you cancel everything wasteful
  wastefulCount: number;
  essentialCount: number;
  activeCount: number;
};

export function summarize(subs: Subscription[], now: Date = new Date()): Summary {
  let totalAnnualBurn = 0;
  let wastefulAnnual = 0;
  let wastefulCount = 0;
  let essentialCount = 0;
  let activeCount = 0;

  for (const sub of subs) {
    const annual = annualCost(sub);
    totalAnnualBurn += annual;
    switch (verdict(sub, now)) {
      case 'wasteful':
        wastefulAnnual += annual;
        wastefulCount += 1;
        break;
      case 'essential':
        essentialCount += 1;
        break;
      case 'active':
        activeCount += 1;
        break;
    }
  }

  return {
    totalMonthlyBurn: totalAnnualBurn / 12,
    totalAnnualBurn,
    wastefulAnnual,
    wastefulCount,
    essentialCount,
    activeCount,
  };
}

// ─── Helpers ───────────────────────────────────────────────────────────

function startOfDay(d: Date): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
}

function parseLocalDate(s: string): Date | null {
  // Treat YYYY-MM-DD as a local date, not UTC (Date(s) would otherwise UTC-shift).
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
  if (!m) return null;
  const [, y, mo, d] = m;
  return new Date(Number(y), Number(mo) - 1, Number(d));
}

export function todayIso(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function newId(): string {
  const arr = new Uint8Array(8);
  crypto.getRandomValues(arr);
  return Array.from(arr, (b) => b.toString(16).padStart(2, '0')).join('');
}
