// ─── Transactions Page ────────────────────────────────────────────────────────

import { useState }          from 'react';
import { Plus, Download }    from 'lucide-react';
import { useApp }            from '../context/AppContext';
import TransactionFilter     from '../components/transactions/TransactionFilter';
import TransactionTable      from '../components/transactions/TransactionTable';
import TransactionModal      from '../components/transactions/TransactionModal';
import { exportToCSV }       from '../utils/exportUtils';

export default function Transactions() {
  const { state, filteredTransactions, showToast } = useApp();
  const [modalOpen, setModalOpen]       = useState(false);
  const [editTransaction, setEditTx]    = useState(null);

  const isAdmin = state.role === 'admin';

  const handleAdd = () => {
    setEditTx(null);
    setModalOpen(true);
  };

  const handleEdit = (tx) => {
    setEditTx(tx);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setEditTx(null);
  };

  const handleExport = () => {
    exportToCSV(filteredTransactions, state.categories);
    showToast({ message: `Exported ${filteredTransactions.length} transactions`, type: 'success' });
  };

  return (
    <div>
      {/* Header */}
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 'var(--space-4)' }}>
        <div>
          <h2 className="page-header__title">All Transactions</h2>
          <p className="page-header__subtitle">
            {filteredTransactions.length} transaction{filteredTransactions.length !== 1 ? 's' : ''} found
          </p>
        </div>

        <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
          {isAdmin && (
            <>
              <button className="btn btn--secondary btn--sm" onClick={handleExport} id="export-transactions-btn">
                <Download size={14} />
                Export CSV
              </button>
              <button className="btn btn--primary" onClick={handleAdd} id="add-transaction-btn">
                <Plus size={16} />
                Add Transaction
              </button>
            </>
          )}
        </div>
      </div>

      {/* Viewer notice */}
      {!isAdmin && (
        <div className="anim-fade-in" style={{
          padding: 'var(--space-4) var(--space-5)',
          background: 'var(--color-info-bg)',
          border: '1px solid var(--color-info-border)',
          borderRadius: 'var(--radius-lg)',
          marginBottom: 'var(--space-6)',
          display: 'flex',
          alignItems: 'center',
          gap: 'var(--space-3)',
          fontSize: 'var(--text-sm)',
          color: 'var(--color-info)',
        }}>
          <span>👁️</span>
          <span>You&apos;re viewing as <strong>Viewer</strong>. Switch to Admin role to add, edit, or delete transactions.</span>
        </div>
      )}

      {/* Filters */}
      <TransactionFilter />

      {/* Table */}
      <TransactionTable onEdit={handleEdit} />

      {/* Modal */}
      {isAdmin && (
        <TransactionModal
          isOpen={modalOpen}
          onClose={handleCloseModal}
          editTransaction={editTransaction}
        />
      )}
    </div>
  );
}
