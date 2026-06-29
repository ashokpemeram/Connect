import React from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Modal = ({ isOpen, onClose, title, children }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-md">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="bg-surface-container-lowest rounded-xl border border-outline-variant precision-shadow max-w-lg w-full relative z-10 flex flex-col max-h-[90vh] overflow-hidden"
          >
            {/* Top decorative line */}
            <div className="h-1 bg-primary w-full" />

            {/* Header */}
            <div className="p-lg border-b border-outline-variant flex justify-between items-center bg-surface-container-low select-none">
              <h3 className="font-sans font-bold text-headline-md text-primary">
                {title}
              </h3>
              <button
                onClick={onClose}
                className="p-1 text-on-surface-variant hover:text-primary hover:bg-surface-container-high rounded transition-colors cursor-pointer"
                aria-label="Close dialog"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-lg overflow-y-auto custom-scrollbar flex-1 bg-surface-container-lowest">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Modal;
