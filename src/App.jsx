// ─── App.jsx — Router Setup ───────────────────────────────────────────────────

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider }  from './context/ThemeContext';
import { AppProvider }    from './context/AppContext';
import Layout             from './components/layout/Layout';
import Dashboard          from './pages/Dashboard';
import Transactions       from './pages/Transactions';
import Insights           from './pages/Insights';

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AppProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/"             element={<Dashboard />}    />
              <Route path="/transactions" element={<Transactions />} />
              <Route path="/insights"     element={<Insights />}     />
            </Route>
          </Routes>
        </AppProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
