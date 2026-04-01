// ─── Sidebar Component ────────────────────────────────────────────────────────

import { NavLink }       from 'react-router-dom';
import { LayoutDashboard, Receipt, TrendingUp, X, Wallet } from 'lucide-react';

const navItems = [
  { to: '/',             icon: LayoutDashboard, label: 'Dashboard',    badge: null },
  { to: '/transactions', icon: Receipt,          label: 'Transactions', badge: null },
  { to: '/insights',     icon: TrendingUp,       label: 'Insights',     badge: null },
];

export default function Sidebar({ isOpen, onClose }) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="mobile-nav-overlay"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside className={`sidebar${isOpen ? ' sidebar--open' : ''}`} role="navigation" aria-label="Main navigation">
        {/* Logo */}
        <div className="sidebar__logo">
          <div className="sidebar__logo-icon" aria-hidden="true">₮</div>
          <span className="sidebar__logo-text">FinTrack</span>
          {/* Mobile close */}
          <button
            className="btn btn--icon btn--ghost"
            style={{ marginLeft: 'auto', display: 'none' }}
            onClick={onClose}
            aria-label="Close menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Nav */}
        <nav className="sidebar__nav">
          <p className="sidebar__section-label">Main Menu</p>

          {navItems.map(({ to, icon: Icon, label, badge }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `nav-item${isActive ? ' active' : ''}`}
              onClick={onClose}
            >
              <span className="nav-item__icon">
                <Icon size={18} />
              </span>
              <span>{label}</span>
              {badge && <span className="nav-item__badge">{badge}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="sidebar__footer">
          <div className="nav-item" style={{ cursor: 'default', opacity: 0.6 }}>
            <span className="nav-item__icon"><Wallet size={18} /></span>
            <div>
              <div style={{ fontSize: 'var(--text-sm)', fontWeight: 600, color: 'var(--text-primary)' }}>Finance Dashboard</div>
              <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>v1.0.0</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
