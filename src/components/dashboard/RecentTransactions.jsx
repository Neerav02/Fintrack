// ─── Recent Transactions Component ────────────────────────────────────────────

import { useNavigate }    from 'react-router-dom';
import { ArrowRight }     from 'lucide-react';
import { useApp }         from '../../context/AppContext';
import { formatCurrency, formatDate } from '../../utils/formatters';
import Badge              from '../shared/Badge';
import EmptyState         from '../shared/EmptyState';
import { Receipt }        from 'lucide-react';

export default function RecentTransactions() {
  const { state, getCategoryById } = useApp();
  const navigate = useNavigate();

  const recent = [...state.transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 7);

  return (
    <div className="chart-container anim-fade-in-up delay-400">
      <div className="chart-header">
        <h3 className="chart-title">Recent Transactions</h3>
        <button
          className="btn btn--ghost btn--sm"
          onClick={() => navigate('/transactions')}
          id="view-all-transactions-btn"
        >
          View all
          <ArrowRight size={14} />
        </button>
      </div>

      {!recent.length ? (
        <EmptyState
          icon={<Receipt size={28} />}
          title="No transactions yet"
          description="Add your first transaction to get started"
        />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {recent.map((tx, i) => {
            const cat = getCategoryById(tx.category);
            return (
              <div
                key={tx.id}
                className="anim-fade-in-up"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 'var(--space-3)',
                  padding: 'var(--space-3)',
                  borderRadius: 'var(--radius-md)',
                  transition: 'background var(--transition-fast)',
                  cursor: 'default',
                  animationDelay: `${i * 60}ms`,
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-input)'}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                {/* Category icon */}
                <div style={{
                  width: 38, height: 38,
                  borderRadius: 'var(--radius-md)',
                  background: `${cat?.color}20`,
                  border: `1px solid ${cat?.color}40`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 18, flexShrink: 0,
                }}>
                  {cat?.icon || '📦'}
                </div>

                {/* Details */}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)', marginBottom: 2 }} className="truncate">
                    {tx.description}
                  </p>
                  <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center' }}>
                    <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{formatDate(tx.date, 'short')}</span>
                    <Badge variant={tx.type === 'income' ? 'success' : 'danger'} dot>
                      {tx.type}
                    </Badge>
                  </div>
                </div>

                {/* Amount */}
                <span className={tx.type === 'income' ? 'amount-positive' : 'amount-negative'}
                  style={{ fontSize: 'var(--text-sm)', flexShrink: 0 }}>
                  {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
