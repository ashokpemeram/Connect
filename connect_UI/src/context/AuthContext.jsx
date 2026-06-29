import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Restore session from localStorage
    const savedUser = localStorage.getItem('connect_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password, forcedRole = null) => {
    setLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    let userRole = 'proprietor';
    let userName = 'Alex Rivera';
    let targetEmail = email;

    // Direct role selection if forced
    if (forcedRole) {
      userRole = forcedRole;
      userName = forcedRole === 'proprietor' ? 'Alex Rivera' : 'Julianne Davenport';
      targetEmail = forcedRole === 'proprietor' ? 'admin@connect.io' : 'julianne.d@gmail.com';
    } else {
      // Crude evaluation based on email keywords
      if (email.includes('customer') || email.includes('julianne') || email.includes('user')) {
        userRole = 'customer';
        userName = 'Julianne Davenport';
      }
    }

    const authUser = {
      name: userName,
      email: targetEmail,
      role: userRole, // 'proprietor' or 'customer'
      customerId: userRole === 'customer' ? 'CC-48201' : null, // link customer account
    };

    setUser(authUser);
    localStorage.setItem('connect_user', JSON.stringify(authUser));
    setLoading(false);
    return authUser;
  };

  const register = async (name, email, password, role) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));

    const authUser = {
      name,
      email,
      role, // 'proprietor' or 'customer'
      customerId: role === 'customer' ? `CC-${Math.floor(10000 + Math.random() * 90000)}` : null,
    };

    setUser(authUser);
    localStorage.setItem('connect_user', JSON.stringify(authUser));
    setLoading(false);
    return authUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('connect_user');
  };

  const forgotPassword = async (email) => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return true;
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, forgotPassword }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
