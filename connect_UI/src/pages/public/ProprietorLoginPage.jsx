import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  Cable, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ShieldAlert,
  Server,
  KeyRound
} from 'lucide-react';
import { motion } from 'framer-motion';

const ProprietorLoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      // Authenticate
      const user = await login(email, password);
      setLoading(false);
      
      // Ensure the logged-in user is a proprietor
      if (user.role !== 'proprietor') {
        setError('Access denied. This terminal is reserved for Network Proprietors.');
        return;
      }
      
      navigate('/proprietor', { replace: true });
    } catch (err) {
      setLoading(false);
      setError('Invalid credentials. For testing, you may use the Quick Select option.');
    }
  };

  const handleQuickLogin = async () => {
    setError('');
    setLoading(true);
    try {
      await login(null, null, 'proprietor');
      setLoading(false);
      navigate('/proprietor', { replace: true });
    } catch (err) {
      setLoading(false);
      setError('Mock login failed.');
    }
  };

  return (
    <div className="bg-[#003e59]/5 min-h-screen flex items-center justify-center font-sans antialiased p-md overflow-y-auto selection:bg-primary/20">
      {/* Background decorations */}
      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none overflow-hidden opacity-40">
        <div className="absolute -top-[10%] -right-[5%] w-[400px] h-[400px] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-[10%] -left-[5%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-3xl" />
      </div>

      <main className="w-full max-w-[440px] z-10 py-lg flex flex-col justify-center">
        {/* Brand Header */}
        <div className="text-center mb-lg select-none">
          <div 
            onClick={() => navigate('/')}
            className="inline-flex items-center justify-center w-14 h-14 bg-primary text-white rounded-xl mb-md shadow-lg hover:opacity-90 cursor-pointer transition-opacity"
          >
            <Cable className="h-7 w-7" />
          </div>
          <h1 className="font-sans font-extrabold text-headline-xl text-primary tracking-tight">Connect</h1>
          {/* <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5 font-semibold tracking-wide uppercase">
            Proprietor Portal
          </p> */}
        </div>

        {/* Login Card */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface-container-lowest rounded-xl precision-shadow border border-outline-variant p-xl relative overflow-hidden"
        >
          {/* Top border highlight line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-primary" />
          
          <div className="mb-lg">
            <div className="flex items-center gap-xs text-primary mb-xs">
              <Server className="h-5 w-5" />
              <span className="text-xs font-bold uppercase tracking-widest font-mono">PROPRIETOR SIGNIN</span>
            </div>
            {/* <h2 className="font-sans font-bold text-headline-md text-primary">Operator Sign In</h2> */}
            {/* <p className="font-body-sm text-body-sm text-on-surface-variant mt-0.5">
              Enter your corporate credentials to manage network operations.
            </p> */}
          </div>

          {error && (
            <div className="mb-md p-md bg-secondary/15 text-secondary text-xs font-semibold rounded-sm border border-secondary/20 flex gap-sm items-center">
              <ShieldAlert className="h-4.5 w-4.5 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-md">
            
            {/* Email Field */}
            <div className="space-y-xs">
              <label className="font-label-caps text-[10px] text-on-surface-variant font-bold block uppercase tracking-wider">
                Proprietor Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-outline h-4.5 w-4.5 pointer-events-none" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-md py-2.5 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none font-sans text-body-sm transition-all placeholder:text-on-surface-variant/40"
                  placeholder="admin@connect.io"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-xs">
              <div className="flex justify-between items-center select-none">
                <label className="font-label-caps text-[10px] text-on-surface-variant font-bold block uppercase tracking-wider">
                  Security Password
                </label>
                <button
                  type="button"
                  onClick={() => navigate('/forgot-password')}
                  className="font-label-caps text-[10px] text-primary hover:underline font-bold tracking-wider uppercase cursor-pointer"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-outline h-4.5 w-4.5 pointer-events-none" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/15 outline-none font-sans text-body-sm transition-all placeholder:text-on-surface-variant/40"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60 hover:text-primary transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
                </button>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-sm pt-xs select-none">
              <input
                id="remember"
                type="checkbox"
                className="w-4 h-4 rounded border-outline-variant text-primary focus:ring-primary/20 transition-all cursor-pointer"
              />
              <label htmlFor="remember" className="font-body-sm text-xs text-on-surface-variant cursor-pointer select-none">
                Remember this terminal for 30 days
              </label>
            </div>

            {/* Login CTA */}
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
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <>
                  <span>Initialize Proprietor Session</span>
                  <ArrowRight className="h-4.5 w-4.5" />
                </>
              )}
            </button>

          </form>

          {/* Demo Account Quick Select */}
          {/* <div className="mt-xl pt-lg border-t border-outline-variant select-none">
            <span className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-widest mb-md text-center">
              DEMO ACCESS
            </span>
            <button
              type="button"
              onClick={handleQuickLogin}
              disabled={loading}
              className="w-full flex flex-col items-center p-md bg-primary-fixed/30 hover:bg-primary-fixed/50 border border-primary/10 rounded text-center transition-all cursor-pointer group"
            >
              <KeyRound className="h-5 w-5 text-primary mb-1 group-hover:scale-105 transition-transform" />
              <span className="text-[11px] font-bold text-primary font-sans leading-none">Quick Access: Proprietor</span>
              <span className="text-[9px] text-on-surface-variant mt-1">Bypass auth for admin role</span>
            </button>
          </div> */}

          {/* Registration Footer */}
          <div className="mt-xl pt-md border-t border-outline-variant text-center select-none">
            <p className="text-xs text-on-surface-variant font-medium">
              Want to switch portal?{' '}
              <button 
                onClick={() => navigate('/login/customer')}
                className="text-primary font-bold hover:underline decoration-2 underline-offset-4 cursor-pointer"
              >
                Go to User Login
              </button>
            </p>
          </div>

        </motion.div>
        
        {/* Footer specifications */}
        {/* <footer className="mt-xl flex flex-wrap justify-center gap-md select-none text-on-surface-variant/40 font-mono text-[9px] uppercase tracking-wider font-bold">
          <span className="flex items-center gap-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Admin Grid
          </span>
          <span className="flex items-center gap-xs">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            Proprietor Terminal
          </span>
        </footer> */}
      </main>
    </div>
  );
};

export default ProprietorLoginPage;
