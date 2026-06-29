import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import ProtectedRoute from './components/layout/ProtectedRoute';
import Sidebar from './components/layout/Sidebar';
import Navbar from './components/layout/Navbar';

// Public pages
import LandingPage from './pages/public/LandingPage';
import LoginPage from './pages/public/LoginPage';
import ProprietorLoginPage from './pages/public/ProprietorLoginPage';
import CustomerLoginPage from './pages/public/CustomerLoginPage';
import RegisterPage from './pages/public/RegisterPage';
import ForgotPasswordPage from './pages/public/ForgotPasswordPage';

// Operator pages
import OperatorDashboard from './pages/operator/OperatorDashboard';
import CustomerManagement from './pages/operator/CustomerManagement';
import CustomerDetails from './pages/operator/CustomerDetails';
import SubscriptionPlans from './pages/operator/SubscriptionPlans';
import BillingPayments from './pages/operator/BillingPayments';
import ComplaintsManagement from './pages/operator/ComplaintsManagement';
import ReportsAnalytics from './pages/operator/ReportsAnalytics';
import OperatorSettings from './pages/operator/OperatorSettings';

// Customer pages
import CustomerDashboard from './pages/customer/CustomerDashboard';
import CustomerSubscription from './pages/customer/CustomerSubscription';
import CustomerBilling from './pages/customer/CustomerBilling';
import CustomerSupport from './pages/customer/CustomerSupport';
import CustomerSettings from './pages/customer/CustomerSettings';

import './App.css';

// Layout wrapper for dashboard screens including Sidebar and Top Navbar
const DashboardLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-surface text-on-surface">
      {/* Side bar Navigation panel */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main content right panel */}
      <div className="flex-1 flex flex-col md:pl-sidebar-width min-w-0">
        
        {/* Global top navigation banner */}
        <Navbar onMenuToggle={() => setSidebarOpen(true)} />
        
        {/* Scrollable Canvas area */}
        <main className="p-lg flex-1 overflow-y-auto custom-scrollbar h-[calc(100vh-64px)]">
          <div className="max-w-container-max mx-auto h-full">
            <Outlet />
          </div>
        </main>

      </div>
    </div>
  );
};

const App = () => {
  return (
    <Router>
      <AuthProvider>
        <DataProvider>
          <Routes>
            {/* Public auth pages */}
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/login/proprietor" element={<ProprietorLoginPage />} />
            <Route path="/login/customer" element={<CustomerLoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/forgot-password" element={<ForgotPasswordPage />} />

            {/* Operator dashboard routes */}
            <Route 
              path="/" 
              element={
                <ProtectedRoute allowedRole="operator">
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<OperatorDashboard />} />
              <Route path="customers" element={<CustomerManagement />} />
              <Route path="customers/:id" element={<CustomerDetails />} />
              <Route path="plans" element={<SubscriptionPlans />} />
              <Route path="billing" element={<BillingPayments />} />
              <Route path="complaints" element={<ComplaintsManagement />} />
              <Route path="reports" element={<ReportsAnalytics />} />
              <Route path="settings" element={<OperatorSettings />} />
            </Route>

            {/* Customer dashboard routes */}
            <Route 
              path="/customer" 
              element={
                <ProtectedRoute allowedRole="customer">
                  <DashboardLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<CustomerDashboard />} />
              <Route path="subscription" element={<CustomerSubscription />} />
              <Route path="billing" element={<CustomerBilling />} />
              <Route path="support" element={<CustomerSupport />} />
              <Route path="settings" element={<CustomerSettings />} />
            </Route>

            {/* Fallback wildcard */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </DataProvider>
      </AuthProvider>
    </Router>
  );
};

export default App;
