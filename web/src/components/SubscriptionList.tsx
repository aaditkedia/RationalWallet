import { useMemo, useState } from 'react';
import {
  PRIORITY_LABELS,
  annualCost,
  daysInactive,
  inactivityThreshold,
  monthlyEquivalent,
  verdict,
  type Subscription,
  type Verdict,
} from '../lib/subscription';

type Props = {
  subs: Subscription[];
  onDelete: (id: string) => void;
  onMarkUsed: (id: string) => void;
  onToggleEssential: (id: string) => void;
};

type SortKey = 'name' | 'cost' | 'inactive' | 'annual';

const VERDICT_COPY: Record<Verdict, { label: string; tone: 'good' | 'warn' | 'info' }> = {
  active: { label: 'Active', tone: 'good' },
  essential: { label: 'Essential', tone: 'info' },
  wasteful: { label: 'Wasteful', tone: 'warn' },
};

function money(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });
}

export function SubscriptionList({ subs, onDelete, onMarkUsed, onToggleEssential }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>('annual');
  const [filter, setFilter] = useState<'all' | Verdict>('all');
  const [q, setQ] = useState('');

  const visible = useMemo(() => {
    const now = new Date();
    const term = q.trim().toLowerCase();
    return subs
      .map((s) => ({
        sub: s,
        v: verdict(s, now),
        days: daysInactive(s, now),
        threshold: inactivityThreshold(s.priority),
        annual: annualCost(s),
        monthly: monthlyEquivalent(s),
      }))
      .filter((row) => (filter === 'all' ? true : row.v === filter))
      .filter((row) => (term ? row.sub.name.toLowerCase().includes(term) : true))
      .sort((a, b) => {
        switch (sortKey) {
          case 'name':
            return a.sub.name.localeCompare(b.sub.name);
          case 'cost':
            return b.sub.cost - a.sub.cost;
          case 'inactive':
            return b.days - a.days;
          case 'annual':
          default:
            return b.annual - a.annual;
        }
      });
  }, [subs, sortKey, filter, q]);

  if (subs.length === 0) {
    return (
      <div className="card empty">
        <h2>No subscriptions yet</h2>
        <p>Add one above. We'll project a year of cost and warn you the moment one of them goes idle past your priority threshold.</p>
      </div>
    );
  }

  return (
    <div className="card list">
      <header className="card__head list__head">
        <div>
          <h2>Subscriptions</h2>
          <p>{subs.length} tracked.</p>
        </div>
        <div className="list__controls">
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search…"
            className="control control--search"
          />
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value as 'all' | Verdict)}
            className="control"
          >
            <option value="all">All</option>
            <option value="wasteful">Wasteful</option>
            <option value="active">Active</option>
            <option value="essential">Essential</option>
          </select>
          <select
            value={sortKey}
            onChange={(e) => setSortKey(e.target.value as SortKey)}
            className="control"
          >
            <option value="annual">Sort: annual cost</option>
            <option value="cost">Sort: period cost</option>
            <option value="inactive">Sort: days inactive</option>
            <option value="name">Sort: name</option>
          </select>
        </div>
      </header>

      {visible.length === 0 ? (
        <p className="list__empty">No matches.</p>
      ) : (
        <ul className="rows">
          {visible.map(({ sub, v, days, threshold, annual, monthly }) => {
            const copy = VERDICT_COPY[v];
            const overBy = v === 'wasteful' ? days - threshold : 0;
            return (
              <li key={sub.id} className={`row row--${copy.tone}`}>
                <div className="row__main">
                  <div className="row__title">
                    <span className="row__name">{sub.name}</span>
                    <span className={`pill pill--${copy.tone}`}>{copy.label}</span>
                  </div>
                  <div className="row__meta">
                    <span>{money(sub.cost)} / {sub.frequency === 'monthly' ? 'mo' : 'yr'}</span>
                    <span className="row__dot">·</span>
                    <span>≈ {money(monthly)}/mo · {money(annual)}/yr</span>
                    <span className="row__dot">·</span>
                    <span>{PRIORITY_LABELS[sub.priority]} priority</span>
                  </div>
                  <div className="row__inactive">
                    {v === 'wasteful' ? (
                      <span>
                        Inactive <strong>{days}</strong> days
                        <span className="row__over"> ({overBy}d past threshold)</span>
                      </span>
                    ) : v === 'essential' ? (
                      <span>Marked essential — never flagged.</span>
                    ) : (
                      <span>
                        Last used {days} day{days === 1 ? '' : 's'} ago. Flags at {threshold}d.
                      </span>
                    )}
                  </div>
                </div>
                <div className="row__actions">
                  <button
                    type="button"
                    className="btn btn--small"
                    onClick={() => onMarkUsed(sub.id)}
                    title="Reset the inactivity clock"
                  >
                    Mark used today
                  </button>
                  <button
                    type="button"
                    className="btn btn--small btn--ghost"
                    onClick={() => onToggleEssential(sub.id)}
                    title="Toggle essential flag"
                  >
                    {sub.essential ? 'Un-essential' : 'Mark essential'}
                  </button>
                  <button
                    type="button"
                    className="btn btn--small btn--danger"
                    onClick={() => {
                      if (confirm(`Delete "${sub.name}"?`)) onDelete(sub.id);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
