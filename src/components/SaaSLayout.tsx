import React, { useState } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { useAuth } from '../contexts/AuthContext';

export const SaaSLayout = () => {
  const { user, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (loading) {
    return (
      <div style={{ display: 'flex', minHeight: '100vh', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-primary)' }}>
        <div style={{ fontSize: '1rem', color: 'var(--text-secondary)' }}>Chargement du workspace...</div>
      </div>
    );
  }

  // Double check login
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="saas-layout-wrapper">
      {/* Sidebar Navigation */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Panel */}
      <div className="saas-main-shell">
        {/* Topbar Panel */}
        <Topbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

        {/* Dynamic Nested Page Content */}
        <main className="saas-content-viewport">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
