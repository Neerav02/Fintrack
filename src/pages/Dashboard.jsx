// ─── Dashboard Page ───────────────────────────────────────────────────────────

import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import { useApp }              from '../context/AppContext';
import SummaryCard             from '../components/dashboard/SummaryCard';
import BalanceTrendChart       from '../components/dashboard/BalanceTrendChart';
import SpendingBreakdownChart  from '../components/dashboard/SpendingBreakdownChart';
import RecentTransactions      from '../components/dashboard/RecentTransactions';

export default function Dashboard() {
  const { summary } = useApp();

  const cards = [
    {
      label:        'Total Balance',
      value:        summary.balance,
      icon:         <Wallet size={22} />,
      accentColor:  'var(--color-primary)',
      accentBg:     'var(--color-primary-glow)',
      trend:        8.2,
      trendLabel:   'from last month',
      trendPositive: true,
    },
    {
      label:        'Total Income',
      value:        summary.income,
      icon:         <TrendingUp size={22} />,
      accentColor:  'var(--color-success)',
      accentBg:     'var(--color-success-bg)',
      trend:        12.5,
      trendLabel:   'from last month',
      trendPositive: true,
    },
    {
      label:        'Total Expenses',
      value:        summary.expenses,
      icon:         <TrendingDown size={22} />,
      accentColor:  'var(--color-danger)',
      accentBg:     'var(--color-danger-bg)',
      trend:        3.1,
      trendLabel:   'from last month',
      trendPositive: false,
    },
    {
      label:        'Savings Rate',
      value:        Math.round(summary.balance * (Number(summary.savingsRate) / 100)),
      icon:         <PiggyBank size={22} />,
      accentColor:  'var(--color-accent)',
      accentBg:     'rgba(62,207,207,0.15)',
      trend:        summary.savingsRate,
      trendLabel:   'of income saved',
      trendPositive: Number(summary.savingsRate) >= 20,
    },
  ];

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <h2 className="page-header__title">Financial Overview</h2>
        <p className="page-header__subtitle">Track your income, expenses, and financial health in real time.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid-4" style={{ marginBottom: 'var(--space-8)' }}>
        {cards.map((card, i) => (
          <SummaryCard key={card.label} {...card} index={i} />
        ))}
      </div>

      {/* Charts row */}
      <div className="grid-2-1" style={{ marginBottom: 'var(--space-8)' }}>
        <BalanceTrendChart />
        <SpendingBreakdownChart />
      </div>

      {/* Recent Transactions */}
      <RecentTransactions />
    </div>
  );
}
