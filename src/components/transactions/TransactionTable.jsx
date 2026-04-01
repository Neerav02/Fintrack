// ─── Transaction Table ────────────────────────────────────────────────────────

import { useState }       from 'react';
import { Pencil, Trash2, ChevronUp, ChevronDown, ChevronsUpDown } from 'lucide-react';
import { useApp }         from '../../context/AppContext';
import { formatCurrency, formatDate } from '../../utils/formatters';
import Badge              from '../shared/Badge';
import EmptyState         from '../shared/EmptyState';
import { Receipt }        from 'lucide-react';

const SortIcon = ({ field, currentSort }) => {
  if (currentSort.field !== field) return <ChevronsUpDown size={13} style={{ opacity: 0.4 }} />;
  return currentSort.direction === 'asc'
    ? <ChevronUp   size={13} style={{ color: 'var(--color-primary)' }} />
    : <ChevronDown size={13} style={{ color: 'var(--color-primary)' }} />;
};

export default function TransactionTable({ onEdit }) {
  const { state, filteredTransactions, deleteTransaction, setSort, showToast, getCategoryById } = useApp();
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  const isAdmin = state.role === 'admin';

  const handleDelete = (id) => {
    if (deleteConfirm === id) {
      deleteTransaction(id);
      showToast({ message: 'Transaction deleted', type: 'success' });
      setDeleteConfirm(null);
    } else {
      setDeleteConfirm(id);
      setTimeout(() => setDeleteConfirm(null), 3000);
    }
  };

  if (!filteredTransactions.length) {
    return (
      <div className="card">
        <EmptyState
          icon={<Receipt size={28} />}
          title="No transactions found"
          description="Try adjusting your filters or search terms."
        />
      </div>
    );
  }

  return (
    <div className="table-wrapper anim-fade-in-up">
      <table className="table" aria-label="Transactions table">
        <thead>
          <tr>
            <th
              className="sortable"
              onClick={() => setSort('date')}
              aria-sort={state.sort.field === 'date' ? state.sort.direction : 'none'}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                Date <SortIcon field="date" currentSort={state.sort} />
              </span>
            </th>
            <th>Description</th>
            <th>Category</th>
            <th>Type</th>
            <th
              className="sortable"
              onClick={() => setSort('amount')}
              aria-sort={state.sort.field === 'amount' ? state.sort.direction : 'none'}
              style={{ textAlign: 'right' }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>
                Amount <SortIcon field="amount" currentSort={state.sort} />
              </span>
            </th>
            {isAdmin && <th style={{ textAlign: 'center' }}>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {filteredTransactions.map((tx, i) => {
            const cat = getCategoryById(tx.category);
            return (
              <tr key={tx.id} className="anim-fade-in" style={{ animationDelay: `${i * 20}ms` }}>
                <td style={{ color: 'var(--text-muted)', whiteSpace: 'nowrap', fontSize: 'var(--text-sm)' }}>
                  {formatDate(tx.date, 'short')}
                </td>
                <td>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: 'var(--text-sm)' }}>{tx.description}</p>
                    {tx.payee && <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>{tx.payee}</p>}
                  </div>
                </td>
                <td>
                  {cat && (
                    <span style={{
                      display: 'inline-flex', alignItems: 'center', gap: 6,
                      background: `${cat.color}15`,
                      border: `1px solid ${cat.color}30`,
                      color: cat.color,
                      padding: '3px 10px',
                      borderRadius: 'var(--radius-full)',
                      fontSize: 'var(--text-xs)',
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                    }}>
                      <span>{cat.icon}</span>
                      {cat.label}
                    </span>
                  )}
                </td>
                <td>
                  <Badge variant={tx.type === 'income' ? 'success' : 'danger'} dot>
                    {tx.type}
                  </Badge>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <span className={tx.type === 'income' ? 'amount-positive' : 'amount-negative'}>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </span>
                </td>
                {isAdmin && (
                  <td>
                    <div style={{ display: 'flex', gap: 'var(--space-2)', justifyContent: 'center' }}>
                      <button
                        className="btn btn--ghost btn--icon"
                        onClick={() => onEdit(tx)}
                        title="Edit transaction"
                        aria-label={`Edit ${tx.description}`}
                        id={`edit-btn-${tx.id}`}
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        className={`btn btn--icon ${deleteConfirm === tx.id ? 'btn--danger' : 'btn--ghost'}`}
                        onClick={() => handleDelete(tx.id)}
                        title={deleteConfirm === tx.id ? 'Click again to confirm' : 'Delete transaction'}
                        aria-label={`Delete ${tx.description}`}
                        id={`delete-btn-${tx.id}`}
                        style={{ color: deleteConfirm === tx.id ? undefined : 'var(--color-danger)' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                )}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
