import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Cable, Mail, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

const ForgotPasswordPage = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  
  const { forgotPassword } = useAuth();
  const navigate = useNavigate();

  const handleReset = async (e) => {
    e.preventDefault();
    setLoading(true);
    await forgotPassword(email);
    setLoading(false);
    setSent(true);
  };

  return (
    <div className="bg-[#FFD9DA]/30 min-h-screen flex items-center justify-center font-sans antialiased p-md overflow-y-auto selection:bg-primary/20">
      <main className="w-full max-w-[440px] z-10 py-xl flex flex-col justify-center">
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
            Reset Password Terminal
          </p>
        </div>

        {/* Forgot Password Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface-container-lowest rounded-xl precision-shadow border border-outline-variant p-xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
          
          {sent ? (
            <div className="text-center py-lg select-none space-y-md">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-primary/10 text-primary rounded-full">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <h2 className="font-sans font-bold text-headline-md text-primary">Instructions sent</h2>
              <p className="font-body-sm text-body-sm text-on-surface-variant leading-relaxed">
                We've dispatched a mock credentials reset link to <strong>{email}</strong>. In a live system, this routes a secure SMTP payload.
              </p>
              <button
                type="button"
                onClick={() => navigate(-1)}
                className="w-full bg-primary text-white py-3 rounded-sm font-semibold text-xs uppercase tracking-wider hover:bg-primary-container transition-all cursor-pointer shadow mt-lg"
              >
                Back to Login
              </button>
            </div>
          ) : (
            <>
              <div className="mb-lg">
                <h2 className="font-sans font-bold text-headline-md text-primary">Forgot password?</h2>
                <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
                  Enter your address and we'll dispatch system bypass details.
                </p>
              </div>

              <form onSubmit={handleReset} className="space-y-md">
                {/* Email Field */}
                <div className="space-y-xs">
                  <label className="font-label-caps text-[10px] text-on-surface-variant font-bold block uppercase tracking-wider">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-outline h-4.5 w-4.5 pointer-events-none" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-md py-2.5 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none font-sans text-body-sm transition-all"
                      placeholder="name@company.com"
                    />
                  </div>
                </div>

                {/* Reset CTA */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary text-white py-3 rounded-sm font-semibold text-xs uppercase tracking-wider hover:bg-primary-container transition-all flex items-center justify-center gap-sm mt-lg cursor-pointer disabled:opacity-50 select-none shadow"
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      <span>Requesting Bypass Link...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Recovery Instructions</span>
                      <ArrowRight className="h-4.5 w-4.5" />
                    </>
                  )}
                </button>
              </form>

              {/* Login Footer */}
              <div className="mt-xl pt-md border-t border-outline-variant text-center select-none">
                <button 
                  onClick={() => navigate(-1)}
                  className="text-xs text-primary font-bold hover:underline cursor-pointer"
                >
                  Back to Sign In
                </button>
              </div>
            </>
          )}

        </motion.div>
      </main>
    </div>
  );
};

export default ForgotPasswordPage;
