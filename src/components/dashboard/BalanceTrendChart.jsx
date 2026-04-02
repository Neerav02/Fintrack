// ─── Balance Trend Chart ──────────────────────────────────────────────────────

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { monthlyData } from '../../data/mockData';
import { formatCurrency } from '../../utils/formatters';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-modal)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-md)',
      padding: 'var(--space-3) var(--space-4)',
      boxShadow: 'var(--shadow-lg)',
    }}>
      <p style={{ fontWeight: 700, marginBottom: 8, color: 'var(--text-primary)', fontFamily: 'var(--font-display)' }}>{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: entry.color, display: 'inline-block' }} />
          <span style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{entry.name}:</span>
          <span style={{ fontWeight: 600, color: entry.color, fontSize: 12 }}>{formatCurrency(entry.value)}</span>
        </div>
      ))}
    </div>
  );
};

export default function BalanceTrendChart() {
  return (
    <div className="chart-container anim-fade-in-up delay-200">
      <div className="chart-header">
        <h3 className="chart-title">Balance Trend</h3>
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Last 6 months</span>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="var(--color-success)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--color-success)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="var(--color-danger)" stopOpacity={0.25} />
              <stop offset="95%" stopColor="var(--color-danger)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="savingsGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor="var(--color-warning)" stopOpacity={0.25} />
              <stop offset="95%" stopColor="var(--color-warning)" stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" />
          <XAxis
            dataKey="month"
            tick={{ fill: 'var(--text-muted)', fontSize: 12 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: 'var(--text-muted)', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `₹${v/1000}K`}
            width={60}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ paddingTop: 16, fontSize: 12, color: 'var(--text-secondary)' }}
          />

          <Area
            type="monotone"
            dataKey="income"
            name="Income"
            stroke="var(--color-success)"
            strokeWidth={2.5}
            fill="url(#incomeGrad)"
            dot={{ r: 4, fill: 'var(--color-success)', strokeWidth: 2, stroke: 'var(--bg-base)' }}
            activeDot={{ r: 6 }}
          />
          <Area
            type="monotone"
            dataKey="expenses"
            name="Expenses"
            stroke="var(--color-danger)"
            strokeWidth={2.5}
            fill="url(#expenseGrad)"
            dot={{ r: 4, fill: 'var(--color-danger)', strokeWidth: 2, stroke: 'var(--bg-base)' }}
            activeDot={{ r: 6 }}
          />
          <Area
            type="monotone"
            dataKey="savings"
            name="Savings"
            stroke="var(--color-warning)"
            strokeWidth={2.5}
            fill="url(#savingsGrad)"
            dot={{ r: 4, fill: 'var(--color-warning)', strokeWidth: 2, stroke: 'var(--bg-base)' }}
            activeDot={{ r: 6 }}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
