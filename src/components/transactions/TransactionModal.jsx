// ─── Transaction Modal (Add / Edit) ──────────────────────────────────────────

import { useState, useEffect } from 'react';
import Modal  from '../shared/Modal';
import Button from '../shared/Button';
import { useApp }          from '../../context/AppContext';
import { todayInputDate }  from '../../utils/formatters';
import { Save, X }         from 'lucide-react';

const EMPTY_FORM = {
  date:        todayInputDate(),
  description: '',
  payee:       '',
  category:    'food',
  type:        'expense',
  amount:      '',
};

export default function TransactionModal({ isOpen, onClose, editTransaction }) {
  const { addTransaction, updateTransaction, state, showToast } = useApp();
  const [form, setForm]     = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  const isEdit = Boolean(editTransaction);

  // Populate form when editing
  useEffect(() => {
    if (editTransaction) {
      setForm({
        date:        editTransaction.date,
        description: editTransaction.description,
        payee:       editTransaction.payee || '',
        category:    editTransaction.category,
        type:        editTransaction.type,
        amount:      editTransaction.amount.toString(),
      });
    } else {
      setForm(EMPTY_FORM);
    }
    setErrors({});
  }, [editTransaction, isOpen]);

  const validate = () => {
    const e = {};
    if (!form.date)              e.date        = 'Date is required';
    if (!form.description.trim()) e.description = 'Description is required';
    if (!form.amount || isNaN(form.amount) || Number(form.amount) <= 0)
      e.amount = 'Enter a valid positive amount';
    return e;
  };

  const handleChange = (key, val) => {
    setForm(f => ({ ...f, [key]: val }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    const txData = {
      ...form,
      amount: parseFloat(form.amount),
      ...(isEdit ? { id: editTransaction.id } : {}),
    };

    if (isEdit) {
      updateTransaction(txData);
      showToast({ message: 'Transaction updated successfully', type: 'success' });
    } else {
      addTransaction(txData);
      showToast({ message: 'Transaction added successfully', type: 'success' });
    }
    onClose();
  };

  const FieldError = ({ field }) =>
    errors[field] ? (
      <span style={{ color: 'var(--color-danger)', fontSize: 'var(--text-xs)', marginTop: 4 }}>
        {errors[field]}
      </span>
    ) : null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEdit ? 'Edit Transaction' : 'Add Transaction'}
      footer={
        <>
          <Button variant="secondary" onClick={onClose} icon={<X size={14} />}>Cancel</Button>
          <Button variant="primary" onClick={handleSubmit} type="submit" icon={<Save size={14} />}>
            {isEdit ? 'Update' : 'Add Transaction'}
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} noValidate>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>

          {/* Type Toggle */}
          <div className="form-group">
            <label className="label">Transaction Type</label>
            <div style={{ display: 'flex', gap: 'var(--space-2)', background: 'var(--bg-elevated)', padding: 4, borderRadius: 'var(--radius-md)', border: '1px solid var(--border-default)' }}>
              {['expense', 'income'].map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => handleChange('type', t)}
                  className="btn"
                  style={{
                    flex: 1,
                    padding: 'var(--space-2) var(--space-4)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: 'var(--text-sm)',
                    fontWeight: 600,
                    background: form.type === t
                      ? (t === 'income' ? 'var(--color-success)' : 'var(--color-danger)')
                      : 'transparent',
                    color: form.type === t ? '#fff' : 'var(--text-secondary)',
                    boxShadow: 'none',
                    transition: 'all var(--transition-fast)',
                  }}
                  id={`type-${t}-btn`}
                >
                  {t === 'expense' ? '💸' : '💰'} {t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Date */}
          <div className="form-group">
            <label className="label" htmlFor="tx-date">Date</label>
            <input
              id="tx-date"
              type="date"
              className="input"
              value={form.date}
              onChange={e => handleChange('date', e.target.value)}
            />
            <FieldError field="date" />
          </div>

          {/* Description */}
          <div className="form-group">
            <label className="label" htmlFor="tx-description">Description</label>
            <input
              id="tx-description"
              type="text"
              className="input"
              placeholder="e.g., Monthly grocery shopping"
              value={form.description}
              onChange={e => handleChange('description', e.target.value)}
              maxLength={100}
            />
            <FieldError field="description" />
          </div>

          {/* Payee */}
          <div className="form-group">
            <label className="label" htmlFor="tx-payee">Payee / Source</label>
            <input
              id="tx-payee"
              type="text"
              className="input"
              placeholder="e.g., BigBazaar"
              value={form.payee}
              onChange={e => handleChange('payee', e.target.value)}
              maxLength={80}
            />
          </div>

          {/* Category & Amount row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-4)' }}>
            <div className="form-group">
              <label className="label" htmlFor="tx-category">Category</label>
              <select
                id="tx-category"
                className="input select"
                value={form.category}
                onChange={e => handleChange('category', e.target.value)}
              >
                {state.categories.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.icon} {cat.label}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="label" htmlFor="tx-amount">Amount (₹)</label>
              <input
                id="tx-amount"
                type="number"
                className="input"
                placeholder="0.00"
                min="0"
                step="0.01"
                value={form.amount}
                onChange={e => handleChange('amount', e.target.value)}
              />
              <FieldError field="amount" />
            </div>
          </div>

        </div>
      </form>
    </Modal>
  );
}
