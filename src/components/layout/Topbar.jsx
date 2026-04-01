// ─── Topbar Component ─────────────────────────────────────────────────────────

import { Menu, Sun, Moon, Shield, Eye, Download } from 'lucide-react';
import { useApp }   from '../../context/AppContext';
import { useTheme } from '../../context/ThemeContext';
import { useLocation } from 'react-router-dom';
import { exportToCSV, exportToJSON } from '../../utils/exportUtils';

const pageTitles = {
  '/':              { title: 'Dashboard',    sub: 'Your financial overview at a glance' },
  '/transactions':  { title: 'Transactions', sub: 'Track and manage all your transactions' },
  '/insights':      { title: 'Insights',     sub: 'Understand your spending patterns' },
};

export default function Topbar({ onMenuClick }) {
  const { state, setRole, showToast } = useApp();
  const { theme, toggleTheme }        = useTheme();
  const location                      = useLocation();

  const pageInfo = pageTitles[location.pathname] || pageTitles['/'];

  const handleRoleToggle = () => {
    const next = state.role === 'admin' ? 'viewer' : 'admin';
    setRole(next);
    showToast({
      message: `Switched to ${next === 'admin' ? 'Admin' : 'Viewer'} role`,
      type: 'success',
    });
  };

  const handleExport = () => {
    exportToCSV(state.transactions, state.categories);
    showToast({ message: 'Transactions exported as CSV', type: 'success' });
  };

  const now  = new Date();
  const hour = now.getHours();
  const greeting =
    hour < 12 ? 'Good morning' :
    hour < 17 ? 'Good afternoon' :
                'Good evening';

  return (
    <header className="topbar" role="banner">
      <div className="topbar__left">
        <button
          className="mobile-menu-btn btn btn--ghost"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
          id="mobile-menu-btn"
        >
          <Menu size={20} />
        </button>

        <div>
          <h1 style={{
            fontSize: 'var(--text-xl)',
            fontFamily: 'var(--font-display)',
            fontWeight: 800,
            background: 'var(--gradient-primary)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            lineHeight: 1.2,
          }}>
            {pageInfo.title}
          </h1>
          <p className="topbar__greeting">{pageInfo.sub}</p>
        </div>
      </div>

      <div className="topbar__right">
        {/* Greeting (desktop) */}
        <span className="topbar__greeting" style={{ display: 'none' }}>
          {greeting}, <strong>User</strong>
        </span>

        {/* Admin Export */}
        {state.role === 'admin' && (
          <button
            className="btn btn--secondary btn--sm"
            onClick={handleExport}
            title="Export transactions as CSV"
            id="export-btn"
          >
            <Download size={14} />
            <span style={{ display: 'none' }}>Export</span>
          </button>
        )}

        {/* Role Switcher */}
        <button
          className="role-switcher"
          onClick={handleRoleToggle}
          aria-label={`Switch role, currently ${state.role}`}
          id="role-switcher-btn"
        >
          {state.role === 'admin'
            ? <><Shield size={14} /><span className="role-badge role-badge--admin">Admin</span></>
            : <><Eye    size={14} /><span className="role-badge role-badge--viewer">Viewer</span></>
          }
        </button>

        {/* Theme Toggle */}
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          id="theme-toggle-btn"
        >
          {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Avatar */}
        <div className="avatar" aria-label="User avatar" title={state.role === 'admin' ? 'Admin User' : 'Viewer User'}>
          {state.role === 'admin' ? 'AU' : 'VU'}
        </div>
      </div>
    </header>
  );
}
