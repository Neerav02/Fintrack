// ─── Layout Component ─────────────────────────────────────────────────────────

import { useState }   from 'react';
import { Outlet }     from 'react-router-dom';
import Sidebar        from './Sidebar';
import Topbar         from './Topbar';
import FintechBackground from './FintechBackground';
import { useApp }     from '../../context/AppContext';
import { CheckCircle, XCircle } from 'lucide-react';

export default function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { state }                     = useApp();

  return (
    <div className="layout">
      {/* Dynamic Animated Fintech Background */}
      <FintechBackground />

      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="main-content">
        <Topbar onMenuClick={() => setSidebarOpen(true)} />

        <main className="page-wrapper" role="main" id="main-content">
          <Outlet />
        </main>
      </div>

      {/* Toast Notifications */}
      {state.toast && (
        <div className="toast-container" role="alert" aria-live="polite">
          <div className={`toast toast--${state.toast.type}`}>
            <span className="toast__icon">
              {state.toast.type === 'success'
                ? <CheckCircle size={18} />
                : <XCircle    size={18} />}
            </span>
            <span>{state.toast.message}</span>
          </div>
        </div>
      )}
    </div>
  );
}
