import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { ErrorBoundary } from 'react-error-boundary';
import { Toaster } from 'sonner';
import { AlertTriangle } from 'lucide-react';
import { cn } from '../utils/cn';
import { GlobalFilterProvider } from '../context/GlobalFilterContext';

const pageTitleMap = {
  '/': ['Dashboard', 'Real-time executive dashboard'],
  '/sales': ['Sales Intelligence', 'Multi-dimensional sales analytics'],
  '/targets': ['Target Tracking', 'Achievement vs target comparison'],
  '/geo': ['Geo & Global Intelligence', 'Drill-down map analytics · India & International'],
  '/customers': ['Customer Health', 'Customer classification & insights'],
  '/accounts': ['Accounts Cockpit', 'Receivables, payables & interest'],
  '/receivables': ['Receivables', 'Invoices, reminders & collections'],
  '/inventory': ['Inventory Intelligence', 'Stock movement & health analysis'],
  '/cross-sell': ['Cross Sell Engine', 'AI-powered product recommendations'],
  '/trend-lab': ['Trend Lab', 'Monthly, quarterly & yearly trends'],
  '/tasks': ['Task Cockpit', 'Unified task management'],
  '/admin': ['Admin Panel', 'User management & audit logs'],
};

function ErrorFallback({ error }) {
  return (
    <div className="card border-intent-danger-border bg-intent-danger-bg flex flex-col items-center justify-center text-center p-8 min-h-[200px]">
      <AlertTriangle className="w-8 h-8 text-intent-danger-text mb-3" strokeWidth={1.5} />
      <h3 className="text-sm font-semibold text-intent-danger-text">Component Error</h3>
      <p className="text-xs text-intent-danger-text/70 mt-1 mb-4 max-w-[250px] truncate">{error.message}</p>
      <button className="btn-secondary text-intent-danger-text text-xs" onClick={() => window.location.reload()}>Retry</button>
    </div>
  );
}

export default function DashboardLayout() {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const location = useLocation();
  const path = location.pathname;
  const [title, desc] = pageTitleMap[path] || ['Dashboard', ''];

  return (
    <GlobalFilterProvider>
        <div className="flex h-screen bg-surface-secondary overflow-hidden font-sans text-text-primary relative">
          <Sidebar isMobileOpen={isMobileOpen} setIsMobileOpen={setIsMobileOpen} />

          <div className="flex-1 flex flex-col ml-0 lg:ml-[232px] overflow-hidden transition-all duration-300">
            <Header title={title} description={desc} onMenuClick={() => setIsMobileOpen(true)} />

            <main className="flex-1 overflow-y-auto custom-scrollbar">
              <div className="px-4 lg:px-6 py-5 max-w-[1600px] mx-auto w-full">
                <ErrorBoundary FallbackComponent={ErrorFallback}>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    key={path}
                  >
                    <Outlet />
                  </motion.div>
                </ErrorBoundary>
              </div>
            </main>
          </div>

          <div className="fixed bottom-6 right-[44px] z-[9999] pointer-events-none select-none">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2.5 px-4 py-2 bg-white/90 backdrop-blur-xl rounded-full shadow-[0_8px_32px_rgba(139,92,246,0.15)] border border-white/50"
            >
              <span className="text-[10px] font-black text-slate-400 tracking-widest uppercase">
                Powered By
              </span>
              <img
                src="https://cdn.prod.website-files.com/690ec911550adb97c4a56495/69399fa4c6253325791cd9ce_pucho%20logo.webp"
                alt="Pucho.ai"
                className="h-4 w-auto object-contain"
              />
            </motion.div>
          </div>

          <Toaster position="bottom-right" richColors />
        </div>
    </GlobalFilterProvider>
  );
}