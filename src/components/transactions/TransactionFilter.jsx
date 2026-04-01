// ─── Transaction Filter Bar ───────────────────────────────────────────────────

import { Search, X, SlidersHorizontal } from 'lucide-react';
import { useApp }  from '../../context/AppContext';

export default function TransactionFilter() {
  const { state, setFilter, setSearch, resetFilters } = useApp();
  const { filters, search, categories } = state;

  const hasActiveFilters =
    filters.type !== 'all' ||
    filters.category !== 'all' ||
    filters.dateFrom !== '' ||
    filters.dateTo   !== '' ||
    search !== '';

  const expenseCategories = categories.filter(c =>
    !['salary','freelance','investment'].includes(c.id)
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)', marginBottom: 'var(--space-6)' }}>
      <div className="filter-bar">
        {/* Search */}
        <div className="filter-bar__search">
          <Search size={14} className="filter-bar__search-icon" />
          <input
            id="transaction-search"
            type="text"
            className="input"
            placeholder="Search transactions..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label="Search transactions"
          />
        </div>

        {/* Type filter */}
        <select
          id="filter-type"
          className="input select"
          style={{ width: '140px' }}
          value={filters.type}
          onChange={e => setFilter({ type: e.target.value })}
          aria-label="Filter by type"
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        {/* Category filter */}
        <select
          id="filter-category"
          className="input select"
          style={{ width: '180px' }}
          value={filters.category}
          onChange={e => setFilter({ category: e.target.value })}
          aria-label="Filter by category"
        >
          <option value="all">All Categories</option>
          {categories.map(cat => (
            <option key={cat.id} value={cat.id}>{cat.icon} {cat.label}</option>
          ))}
        </select>

        {/* From date */}
        <input
          id="filter-date-from"
          type="date"
          className="input"
          style={{ width: '155px' }}
          value={filters.dateFrom}
          onChange={e => setFilter({ dateFrom: e.target.value })}
          aria-label="Filter from date"
        />

        {/* To date */}
        <input
          id="filter-date-to"
          type="date"
          className="input"
          style={{ width: '155px' }}
          value={filters.dateTo}
          onChange={e => setFilter({ dateTo: e.target.value })}
          aria-label="Filter to date"
        />

        {/* Clear filters */}
        {hasActiveFilters && (
          <button
            className="btn btn--ghost btn--sm"
            onClick={resetFilters}
            title="Clear all filters"
            id="clear-filters-btn"
          >
            <X size={14} />
            Clear
          </button>
        )}
      </div>

      {/* Active filter chips */}
      {hasActiveFilters && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
          {search && (
            <span className="badge badge--primary">
              Search: &quot;{search}&quot;
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', fontSize: 12, marginLeft: 4 }} onClick={() => setSearch('')}>×</button>
            </span>
          )}
          {filters.type !== 'all' && (
            <span className="badge badge--info">
              Type: {filters.type}
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', fontSize: 12, marginLeft: 4 }} onClick={() => setFilter({ type: 'all' })}>×</button>
            </span>
          )}
          {filters.category !== 'all' && (
            <span className="badge badge--warning">
              {categories.find(c => c.id === filters.category)?.label}
              <button style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', fontSize: 12, marginLeft: 4 }} onClick={() => setFilter({ category: 'all' })}>×</button>
            </span>
          )}
        </div>
      )}
    </div>
  );
}
