import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Cable, HelpCircle, ArrowLeft, LayoutDashboard } from 'lucide-react';
import { motion } from 'framer-motion';

const NotFoundPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleReturn = () => {
    if (user) {
      navigate(user.role === 'customer' ? '/customer' : '/proprietor');
    } else {
      navigate('/');
    }
  };

  return (
    <div className="bg-[#FFD9DA]/30 min-h-screen flex items-center justify-center font-sans antialiased p-md overflow-y-auto selection:bg-primary/20">
      {/* Background decorations */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none overflow-hidden opacity-40">
        <div className="absolute -top-[10%] -right-[5%] w-[400px] h-[400px] rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-[10%] -left-[5%] w-[500px] h-[500px] rounded-full bg-secondary/5 blur-3xl" />
      </div>

      <main className="w-full max-w-[460px] z-10 py-xl flex flex-col justify-center">
        {/* Brand Header */}
        <div className="text-center mb-xl select-none">
          <div 
            onClick={() => navigate('/')}
            className="inline-flex items-center justify-center w-14 h-14 bg-primary text-white rounded-xl mb-md shadow-lg hover:opacity-90 cursor-pointer transition-opacity"
          >
            <Cable className="h-7 w-7" />
          </div>
          <h1 className="font-sans font-extrabold text-headline-xl text-primary tracking-tight">Connect</h1>
          <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
            Infrastructure Management System
          </p>
        </div>

        {/* 404 Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface-container-lowest rounded-xl precision-shadow border border-outline-variant p-xl relative overflow-hidden text-center"
        >
          {/* Top border highlight line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-secondary" />

          {/* 404 Illustration Icon */}
          <div className="inline-flex items-center justify-center w-16 h-16 bg-secondary/10 text-secondary rounded-full mb-lg">
            <HelpCircle className="h-8 w-8" />
          </div>

          <div className="mb-xl">
            <h2 className="font-mono text-display-lg font-black text-secondary leading-none tracking-tighter mb-xs select-none">
              404
            </h2>
            <h3 className="font-sans font-bold text-headline-md text-primary">Terminal Path Not Found</h3>
            <p className="font-body-sm text-body-sm text-on-surface-variant mt-md leading-relaxed px-sm">
              The technical system node or configuration path you requested is not listed inside our active network mesh.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="space-y-sm">
            <button
              onClick={handleReturn}
              className="w-full bg-primary text-white py-3 rounded-sm font-semibold text-xs uppercase tracking-wider hover:bg-primary-container transition-all flex items-center justify-center gap-sm cursor-pointer shadow"
            >
              {user ? (
                <>
                  <LayoutDashboard className="h-4.5 w-4.5" />
                  <span>Go to My Dashboard</span>
                </>
              ) : (
                <>
                  <ArrowLeft className="h-4.5 w-4.5" />
                  <span>Return to Home</span>
                </>
              )}
            </button>
            
            {!user && (
              <button
                onClick={() => navigate('/')}
                className="w-full border border-outline text-primary py-3 rounded-sm font-semibold text-xs uppercase tracking-wider hover:bg-surface-container transition-all cursor-pointer"
              >
                Go to Portals
              </button>
            )}
          </div>

        </motion.div>
        
        {/* Footer specifications */}
        <footer className="mt-xl flex flex-wrap justify-center gap-md select-none text-on-surface-variant/40 font-mono text-[9px] uppercase tracking-wider font-bold">
          <span className="flex items-center gap-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            ERR_ROUTE_NOT_FOUND
          </span>
          <span className="flex items-center gap-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" />
            Diagnostic Frame
          </span>
        </footer>
      </main>
    </div>
  );
};

export default NotFoundPage;
