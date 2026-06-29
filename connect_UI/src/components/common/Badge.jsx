import React from 'react';

const Badge = ({ children, status }) => {
  const normalized = (status || children || '').toString().toLowerCase().trim();

  // Mappings to standard colors matching the Baltic and Raspberry specifications
  let classes = 'bg-surface-container-high text-on-surface-variant';

  if (normalized === 'active' || normalized === 'paid' || normalized === 'resolved' || normalized === 'successful') {
    classes = 'bg-primary/10 text-primary border border-primary/20';
  } else if (normalized === 'suspended' || normalized === 'overdue' || normalized === 'failed' || normalized === 'high') {
    classes = 'bg-secondary/10 text-secondary border border-secondary/20';
  } else if (normalized === 'inactive' || normalized === 'waived' || normalized === 'low') {
    classes = 'bg-surface-container-highest text-on-surface-variant border border-outline-variant';
  } else if (normalized === 'pending' || normalized === 'unpaid' || normalized === 'medium' || normalized === 'in progress') {
    classes = 'bg-tertiary/10 text-tertiary-container border border-tertiary/20';
  }

  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-sm text-[11px] font-bold uppercase tracking-wider select-none ${classes}`}>
      {children}
    </span>
  );
};

export default Badge;
