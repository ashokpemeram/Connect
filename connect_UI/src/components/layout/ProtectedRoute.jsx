import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children, allowedRole }) => {
  const { user, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div class="min-h-screen bg-mesh flex items-center justify-center">
        <div class="flex flex-col items-center gap-sm">
          <svg class="animate-spin h-8 w-8 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <span class="font-label-caps text-label-caps text-on-surface-variant">Restoring session...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    // Redirect to the appropriate portal-specific login page but save the current location
    const isCustomerPath = location.pathname.startsWith('/customer');
    const targetLogin = isCustomerPath ? '/login/customer' : '/login/proprietor';
    return <Navigate to={targetLogin} state={{ from: location }} replace />;
  }

  if (allowedRole && user.role !== allowedRole) {
    // If authenticated but role matches customer, route to customer dashboard, or vice versa
    return <Navigate to={user.role === 'customer' ? '/customer' : '/proprietor'} replace />;
  }

  return children;
};

export default ProtectedRoute;
