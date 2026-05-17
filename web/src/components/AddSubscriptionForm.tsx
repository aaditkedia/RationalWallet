import { useState } from 'react';
import {
  PRIORITY_LABELS,
  newId,
  todayIso,
  type Frequency,
  type Priority,
  type Subscription,
} from '../lib/subscription';

type Props = {
  onAdd: (sub: Subscription) => void;
};

export function AddSubscriptionForm({ onAdd }: Props) {
  const [name, setName] = useState('');
  const [cost, setCost] = useState('');
  const [frequency, setFrequency] = useState<Frequency>('monthly');
  const [priority, setPriority] = useState<Priority>(2);
  const [lastUsed, setLastUsed] = useState(todayIso());
  const [essential, setEssential] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const reset = () => {
    setName('');
    setCost('');
    setFrequency('monthly');
    setPriority(2);
    setLastUsed(todayIso());
    setEssential(false);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const trimmedName = name.trim();
    if (!trimmedName) {
      setError('Service name is required.');
      return;
    }
    const costNum = Number(cost);
    if (!Number.isFinite(costNum) || costNum < 0) {
      setError('Cost must be a non-negative number.');
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(lastUsed)) {
      setError('Last-used date must be YYYY-MM-DD.');
      return;
    }
    const sub: Subscription = {
      id: newId(),
      name: trimmedName,
      cost: costNum,
      frequency,
      priority,
      essential,
      lastUsed,
      createdAt: Date.now(),
    };
    onAdd(sub);
    reset();
  };

  return (
    <form className="card form" onSubmit={onSubmit}>
      <header className="card__head">
        <h2>Add a subscription</h2>
        <p>Stop paying past you. Add a service and we'll tell you what your future self loses if you keep it.</p>
      </header>

      <div className="form__grid">
        <label className="field field--wide">
          <span className="field__label">Service</span>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Netflix, Spotify, Adobe…"
            autoComplete="off"
          />
        </label>

        <label className="field">
          <span className="field__label">Cost ($)</span>
          <input
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={cost}
            onChange={(e) => setCost(e.target.value)}
            placeholder="9.99"
          />
        </label>

        <label className="field">
          <span className="field__label">Billing</span>
          <select value={frequency} onChange={(e) => setFrequency(e.target.value as Frequency)}>
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
          </select>
        </label>

        <label className="field">
          <span className="field__label">Priority</span>
          <select
            value={priority}
            onChange={(e) => setPriority(Number(e.target.value) as Priority)}
          >
            {([1, 2, 3, 4, 5] as Priority[]).map((p) => (
              <option key={p} value={p}>
                {PRIORITY_LABELS[p]}
              </option>
            ))}
          </select>
        </label>

        <label className="field">
          <span className="field__label">Last used</span>
          <input
            type="date"
            value={lastUsed}
            onChange={(e) => setLastUsed(e.target.value)}
          />
        </label>

        <label className="field field--checkbox field--wide">
          <input
            type="checkbox"
            checked={essential}
            onChange={(e) => setEssential(e.target.checked)}
          />
          <span>
            <strong>Essential</strong> — never flag as wasteful (phone, utilities, insurance).
          </span>
        </label>
      </div>

      {error && <p className="form__error" role="alert">{error}</p>}

      <div className="form__actions">
        <button type="submit" className="btn btn--primary">Add & analyze</button>
        <button type="button" className="btn btn--ghost" onClick={reset}>
          Clear
        </button>
      </div>
    </form>
  );
}
