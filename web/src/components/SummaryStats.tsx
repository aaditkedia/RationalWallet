import type { Summary } from '../lib/subscription';

type Props = {
  summary: Summary;
};

function money(n: number): string {
  return n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });
}

export function SummaryStats({ summary }: Props) {
  const tiles = [
    {
      label: 'Monthly burn',
      value: money(summary.totalMonthlyBurn),
      hint: 'Total across every active sub.',
      kind: 'neutral',
    },
    {
      label: 'Annual burn',
      value: money(summary.totalAnnualBurn),
      hint: 'What you spend per year.',
      kind: 'neutral',
    },
    {
      label: 'Savings if you cancel waste',
      value: money(summary.wastefulAnnual),
      hint: `${summary.wastefulCount} subscription${summary.wastefulCount === 1 ? '' : 's'} flagged.`,
      kind: summary.wastefulAnnual > 0 ? 'warn' : 'neutral',
    },
  ];

  return (
    <div className="summary">
      {tiles.map((t) => (
        <div key={t.label} className={`stat stat--${t.kind}`}>
          <div className="stat__label">{t.label}</div>
          <div className="stat__value">{t.value}</div>
          <div className="stat__hint">{t.hint}</div>
        </div>
      ))}
    </div>
  );
}
