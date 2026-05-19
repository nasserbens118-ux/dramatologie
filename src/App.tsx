import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';
import { Layout } from './components/Layout';
import { ProtectedRoute } from './components/ProtectedRoute';

import { Landing } from './pages/Landing';
import { Login } from './pages/Login';
import { ClientDashboard } from './pages/ClientDashboard';
import { ExpertDashboard } from './pages/ExpertDashboard';
import { ExpertRequestDetails } from './pages/ExpertRequestDetails';
import { AdminDashboard } from './pages/AdminDashboard';
import { ServicesPage } from './pages/ServicesPage';
import { WorkshopsPage } from './pages/WorkshopsPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { PartnershipsPage } from './pages/PartnershipsPage';

import { SubmitScript } from './pages/SubmitScript';

import { SaaSLayout } from './components/SaaSLayout';

function App() {
  return (
    <LanguageProvider>
      <AuthProvider>
        <Router>
          <Routes>
          {/* Public Marketing Portal */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Landing />} />
            <Route path="login" element={<Login />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="marketplace" element={<MarketplacePage />} />
            <Route path="scripts" element={<MarketplacePage />} />
            <Route path="workshops" element={<WorkshopsPage />} />
            <Route path="partnerships" element={<PartnershipsPage />} />
          </Route>
          
          {/* SaaS Workspace Portal */}
          <Route element={<SaaSLayout />}>
            {/* Protected Client Routes */}
            <Route element={<ProtectedRoute allowedRoles={['client']} />}>
              <Route path="dashboard/client" element={<ClientDashboard />} />
              <Route path="dashboard/client/submit" element={<SubmitScript />} />
            </Route>

            {/* Protected Expert Routes */}
            <Route element={<ProtectedRoute allowedRoles={['expert']} />}>
              <Route path="dashboard/expert" element={<ExpertDashboard />} />
              <Route path="dashboard/expert/request/:id" element={<ExpertRequestDetails />} />
            </Route>

            {/* Protected Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
              <Route path="dashboard/admin" element={<AdminDashboard />} />
            </Route>
          </Route>
          
          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </AuthProvider>
   </LanguageProvider>
  );
}

export default App;
