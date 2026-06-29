import React, { useEffect } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Info, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Toast = ({ isOpen, onClose, message, type = 'success', title }) => {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  const icons = {
    success: <CheckCircle2 className="h-5 w-5 text-primary" />,
    error: <XCircle className="h-5 w-5 text-secondary" />,
    warning: <AlertTriangle className="h-5 w-5 text-tertiary-container" />,
    info: <Info className="h-5 w-5 text-primary-container" />
  };

  const borderColors = {
    success: 'border-l-4 border-l-primary',
    error: 'border-l-4 border-l-secondary',
    warning: 'border-l-4 border-l-tertiary',
    info: 'border-l-4 border-l-primary-container'
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          className={`fixed bottom-lg right-lg bg-surface/95 backdrop-blur-md p-md rounded shadow-2xl border border-outline-variant flex items-start gap-md z-[100] max-w-sm w-full ${borderColors[type]} precision-shadow`}
        >
          <div className="flex-shrink-0 mt-0.5">
            {icons[type]}
          </div>
          <div className="flex-grow min-w-0">
            {title && (
              <p className="font-bold text-xs text-on-surface mb-0.5 select-none">
                {title}
              </p>
            )}
            <p className="text-[11px] text-on-surface-variant font-medium break-words leading-normal select-none">
              {message}
            </p>
          </div>
          <button
            onClick={onClose}
            className="flex-shrink-0 text-on-surface-variant/40 hover:text-on-surface p-0.5 rounded hover:bg-surface-container transition-colors cursor-pointer"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Toast;
