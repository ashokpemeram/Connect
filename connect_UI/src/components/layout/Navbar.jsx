import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import { 
  Menu, 
  Search, 
  Bell, 
  LogOut, 
  User, 
  Monitor, 
  Shuffle, 
  HelpCircle 
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ onMenuToggle }) => {
  const { user, logout, login } = useAuth();
  const { complaints } = useData();
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const navigate = useNavigate();

  if (!user) return null;

  const handleLogout = () => {
    const role = user?.role;
    logout();
    if (role === 'customer') {
      navigate('/login/customer');
    } else {
      navigate('/login/proprietor');
    }
  };

  const toggleDemoRole = async () => {
    const nextRole = user.role === 'proprietor' ? 'customer' : 'proprietor';
    const authUser = await login(null, null, nextRole);
    setShowProfileDropdown(false);
    navigate(nextRole === 'proprietor' ? '/proprietor' : '/customer');
  };

  // Get unresolved high-priority complaints as mock notifications
  const pendingNotifications = complaints.filter(c => c.status !== 'Resolved').slice(0, 3);

  return (
    <header className="h-16 px-lg flex justify-between items-center bg-surface/80 backdrop-blur-md border-b border-outline-variant sticky top-0 z-30 transition-all duration-300">
      
      {/* Left side search & mobile menu */}
      <div className="flex items-center gap-md flex-1">
        <button
          onClick={onMenuToggle}
          className="md:hidden p-2 text-on-surface-variant hover:bg-surface-container rounded transition-colors"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        {/* Global Search Bar */}
        <div className="relative w-full max-w-md hidden sm:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60 h-4.5 w-4.5 pointer-events-none" />
          <input
            className="w-full bg-surface-container-low border border-outline-variant rounded px-xl py-1.5 text-body-sm focus:ring-2 focus:ring-primary/15 focus:border-primary outline-none transition-all placeholder:text-on-surface-variant/40"
            placeholder="Search terminal commands, nodes, clients..."
            type="text"
          />
        </div>
      </div>

      {/* Right side actions */}
      <div className="flex items-center gap-md relative">
        
        {/* Role Demo Switcher (Shortcut Banner) */}
        <button
          onClick={toggleDemoRole}
          title={`Switch to ${user.role === 'proprietor' ? 'Customer' : 'Proprietor'} Dashboard`}
          className="flex items-center gap-sm px-sm py-1.5 bg-primary/5 hover:bg-primary/10 border border-primary/20 text-primary rounded-sm transition-all text-xs font-semibold select-none cursor-pointer"
        >
          <Shuffle className="h-3.5 w-3.5" />
          <span className="hidden lg:inline">Demo Role Switcher</span>
        </button>

        {/* Notification bell */}
        <div className="relative">
          <button 
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfileDropdown(false);
            }}
            className={`p-2 hover:bg-surface-container-high rounded-full transition-colors text-on-surface-variant relative cursor-pointer ${showNotifications ? 'bg-surface-container-high' : ''}`}
          >
            <Bell className="h-4.5 w-4.5" />
            {pendingNotifications.length > 0 && (
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-secondary rounded-full" />
            )}
          </button>

          {/* Notifications Dropdown */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-surface-container-lowest border border-outline-variant rounded-lg precision-shadow overflow-hidden z-50">
              <div className="p-md border-b border-outline-variant bg-surface-container-low flex justify-between items-center">
                <span className="font-label-caps text-label-caps text-on-surface">Active Alerts</span>
                <span className="text-[10px] text-secondary font-bold uppercase">{pendingNotifications.length} items</span>
              </div>
              <div className="divide-y divide-outline-variant max-h-64 overflow-y-auto custom-scrollbar">
                {pendingNotifications.length > 0 ? (
                  pendingNotifications.map((notif) => (
                    <div 
                      key={notif.id} 
                      onClick={() => {
                        setShowNotifications(false);
                        navigate(user.role === 'proprietor' ? '/proprietor/complaints' : '/customer/support');
                      }}
                      className="p-md hover:bg-surface transition-colors cursor-pointer"
                    >
                      <div className="flex justify-between items-start mb-0.5">
                        <span className="font-semibold text-xs text-primary">{notif.category}</span>
                        <span className={`text-[9px] px-1.5 py-0.5 rounded-sm font-bold ${notif.priority === 'High' ? 'bg-error/10 text-error' : 'bg-tertiary/10 text-tertiary-container'}`}>{notif.priority}</span>
                      </div>
                      <p className="text-[11px] text-on-surface-variant line-clamp-2">{notif.description}</p>
                      <span className="text-[9px] text-on-surface-variant/40 mt-1 block">{notif.dateRaised}</span>
                    </div>
                  ))
                ) : (
                  <div className="p-xl text-center text-on-surface-variant/40 text-xs">
                    No active notifications
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="h-6 w-px bg-outline-variant" />

        {/* User Profile Avatar Dropdown */}
        <div className="relative">
          <div 
            onClick={() => {
              setShowProfileDropdown(!showProfileDropdown);
              setShowNotifications(false);
            }}
            className="flex items-center gap-sm cursor-pointer hover:bg-surface-container-high p-1 px-2 rounded-lg transition-colors select-none"
          >
            <div className="text-right hidden sm:block">
              <p className="font-label-caps text-[10px] text-on-surface-variant uppercase tracking-wider font-semibold">
                {user.role}
              </p>
              <p className="font-body-sm text-body-sm font-bold text-primary">
                {user.name}
              </p>
            </div>
            <div className="w-8 h-8 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary font-bold">
              {user.name.split(' ').map(n => n[0]).join('')}
            </div>
          </div>

          {/* Profile Dropdown Box */}
          {showProfileDropdown && (
            <div className="absolute right-0 mt-2 w-56 bg-surface-container-lowest border border-outline-variant rounded-lg precision-shadow overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="p-md border-b border-outline-variant bg-surface-container-low">
                <p className="font-bold text-xs text-on-surface">{user.name}</p>
                <p className="text-[11px] text-on-surface-variant break-all">{user.email}</p>
              </div>
              <div className="p-sm flex flex-col gap-xs">
                <button
                  onClick={() => {
                    setShowProfileDropdown(false);
                    navigate(user.role === 'proprietor' ? '/proprietor/settings' : '/customer/settings');
                  }}
                  className="flex items-center gap-sm w-full px-md py-2 rounded text-left hover:bg-surface text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  <User className="h-4 w-4" />
                  <span>Edit Profile</span>
                </button>
                <button
                  onClick={toggleDemoRole}
                  className="flex items-center gap-sm w-full px-md py-2 rounded text-left hover:bg-surface text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                >
                  <Monitor className="h-4 w-4" />
                  <span>Demo Switch Role</span>
                </button>
                <div className="h-px bg-outline-variant my-1" />
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-sm w-full px-md py-2 rounded text-left hover:bg-error-container/20 text-xs text-error hover:bg-error/5 transition-colors cursor-pointer"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Log Out</span>
                </button>
              </div>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};

export default Navbar;
