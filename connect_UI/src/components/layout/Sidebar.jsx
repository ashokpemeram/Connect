import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  Receipt, 
  Layers, 
  AlertTriangle, 
  BarChart3, 
  Settings,
  X,
  Cable
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = ({ isOpen, onClose }) => {
  const { user } = useAuth();
  
  if (!user) return null;

  const isProprietor = user.role === 'proprietor';

  const menuItems = isProprietor 
    ? [
        { name: 'Dashboard', path: '/proprietor', icon: LayoutDashboard },
        { name: 'Customers', path: '/proprietor/customers', icon: Users },
        { name: 'Billing & Payments', path: '/proprietor/billing', icon: Receipt },
        { name: 'Subscription Plans', path: '/proprietor/plans', icon: Layers },
        { name: 'Complaints', path: '/proprietor/complaints', icon: AlertTriangle },
        { name: 'Reports & Analytics', path: '/proprietor/reports', icon: BarChart3 },
        { name: 'Settings', path: '/proprietor/settings', icon: Settings },
      ]
    : [
        { name: 'Dashboard', path: '/customer', icon: LayoutDashboard },
        { name: 'My Subscription', path: '/customer/subscription', icon: Layers },
        { name: 'Billing & Invoices', path: '/customer/billing', icon: Receipt },
        { name: 'Support / Raise Ticket', path: '/customer/support', icon: AlertTriangle },
        { name: 'Settings', path: '/customer/settings', icon: Settings },
      ];

  const sidebarContent = (
    <div className="h-full flex flex-col bg-surface border-r border-outline-variant p-md w-sidebar-width select-none">
      {/* Brand Header */}
      <div className="mb-xl px-sm flex items-center justify-between">
        <div className="flex items-center gap-sm">
          <div className="bg-primary text-white p-1 rounded-lg flex items-center justify-center">
            <Cable className="h-5 w-5" />
          </div>
          <div>
            <h1 className="font-headline-md text-primary font-bold tracking-tight">Connect</h1>
            <p className="font-label-caps text-label-caps text-on-surface-variant uppercase text-[9px] tracking-widest mt-0.5">
              Infrastructure
            </p>
          </div>
        </div>
        {/* Mobile close button */}
        <button 
          onClick={onClose}
          className="md:hidden p-1 text-on-surface-variant hover:bg-surface-container rounded-sm transition-colors"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 flex flex-col gap-xs">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/proprietor' || item.path === '/customer'}
              onClick={onClose}
              className={({ isActive }) => `
                flex items-center gap-md px-md py-3 rounded transition-all duration-150 ease-in-out font-medium text-body-sm
                ${isActive 
                  ? 'bg-primary-container text-white font-semibold shadow-sm' 
                  : 'text-on-surface-variant hover:bg-primary-container/10 hover:text-primary'
                }
              `}
            >
              <Icon className="h-[18px] w-[18px] flex-shrink-0" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Footer Branding */}
      <div className="pt-md border-t border-outline-variant px-sm mt-auto">
        <p className="font-label-caps text-[9px] text-on-surface-variant/50 tracking-wider">
          SYSTEM TERMINAL V0.4
        </p>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Persistent) */}
      <aside className="hidden md:block fixed left-0 top-0 h-screen w-sidebar-width bg-surface border-r border-outline-variant z-40">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer (Collapsible) */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 bg-black z-50 md:hidden"
            />
            {/* Sidebar Slider */}
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed left-0 top-0 h-screen bg-surface z-50 md:hidden w-sidebar-width"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;
