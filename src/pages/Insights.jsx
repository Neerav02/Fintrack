// ─── Insights Page ────────────────────────────────────────────────────────────

import { useMemo }            from 'react';
import { useApp }             from '../context/AppContext';
import InsightCard            from '../components/insights/InsightCard';
import MonthlyComparison      from '../components/insights/MonthlyComparison';
import { monthlyData, budgetLimits } from '../data/mockData';
import { formatCurrency, percentageChange } from '../utils/formatters';
import {
  BarChart2, Trophy, AlertTriangle, TrendingUp, PiggyBank,
  Zap, Target, ArrowUpRight, ArrowDownRight,
} from 'lucide-react';
import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis,
  ResponsiveContainer, Tooltip,
} from 'recharts';

export default function Insights() {
  const { state } = useApp();

  const insights = useMemo(() => {
    const expenses = state.transactions.filter(t => t.type === 'expense');
    const incomes  = state.transactions.filter(t => t.type === 'income');

    // Category totals
    const catMap = {};
    expenses.forEach(t => {
      const cat = state.categories.find(c => c.id === t.category);
      if (!cat) return;
      catMap[t.category] = (catMap[t.category] || 0) + t.amount;
    });

    const sortedCats = Object.entries(catMap)
      .sort(([,a],[,b]) => b - a)
      .map(([id, amount]) => ({
        id,
        amount,
        cat: state.categories.find(c => c.id === id),
      }));

    const topCategory  = sortedCats[0];
    const totalExpense = expenses.reduce((s,t) => s + t.amount, 0);
    const totalIncome  = incomes.reduce((s,t) => s + t.amount, 0);
    const totalBalance = totalIncome - totalExpense;
    const savingsRate  = totalIncome > 0 ? (totalBalance / totalIncome * 100) : 0;

    // Monthly comparison (last two months)
    const lastMonth = monthlyData[monthlyData.length - 1];
    const prevMonth = monthlyData[monthlyData.length - 2];
    const expChange = percentageChange(lastMonth.expenses, prevMonth.expenses);
    const incChange = percentageChange(lastMonth.income,   prevMonth.income);

    // Budget utilization for radar chart
    const radarData = Object.entries(budgetLimits).map(([catId, limit]) => {
      const spent = catMap[catId] || 0;
      const cat   = state.categories.find(c => c.id === catId);
      return {
        subject: cat?.label.split(' ')[0] || catId,
        spent: Math.round((spent / limit) * 100),
        fullMark: 100,
      };
    });

    // Days until month end
    const now     = new Date();
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    const daysLeft   = Math.ceil((endOfMonth - now) / 86400000);

    // Avg daily spend in Jun (last month)
    const junExpenses = expenses.filter(t => t.date.startsWith('2025-06'));
    const avgDailySpend = junExpenses.reduce((s,t) => s + t.amount, 0) / 30;

    // Largest single expense
    const largestExpense = expenses.sort((a,b) => b.amount - a.amount)[0];

    return {
      topCategory,
      totalExpense,
      totalIncome,
      totalBalance,
      savingsRate,
      expChange,
      incChange,
      lastMonth,
      prevMonth,
      radarData,
      daysLeft,
      avgDailySpend,
      largestExpense,
      sortedCats,
    };
  }, [state.transactions, state.categories]);

  const { topCategory, savingsRate, expChange, incChange, lastMonth, radarData, avgDailySpend, largestExpense, sortedCats, totalExpense } = insights;

  return (
    <div>
      {/* Header */}
      <div className="page-header">
        <h2 className="page-header__title">Financial Insights</h2>
        <p className="page-header__subtitle">Deep analysis of your spending patterns and financial health.</p>
      </div>

      {/* Top Insight Cards */}
      <div className="grid-4" style={{ marginBottom: 'var(--space-8)' }}>
        <InsightCard
          index={0}
          icon={<Trophy size={20} style={{ color: '#F59E0B' }} />}
          iconBg="var(--color-warning-bg)"
          title="Highest Spending"
          value={topCategory ? topCategory.cat?.label : 'N/A'}
          detail={topCategory ? `${formatCurrency(topCategory.amount)} total spent` : ''}
          detailVariant="warning"
        />

        <InsightCard
          index={1}
          icon={<PiggyBank size={20} style={{ color: 'var(--color-success)' }} />}
          iconBg="var(--color-success-bg)"
          title="Savings Rate"
          value={`${savingsRate.toFixed(1)}%`}
          detail={savingsRate >= 20 ? '✅ Healthy savings rate' : '⚠️ Below 20% target'}
          detailVariant={savingsRate >= 20 ? 'success' : 'warning'}
          progress={savingsRate}
        />

        <InsightCard
          index={2}
          icon={Number(expChange) > 0 ? <AlertTriangle size={20} style={{ color: 'var(--color-danger)' }} /> : <TrendingUp size={20} style={{ color: 'var(--color-success)' }} />}
          iconBg={Number(expChange) > 0 ? 'var(--color-danger-bg)' : 'var(--color-success-bg)'}
          title="vs Last Month (Expenses)"
          value={`${expChange > 0 ? '+' : ''}${expChange}%`}
          detail={`${lastMonth.month}: ${formatCurrency(lastMonth.expenses)}`}
          detailVariant={Number(expChange) > 5 ? 'danger' : Number(expChange) < 0 ? 'success' : 'default'}
        />

        <InsightCard
          index={3}
          icon={<Zap size={20} style={{ color: 'var(--color-primary)' }} />}
          iconBg="var(--color-primary-glow)"
          title="Avg Daily Spend"
          value={formatCurrency(Math.round(avgDailySpend))}
          detail="Based on latest month"
          detailVariant="default"
        />
      </div>

      {/* Charts Row */}
      <div className="grid-2" style={{ marginBottom: 'var(--space-8)' }}>
        <MonthlyComparison />

        {/* Budget Radar Chart */}
        <div className="chart-container anim-fade-in-up delay-300">
          <div className="chart-header">
            <h3 className="chart-title">Budget Utilization</h3>
            <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>% of budget used</span>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="var(--border-subtle)" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: 'var(--text-muted)', fontSize: 10 }}
              />
              <Radar
                name="Utilization %"
                dataKey="spent"
                stroke="#10B981"
                fill="#10B981"
                fillOpacity={0.25}
                strokeWidth={2}
              />
              <Tooltip
                formatter={(v) => [`${v}%`, 'Budget Used']}
                contentStyle={{
                  background: 'var(--bg-modal)',
                  border: '1px solid var(--border-default)',
                  borderRadius: 'var(--radius-md)',
                  color: 'var(--text-primary)',
                  fontSize: 12,
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Breakdown List */}
      <div className="card anim-fade-in-up delay-400" style={{ marginBottom: 'var(--space-8)' }}>
        <div className="chart-header">
          <h3 className="chart-title">Category Breakdown</h3>
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Expenses by category</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          {sortedCats.filter(c => !['salary','freelance','investment'].includes(c.id)).map((item, i) => {
            const pct = Math.round((item.amount / totalExpense) * 100);
            const budget = budgetLimits[item.id];
            const overBudget = budget && item.amount > budget;

            return (
              <div key={item.id} className="anim-fade-in-up" style={{ animationDelay: `${i * 50}ms` }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
                    <span style={{
                      width: 28, height: 28, borderRadius: 'var(--radius-sm)',
                      background: `${item.cat?.color}20`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 14,
                    }}>{item.cat?.icon}</span>
                    <span style={{ fontSize: 'var(--text-sm)', fontWeight: 600 }}>{item.cat?.label}</span>
                    {overBudget && (
                      <span className="badge badge--danger" style={{ fontSize: 9 }}>Over Budget</span>
                    )}
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontWeight: 700, color: overBudget ? 'var(--color-danger)' : 'var(--text-primary)', fontSize: 'var(--text-sm)' }}>
                      {formatCurrency(item.amount)}
                    </span>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', marginLeft: 6 }}>{pct}%</span>
                  </div>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-bar__fill"
                    style={{
                      width: `${pct}%`,
                      background: overBudget ? 'var(--gradient-danger)' : `linear-gradient(90deg, ${item.cat?.color}, ${item.cat?.color}AA)`,
                    }}
                  />
                </div>
                {budget && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4 }}>
                    <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>
                      Budget: {formatCurrency(budget)}
                    </span>
                    <span style={{ fontSize: 10, color: overBudget ? 'var(--color-danger)' : 'var(--color-success)' }}>
                      {overBudget
                        ? `Over by ${formatCurrency(item.amount - budget)}`
                        : `${formatCurrency(budget - item.amount)} remaining`}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Additional Insight Cards */}
      <div className="grid-2">
        {/* Income vs Expense month */}
        <div className="card anim-fade-in-up delay-500">
          <div className="chart-header" style={{ marginBottom: 'var(--space-5)' }}>
            <h3 className="chart-title">Month Snapshot (Jun 2025)</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {[
              { label: 'Income',   value: insights.lastMonth.income,   color: 'var(--color-success)', icon: <ArrowUpRight size={16}/> },
              { label: 'Expenses', value: insights.lastMonth.expenses,  color: 'var(--color-danger)',  icon: <ArrowDownRight size={16}/> },
              { label: 'Savings',  value: insights.lastMonth.savings,   color: 'var(--color-primary)', icon: <Target size={16}/> },
            ].map(item => (
              <div key={item.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: 'var(--space-3)', background: 'var(--bg-elevated)', borderRadius: 'var(--radius-md)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', color: item.color }}>
                  {item.icon}
                  <span style={{ fontSize: 'var(--text-sm)', fontWeight: 500, color: 'var(--text-secondary)' }}>{item.label}</span>
                </div>
                <span style={{ fontWeight: 700, color: item.color, fontFamily: 'var(--font-display)' }}>
                  {formatCurrency(item.value)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Largest expense */}
        <div className="card anim-fade-in-up delay-600">
          <div className="chart-header" style={{ marginBottom: 'var(--space-5)' }}>
            <h3 className="chart-title">Notable Transactions</h3>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)' }}>
            {largestExpense && (
              <div style={{ padding: 'var(--space-4)', background: 'var(--color-danger-bg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-danger-border)' }}>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-danger)', fontWeight: 700, marginBottom: 4, textTransform: 'uppercase' }}>💸 Largest Single Expense</p>
                <p style={{ fontWeight: 700, color: 'var(--text-primary)' }}>{largestExpense.description}</p>
                <p style={{ fontWeight: 800, color: 'var(--color-danger)', fontSize: 'var(--text-xl)', fontFamily: 'var(--font-display)' }}>{formatCurrency(largestExpense.amount)}</p>
                <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{largestExpense.date} · {largestExpense.payee}</p>
              </div>
            )}
            <div style={{ padding: 'var(--space-4)', background: 'var(--color-success-bg)', borderRadius: 'var(--radius-lg)', border: '1px solid var(--color-success-border)' }}>
              <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-success)', fontWeight: 700, marginBottom: 4, textTransform: 'uppercase' }}>💡 Financial Tip</p>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {savingsRate >= 30
                  ? 'Excellent! You\'re saving over 30% of your income. Consider investing the surplus in index funds.'
                  : savingsRate >= 20
                  ? 'Great savings rate! Try to cut discretionary spending to reach 30%.'
                  : 'Aim to save at least 20% of your income. Review your top spending categories.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
