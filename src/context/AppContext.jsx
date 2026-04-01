// ─── App Context — State Management ──────────────────────────────────────────

import { createContext, useContext, useReducer, useEffect, useCallback } from 'react';
import { transactions as initialTransactions, categories, budgetLimits } from '../data/mockData';
import { generateId } from '../utils/formatters';

// ── Action Types ──────────────────────────────────────────────────────────────
const ACTIONS = {
  SET_ROLE:              'SET_ROLE',
  ADD_TRANSACTION:       'ADD_TRANSACTION',
  UPDATE_TRANSACTION:    'UPDATE_TRANSACTION',
  DELETE_TRANSACTION:    'DELETE_TRANSACTION',
  SET_FILTER:            'SET_FILTER',
  RESET_FILTERS:         'RESET_FILTERS',
  SET_SEARCH:            'SET_SEARCH',
  SET_SORT:              'SET_SORT',
  SHOW_TOAST:            'SHOW_TOAST',
  HIDE_TOAST:            'HIDE_TOAST',
  LOAD_FROM_STORAGE:     'LOAD_FROM_STORAGE',
};

// ── Initial State ─────────────────────────────────────────────────────────────
const initialState = {
  role: 'admin',   // 'admin' | 'viewer'
  transactions: initialTransactions,
  categories,
  budgetLimits,
  filters: {
    type: 'all',
    category: 'all',
    dateFrom: '',
    dateTo: '',
  },
  search: '',
  sort: { field: 'date', direction: 'desc' },
  toast: null,
};

// ── Reducer ───────────────────────────────────────────────────────────────────
function appReducer(state, action) {
  switch (action.type) {

    case ACTIONS.LOAD_FROM_STORAGE:
      return { ...state, ...action.payload };

    case ACTIONS.SET_ROLE:
      return { ...state, role: action.payload };

    case ACTIONS.ADD_TRANSACTION: {
      const newTx = { id: generateId(), ...action.payload };
      return { ...state, transactions: [newTx, ...state.transactions] };
    }

    case ACTIONS.UPDATE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.map(t =>
          t.id === action.payload.id ? { ...t, ...action.payload } : t
        ),
      };

    case ACTIONS.DELETE_TRANSACTION:
      return {
        ...state,
        transactions: state.transactions.filter(t => t.id !== action.payload),
      };

    case ACTIONS.SET_FILTER:
      return { ...state, filters: { ...state.filters, ...action.payload } };

    case ACTIONS.RESET_FILTERS:
      return { ...state, filters: initialState.filters, search: '' };

    case ACTIONS.SET_SEARCH:
      return { ...state, search: action.payload };

    case ACTIONS.SET_SORT:
      return {
        ...state,
        sort: {
          field: action.payload,
          direction:
            state.sort.field === action.payload
              ? (state.sort.direction === 'asc' ? 'desc' : 'asc')
              : 'desc',
        },
      };

    case ACTIONS.SHOW_TOAST:
      return { ...state, toast: action.payload };

    case ACTIONS.HIDE_TOAST:
      return { ...state, toast: null };

    default:
      return state;
  }
}

// ── Context ───────────────────────────────────────────────────────────────────
const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load persisted data
  useEffect(() => {
    try {
      const stored = localStorage.getItem('fintrack-state');
      if (stored) {
        const parsed = JSON.parse(stored);
        dispatch({ type: ACTIONS.LOAD_FROM_STORAGE, payload: {
          transactions: parsed.transactions || initialTransactions,
          role: parsed.role || 'admin',
        }});
      }
    } catch {}
  }, []);

  // Persist on change
  useEffect(() => {
    try {
      localStorage.setItem('fintrack-state', JSON.stringify({
        transactions: state.transactions,
        role: state.role,
      }));
    } catch {}
  }, [state.transactions, state.role]);

  // ── Action Creators ──────────────────────────────────────────────────────
  const setRole            = (role) => dispatch({ type: ACTIONS.SET_ROLE, payload: role });
  const addTransaction     = (tx)   => dispatch({ type: ACTIONS.ADD_TRANSACTION,    payload: tx });
  const updateTransaction  = (tx)   => dispatch({ type: ACTIONS.UPDATE_TRANSACTION, payload: tx });
  const deleteTransaction  = (id)   => dispatch({ type: ACTIONS.DELETE_TRANSACTION, payload: id });
  const setFilter          = (f)    => dispatch({ type: ACTIONS.SET_FILTER,         payload: f });
  const resetFilters        = ()     => dispatch({ type: ACTIONS.RESET_FILTERS });
  const setSearch          = (q)    => dispatch({ type: ACTIONS.SET_SEARCH,         payload: q });
  const setSort            = (fld)  => dispatch({ type: ACTIONS.SET_SORT,           payload: fld });

  const showToast = useCallback(({ message, type = 'success' }) => {
    dispatch({ type: ACTIONS.SHOW_TOAST, payload: { message, type } });
    setTimeout(() => dispatch({ type: ACTIONS.HIDE_TOAST }), 3000);
  }, []);

  // ── Selectors ─────────────────────────────────────────────────────────────
  const filteredTransactions = (() => {
    let txs = [...state.transactions];

    // Search
    if (state.search) {
      const q = state.search.toLowerCase();
      txs = txs.filter(t =>
        t.description.toLowerCase().includes(q) ||
        (t.payee || '').toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    }

    // Filters
    if (state.filters.type !== 'all')     txs = txs.filter(t => t.type === state.filters.type);
    if (state.filters.category !== 'all') txs = txs.filter(t => t.category === state.filters.category);
    if (state.filters.dateFrom)           txs = txs.filter(t => t.date >= state.filters.dateFrom);
    if (state.filters.dateTo)             txs = txs.filter(t => t.date <= state.filters.dateTo);

    // Sort
    txs.sort((a, b) => {
      let valA = a[state.sort.field];
      let valB = b[state.sort.field];
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();
      if (valA < valB) return state.sort.direction === 'asc' ? -1 : 1;
      if (valA > valB) return state.sort.direction === 'asc' ? 1  : -1;
      return 0;
    });

    return txs;
  })();

  const summary = (() => {
    const income   = state.transactions.filter(t => t.type === 'income').reduce((s,t) => s + t.amount, 0);
    const expenses = state.transactions.filter(t => t.type === 'expense').reduce((s,t) => s + t.amount, 0);
    const balance  = income - expenses;
    const savingsRate = income > 0 ? ((balance / income) * 100).toFixed(1) : 0;
    return { income, expenses, balance, savingsRate };
  })();

  const getCategoryById = (id) => state.categories.find(c => c.id === id);

  return (
    <AppContext.Provider value={{
      state,
      filteredTransactions,
      summary,
      getCategoryById,
      setRole,
      addTransaction,
      updateTransaction,
      deleteTransaction,
      setFilter,
      resetFilters,
      setSearch,
      setSort,
      showToast,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
};
