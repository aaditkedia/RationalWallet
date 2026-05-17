import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AddSubscriptionForm } from './components/AddSubscriptionForm';
import { SubscriptionList } from './components/SubscriptionList';
import { SummaryStats } from './components/SummaryStats';
import { load, save } from './lib/storage';
import {
  summarize,
  todayIso,
  type Subscription,
} from './lib/subscription';
import './styles/global.css';

export default function App() {
  // Initialize from localStorage synchronously so the save effect on the
  // first render doesn't trample stored data (which the load-via-useEffect
  // pattern did, especially under React StrictMode's double-mount).
  const [subs, setSubs] = useState<Subscription[]>(() => load());
  const hydrated = useRef(false);

  useEffect(() => {
    if (!hydrated.current) {
      hydrated.current = true;
      return;
    }
    save(subs);
  }, [subs]);

  const summary = useMemo(() => summarize(subs), [subs]);

  const addSub = useCallback((sub: Subscription) => {
    setSubs((cur) => [sub, ...cur]);
  }, []);

  const deleteSub = useCallback((id: string) => {
    setSubs((cur) => cur.filter((s) => s.id !== id));
  }, []);

  const markUsed = useCallback((id: string) => {
    const today = todayIso();
    setSubs((cur) => cur.map((s) => (s.id === id ? { ...s, lastUsed: today } : s)));
  }, []);

  const toggleEssential = useCallback((id: string) => {
    setSubs((cur) =>
      cur.map((s) => (s.id === id ? { ...s, essential: !s.essential } : s)),
    );
  }, []);

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand__mark">RW</span>
          <div>
            <div className="brand__name">RationalWallet</div>
            <div className="brand__tag">Stop paying for subscriptions you never use.</div>
          </div>
        </div>
        {summary.wastefulAnnual > 0 && (
          <div className="topbar__alert">
            <strong>{summary.wastefulCount}</strong> subscription
            {summary.wastefulCount === 1 ? '' : 's'} flagged ·{' '}
            <strong>
              {summary.wastefulAnnual.toLocaleString('en-US', {
                style: 'currency',
                currency: 'USD',
                maximumFractionDigits: 0,
              })}
            </strong>{' '}
            in potential annual savings.
          </div>
        )}
      </header>

      <main className="layout">
        <SummaryStats summary={summary} />
        <AddSubscriptionForm onAdd={addSub} />
        <SubscriptionList
          subs={subs}
          onDelete={deleteSub}
          onMarkUsed={markUsed}
          onToggleEssential={toggleEssential}
        />
      </main>

      <footer className="footer">
        <p>
          Past spending is gone. Decide on future value. ·{' '}
          <span>Data lives in your browser — nothing leaves this device.</span>
        </p>
      </footer>
    </div>
  );
}
