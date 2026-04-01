// ─── Monthly Comparison Chart ─────────────────────────────────────────────────

import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { monthlyData }    from '../../data/mockData';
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
      <p style={{ fontWeight: 700, marginBottom: 8, fontFamily: 'var(--font-display)' }}>{label}</p>
      {payload.map(entry => (
        <div key={entry.name} style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
          <span style={{ width: 8, height: 8, borderRadius: 2, backgroundColor: entry.fill, display: 'inline-block' }} />
          <span style={{ color: 'var(--text-secondary)', fontSize: 12 }}>{entry.name}:</span>
          <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: 12 }}>{formatCurrency(entry.value)}</span>
        </div>
      ))}
    </div>
  );
};

export default function MonthlyComparison() {
  return (
    <div className="chart-container anim-fade-in-up delay-200">
      <div className="chart-header">
        <h3 className="chart-title">Monthly Comparison</h3>
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>Income vs Expenses vs Savings</span>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }} barSize={18}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border-subtle)" vertical={false} />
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
            tickFormatter={v => `₹${v/1000}K`}
            width={60}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'var(--border-subtle)' }} />
          <Legend wrapperStyle={{ paddingTop: 16, fontSize: 12 }} />
          <Bar dataKey="income"   name="Income"   fill="#10B981" radius={[4,4,0,0]} animationBegin={200} />
          <Bar dataKey="expenses" name="Expenses" fill="#EF4444" radius={[4,4,0,0]} animationBegin={300} />
          <Bar dataKey="savings"  name="Savings"  fill="#22C55E" radius={[4,4,0,0]} animationBegin={400} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
