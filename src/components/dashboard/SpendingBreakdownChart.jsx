// ─── Spending Breakdown Chart ─────────────────────────────────────────────────

import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { useApp }         from '../../context/AppContext';
import { formatCurrency } from '../../utils/formatters';

const RADIAN = Math.PI / 180;

const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.05) return null;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central"
      style={{ fontSize: 11, fontWeight: 700, fontFamily: 'var(--font-sans)' }}>
      {`${(percent * 100).toFixed(0)}%`}
    </text>
  );
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { name, value, payload: item } = payload[0];
  return (
    <div style={{
      background: 'var(--bg-modal)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-md)',
      padding: 'var(--space-3) var(--space-4)',
      boxShadow: 'var(--shadow-lg)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 18 }}>{item.icon}</span>
        <span style={{ fontWeight: 700, color: 'var(--text-primary)', fontSize: 13 }}>{name}</span>
      </div>
      <p style={{ color: item.color, fontWeight: 700, marginTop: 4, fontSize: 14 }}>
        {formatCurrency(value)}
      </p>
    </div>
  );
};

export default function SpendingBreakdownChart() {
  const { state } = useApp();

  // Aggregate expenses by category
  const categoryMap = {};
  state.transactions
    .filter(t => t.type === 'expense')
    .forEach(t => {
      const cat = state.categories.find(c => c.id === t.category);
      if (!cat) return;
      if (!categoryMap[t.category]) {
        categoryMap[t.category] = { name: cat.label, value: 0, color: cat.color, icon: cat.icon };
      }
      categoryMap[t.category].value += t.amount;
    });

  const data = Object.values(categoryMap)
    .sort((a, b) => b.value - a.value)
    .slice(0, 7);

  if (!data.length) return null;

  return (
    <div className="chart-container anim-fade-in-up delay-300">
      <div className="chart-header">
        <h3 className="chart-title">Spending Breakdown</h3>
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>By category</span>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="45%"
            innerRadius={65}
            outerRadius={100}
            paddingAngle={3}
            dataKey="value"
            labelLine={false}
            label={renderCustomLabel}
            animationBegin={200}
            animationDuration={1000}
          >
            {data.map((entry, index) => (
              <Cell
                key={`cell-${index}`}
                fill={entry.color}
                stroke="transparent"
              />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend
            formatter={(value) => (
              <span style={{ fontSize: 11, color: 'var(--text-secondary)' }}>{value}</span>
            )}
            wrapperStyle={{ paddingTop: 16 }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
