import React from 'react';
import { motion } from 'framer-motion';

const Button = ({ 
  children, 
  variant = 'primary', // 'primary', 'secondary', 'ghost', 'destructive', 'outline'
  size = 'md', // 'sm', 'md', 'lg'
  icon: Icon,
  iconPosition = 'left',
  loading = false,
  onClick,
  type = 'button',
  disabled = false,
  className = ''
}) => {
  
  // Custom button styles from Connect design guidelines
  const variants = {
    primary: 'bg-primary text-white border border-transparent hover:bg-primary-container active:scale-[0.98]',
    secondary: 'bg-primary/5 text-primary border border-primary/20 hover:bg-primary/10 active:scale-[0.98]',
    ghost: 'text-on-surface-variant hover:bg-primary-container/10 hover:text-primary active:scale-[0.98]',
    destructive: 'bg-secondary text-white border border-transparent hover:bg-secondary/90 active:scale-[0.98]',
    outline: 'bg-surface border border-outline text-primary hover:bg-surface-container active:scale-[0.98]'
  };

  const sizes = {
    sm: 'px-md py-1.5 text-xs font-semibold rounded-sm',
    md: 'px-lg py-2.5 text-body-sm font-semibold rounded-sm',
    lg: 'px-xl py-3 text-body-lg font-bold rounded-lg'
  };

  const baseStyles = 'inline-flex items-center justify-center gap-sm transition-all duration-150 focus:outline-none select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none';

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
    >
      {loading && (
        <svg className="animate-spin -ml-1 mr-1 h-4 w-4" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
        </svg>
      )}

      {!loading && Icon && iconPosition === 'left' && (
        <Icon className="h-4 w-4 flex-shrink-0" />
      )}
      
      <span>{children}</span>

      {!loading && Icon && iconPosition === 'right' && (
        <Icon className="h-4 w-4 flex-shrink-0" />
      )}
    </motion.button>
  );
};

export default Button;
