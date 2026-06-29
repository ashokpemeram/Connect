import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  ArrowRight, 
  Receipt, 
  TrendingUp, 
  Users, 
  AlertTriangle, 
  Check, 
  Globe, 
  Layers, 
  ShieldCheck, 
  Cable,
  ChevronDown
} from 'lucide-react';
import { motion } from 'framer-motion';

const LandingPage = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [showPortalDropdown, setShowPortalDropdown] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowPortalDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleCTA = () => {
    if (user) {
      navigate(user.role === 'customer' ? '/customer' : '/proprietor');
    } else {
      setShowPortalDropdown(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleProprietorPortal = () => {
    setShowPortalDropdown(false);
    if (user && user.role === 'proprietor') {
      navigate('/proprietor');
    } else {
      navigate('/login/proprietor');
    }
  };

  const handleUserPortal = () => {
    setShowPortalDropdown(false);
    if (user && user.role === 'customer') {
      navigate('/customer');
    } else {
      navigate('/login/customer');
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 20 } }
  };

  return (
    <div className="bg-mesh min-h-screen flex flex-col font-sans selection:bg-primary/20 overflow-x-hidden text-on-surface">
      {/* Navigation Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface/80 backdrop-blur-md border-b border-outline-variant select-none">
        <nav className="max-w-container-max mx-auto h-16 px-lg flex justify-between items-center">
          <div className="flex items-center gap-sm">
            <div className="bg-primary text-white p-1 rounded-lg">
              <Cable className="h-5 w-5" />
            </div>
            <span className="font-sans font-bold text-headline-md text-primary">Connect</span>
            <span className="font-label-caps text-[9px] font-bold text-on-surface-variant bg-surface-container px-2 py-0.5 rounded">
              BETA
            </span>
          </div>

          <div className="hidden md:flex items-center gap-lg">
            <a href="#features" className="text-on-surface-variant hover:text-primary transition-colors text-xs font-semibold uppercase tracking-wider">Features</a>
            <a href="#pricing" className="text-on-surface-variant hover:text-primary transition-colors text-xs font-semibold uppercase tracking-wider">Pricing</a>
            <a href="#solutions" className="text-on-surface-variant hover:text-primary transition-colors text-xs font-semibold uppercase tracking-wider">Solutions</a>
          </div>

          <div className="flex items-center gap-md">
            {/* Go to Portal Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setShowPortalDropdown(!showPortalDropdown)}
                className="bg-primary text-white px-md py-2 rounded-sm text-xs font-bold hover:bg-primary-container transition-all cursor-pointer flex items-center gap-xs select-none"
              >
                <span>Go to Portal</span>
                <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${showPortalDropdown ? 'rotate-180' : ''}`} />
              </button>

              {showPortalDropdown && (
                <div className="absolute right-0 mt-2 w-64 bg-surface-container-lowest border border-outline-variant rounded-lg precision-shadow overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                  <div className="p-sm flex flex-col gap-xs">
                    <button
                      onClick={handleProprietorPortal}
                      className="flex flex-col text-left w-full px-md py-2 rounded hover:bg-primary/5 text-xs text-on-surface-variant hover:text-primary transition-colors cursor-pointer"
                    >
                      <span className="font-bold">Continue as Network Proprietor</span>
                      <span className="text-[10px] text-on-surface-variant/60">Proprietor Dashboard & CRM</span>
                    </button>
                    <div className="h-px bg-outline-variant my-0.5" />
                    <button
                      onClick={handleUserPortal}
                      className="flex flex-col text-left w-full px-md py-2 rounded hover:bg-secondary/5 text-xs text-on-surface-variant hover:text-secondary transition-colors cursor-pointer"
                    >
                      <span className="font-bold">Continue as User</span>
                      <span className="text-[10px] text-on-surface-variant/60">Bills, Subscriptions & Support</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

          </div>
        </nav>
      </header>

      {/* Main content wrapper */}
      <main>
        
        {/* Hero Section */}
        <section className="relative overflow-hidden py-xl lg:py-40 max-w-container-max mx-auto px-lg">
          <div className="grid lg:grid-cols-2 gap-xl items-center">
            
            {/* Hero Left */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 100 }}
              className="z-10"
            >
              <span className="font-label-caps text-[10px] text-secondary mb-md block font-bold tracking-widest uppercase">
                NEW GENERATION INFRASTRUCTURE
              </span>
              <h1 className="font-sans text-[44px] md:text-display-lg font-extrabold text-primary mb-md leading-tight tracking-tight">
                Streamline Your <br />
                <span className="text-secondary">Cable Business</span>
              </h1>
              <p className="text-on-surface-variant text-body-lg max-w-md mb-lg leading-relaxed">
                The modern, technical dashboard ecosystem built specifically for cable TV and broadband networks. Automate invoicing, verify hardware nodes, and enhance subscriber services with high-fidelity control.
              </p>
              <div className="flex flex-col sm:flex-row gap-md">
                <button 
                  onClick={handleCTA}
                  className="bg-primary text-white px-xl py-3 rounded-sm text-body-sm font-bold hover:bg-primary-container shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-sm cursor-pointer"
                >
                  <span>Start Free Trial</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button 
                  onClick={handleCTA}
                  className="border border-outline text-primary px-xl py-3 rounded-sm text-body-sm font-bold hover:bg-surface-container transition-all cursor-pointer"
                >
                  Book a Demo
                </button>
              </div>
            </motion.div>

            {/* Hero Right */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 25, delay: 0.2 }}
              className="relative lg:ml-lg"
            >
              <div className="absolute -top-16 -right-16 w-80 h-80 bg-primary-fixed/20 blur-3xl rounded-full pointer-events-none" />
              <div className="glass-panel p-sm rounded-xl border border-outline-variant shadow-2xl relative z-10">
                <div className="h-72 sm:h-96 rounded-lg bg-primary/95 flex flex-col justify-between p-lg text-white overflow-hidden relative border border-white/10 select-none">
                  {/* Decorative mesh */}
                  <div className="absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-secondary-container/25 blur-3xl pointer-events-none" />
                  
                  {/* Header widget */}
                  <div className="flex justify-between items-center border-b border-white/10 pb-md">
                    <div className="flex items-center gap-sm">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#EA638C]" />
                      <span className="font-mono text-xs text-on-primary-container">NODE_A_TERMINAL</span>
                    </div>
                    <span className="text-[9px] bg-white/10 px-2 py-0.5 rounded uppercase tracking-wider font-semibold">Active</span>
                  </div>

                  {/* Body widget */}
                  <div className="my-auto space-y-md z-10">
                    <span className="text-[10px] text-on-primary-container tracking-wider uppercase font-bold">Collections Performance</span>
                    <div className="font-mono text-display-lg font-black tracking-tight text-white leading-none">
                      $42,894.00
                    </div>
                    <div className="flex gap-lg font-mono text-xs">
                      <div>
                        <p className="text-on-primary-container text-[9px] uppercase tracking-wider">Subscribers</p>
                        <p className="font-bold text-sm">12,842</p>
                      </div>
                      <div>
                        <p className="text-on-primary-container text-[9px] uppercase tracking-wider">Retention</p>
                        <p className="font-bold text-sm text-white">87.3%</p>
                      </div>
                      <div>
                        <p className="text-on-primary-container text-[9px] uppercase tracking-wider">Dues Overdue</p>
                        <p className="font-bold text-sm text-[#fe6794]">$3,120</p>
                      </div>
                    </div>
                  </div>

                  {/* Footer chart spark */}
                  <div className="h-16 w-full opacity-60 flex items-end">
                    <div className="w-full flex items-end gap-1 h-full">
                      {[30, 45, 35, 55, 60, 50, 75, 80, 70, 95, 100].map((val, idx) => (
                        <div 
                          key={idx} 
                          className="flex-1 bg-[#EA638C] rounded-t-sm"
                          style={{ height: `${val}%` }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Revenue Card */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 glass-panel p-md rounded-xl border border-outline-variant shadow-xl z-20 select-none hidden sm:block"
              >
                <div className="flex items-center gap-sm mb-xs">
                  <Receipt className="h-4 w-4 text-secondary" />
                  <span className="font-label-caps text-[9px] text-on-surface-variant font-bold uppercase tracking-wider">
                    REVENUE GROWTH
                  </span>
                </div>
                <div className="font-mono text-headline-md font-bold text-primary">$428,940.00</div>
                <div className="text-accent font-label-caps text-[9px] font-black uppercase mt-1">
                  +12.4% FROM LAST QUARTER
                </div>
              </motion.div>
            </motion.div>

          </div>
        </section>

        {/* Bento Features Section */}
        <section className="py-xl bg-surface-container-low" id="features">
          <div className="max-w-container-max mx-auto px-lg">
            <div className="text-center mb-xl">
              <h2 className="font-sans font-bold text-headline-xl text-primary mb-sm">
                Everything you need to scale
              </h2>
              <p className="text-on-surface-variant text-body-lg max-w-2xl mx-auto">
                Connect eliminates the friction of legacy terminal systems with a highly refined corporate dashboard architecture designed for heavy load operations.
              </p>
            </div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="grid grid-cols-12 gap-lg"
            >
              {/* Automated Billing Bento */}
              <motion.div 
                variants={itemVariants}
                className="col-span-12 md:col-span-7 bg-surface-container-lowest p-xl rounded-xl border border-outline-variant hover:border-primary/40 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="bg-primary/5 p-3 rounded-lg w-fit text-primary mb-lg">
                    <Receipt className="h-6 w-6" />
                  </div>
                  <h3 className="font-sans font-bold text-headline-md text-primary mb-sm">
                    Automated Invoicing Engine
                  </h3>
                  <p className="text-on-surface-variant text-body-sm mb-lg max-w-md">
                    Generate thousands of client invoices with one transaction query. Connect manages multi-tier taxation rules, package renewals, and customer balance updates automatically.
                  </p>
                </div>
                <div className="bg-surface p-md rounded-lg border border-outline-variant shadow-inner mt-4 select-none">
                  <div className="flex justify-between items-center text-xs border-b border-outline-variant pb-xs mb-xs text-on-surface-variant font-semibold">
                    <span>INVOICE_ID</span>
                    <span>CLIENT</span>
                    <span>AMOUNT</span>
                    <span>STATUS</span>
                  </div>
                  <div className="space-y-sm text-xs font-mono">
                    <div className="flex justify-between items-center text-[11px]">
                      <span>INV-2026-001</span>
                      <span className="font-sans">Julianne D.</span>
                      <span className="font-bold">$89.99</span>
                      <span className="bg-primary/10 text-primary px-1.5 py-0.5 rounded text-[10px] font-bold">PAID</span>
                    </div>
                    <div className="flex justify-between items-center text-[11px]">
                      <span>INV-2026-002</span>
                      <span className="font-sans">Marcus K.</span>
                      <span className="font-bold text-secondary">$124.50</span>
                      <span className="bg-secondary/10 text-secondary px-1.5 py-0.5 rounded text-[10px] font-bold">OVERDUE</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Real-time Collections Bento */}
              <motion.div 
                variants={itemVariants}
                className="col-span-12 md:col-span-5 bg-primary p-xl rounded-xl border border-primary relative overflow-hidden text-white flex flex-col justify-between"
              >
                <div className="relative z-10">
                  <div className="bg-primary-container p-3 rounded-lg w-fit text-on-primary-container mb-lg">
                    <TrendingUp className="h-6 w-6" />
                  </div>
                  <h3 className="font-sans font-bold text-headline-md mb-sm text-white">
                    Real-time Payments
                  </h3>
                  <p className="text-on-primary-container text-body-sm leading-relaxed">
                    Track income streams instantly across the network. Reconcile transactions immediately inside your proprietor accounts with secure, local mock verification logs.
                  </p>
                </div>
                <div className="absolute bottom-0 right-0 w-1/2 h-1/2 opacity-15 transform translate-y-1/4 translate-x-1/4 select-none">
                  <TrendingUp className="h-48 w-48" />
                </div>
              </motion.div>

              {/* Customer Management Bento */}
              <motion.div 
                variants={itemVariants}
                className="col-span-12 md:col-span-5 bg-surface-container-highest p-xl rounded-xl border border-outline-variant flex flex-col justify-between"
              >
                <div>
                  <div className="bg-secondary/10 p-3 rounded-lg w-fit text-secondary mb-lg">
                    <Users className="h-6 w-6" />
                  </div>
                  <h3 className="font-sans font-bold text-headline-md text-primary mb-sm">
                    Complete CRM Directory
                  </h3>
                  <p className="text-on-surface-variant text-body-sm">
                    Manage hardware settings (IP configurations, MAC addresses, connection terminals) and detailed client history profiles in a single unified ledger.
                  </p>
                </div>
              </motion.div>

              {/* Complaint Tracking Bento */}
              <motion.div 
                variants={itemVariants}
                className="col-span-12 md:col-span-7 bg-surface-container-lowest p-xl rounded-xl border border-outline-variant flex flex-col md:flex-row gap-lg items-center justify-between"
              >
                <div className="flex-1">
                  <div className="bg-tertiary/10 p-3 rounded-lg w-fit text-tertiary-container mb-lg">
                    <AlertTriangle className="h-6 w-6" />
                  </div>
                  <h3 className="font-sans font-bold text-headline-md text-primary mb-sm">
                    Support Dispatch Terminal
                  </h3>
                  <p className="text-on-surface-variant text-body-sm leading-relaxed">
                    Intelligent complaint dispatch routing. Flag, assign, and review tickets from high to low priority. Resolve technical outages with instant feedback mechanisms.
                  </p>
                </div>
                <div className="flex-1 w-full bg-surface p-md rounded-xl border border-outline-variant shadow-inner select-none space-y-sm">
                  <div className="flex gap-sm">
                    <div className="w-2.5 h-2.5 rounded-full bg-secondary" />
                    <div className="w-2.5 h-2.5 rounded-full bg-tertiary-container" />
                    <div className="w-2.5 h-2.5 rounded-full bg-primary" />
                  </div>
                  <div className="h-2 w-full bg-surface-container-highest rounded-full" />
                  <div className="h-2 w-3/4 bg-surface-container-highest rounded-full" />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Pricing Section */}
        <section className="py-xl max-w-container-max mx-auto px-lg" id="pricing">
          <div className="text-center mb-xl">
            <span className="font-label-caps text-[10px] text-secondary font-bold tracking-widest block mb-1">
              TRANSPARENT PRICING
            </span>
            <h2 className="font-sans font-bold text-headline-xl text-primary">
              Scales with your subscriber network
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-lg items-stretch">
            {/* Startup Plan */}
            <div className="bg-surface p-xl rounded-xl border border-outline-variant flex flex-col hover:shadow-md transition-all">
              <h4 className="font-label-caps text-[10px] text-on-surface-variant font-bold uppercase tracking-wider mb-md">
                STARTUP
              </h4>
              <div className="flex items-baseline gap-xs mb-lg select-none">
                <span className="font-sans text-headline-xl font-bold text-primary">$499</span>
                <span className="text-on-surface-variant text-xs font-semibold">/mo</span>
              </div>
              <ul className="space-y-md mb-xl flex-1 text-body-sm text-on-surface-variant font-medium">
                <li className="flex items-center gap-sm">
                  <Check className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>Up to 500 Subscribers</span>
                </li>
                <li className="flex items-center gap-sm">
                  <Check className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>Standard Invoicing Engine</span>
                </li>
                <li className="flex items-center gap-sm">
                  <Check className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>Email & Support Portal</span>
                </li>
              </ul>
              <button 
                onClick={handleCTA}
                className="w-full py-2.5 border border-primary text-primary font-semibold text-xs uppercase tracking-wider hover:bg-primary/5 transition-all rounded-sm cursor-pointer"
              >
                Choose Startup
              </button>
            </div>

            {/* Growth Plan (Popular) */}
            <div className="bg-primary p-xl rounded-xl border border-primary flex flex-col shadow-2xl relative text-white scale-105 z-10">
              <div className="flex justify-between items-start mb-md">
                <h4 className="font-label-caps text-[10px] text-on-primary-container font-bold uppercase tracking-wider">
                  GROWTH
                </h4>
                <span className="bg-secondary text-white text-[9px] px-2 py-0.5 rounded font-black tracking-wider uppercase select-none">
                  MOST POPULAR
                </span>
              </div>
              <div className="flex items-baseline gap-xs mb-lg select-none">
                <span className="font-sans text-headline-xl font-extrabold text-white">$1,299</span>
                <span className="text-on-primary-container text-xs font-semibold">/mo</span>
              </div>
              <ul className="space-y-md mb-xl flex-1 text-body-sm text-on-primary-container font-medium">
                <li className="flex items-center gap-sm">
                  <Check className="h-4 w-4 text-white flex-shrink-0" />
                  <span>Up to 5,000 Subscribers</span>
                </li>
                <li className="flex items-center gap-sm">
                  <Check className="h-4 w-4 text-white flex-shrink-0" />
                  <span>Advanced Recharts Analytics</span>
                </li>
                <li className="flex items-center gap-sm">
                  <Check className="h-4 w-4 text-white flex-shrink-0" />
                  <span>Real-time Invoicing Updates</span>
                </li>
                <li className="flex items-center gap-sm">
                  <Check className="h-4 w-4 text-white flex-shrink-0" />
                  <span>Priority 24/7 Support Desk</span>
                </li>
              </ul>
              <button 
                onClick={handleCTA}
                className="w-full py-2.5 bg-white text-primary font-semibold text-xs uppercase tracking-wider hover:bg-surface-container transition-all rounded-sm cursor-pointer"
              >
                Start Growth Trial
              </button>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-surface p-xl rounded-xl border border-outline-variant flex flex-col hover:shadow-md transition-all">
              <h4 className="font-label-caps text-[10px] text-on-surface-variant font-bold uppercase tracking-wider mb-md">
                ENTERPRISE
              </h4>
              <div className="flex items-baseline gap-xs mb-lg select-none">
                <span className="font-sans text-headline-xl font-bold text-primary">Custom</span>
              </div>
              <p className="text-on-surface-variant text-body-sm mb-lg">
                Built specifically for regional multi-state operators needing physical junction alignments and API integrations.
              </p>
              <ul className="space-y-md mb-xl flex-1 text-body-sm text-on-surface-variant font-medium">
                <li className="flex items-center gap-sm">
                  <Check className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>Unlimited Subscribers</span>
                </li>
                <li className="flex items-center gap-sm">
                  <Check className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>Custom Node Terminals API</span>
                </li>
                <li className="flex items-center gap-sm">
                  <Check className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>Dedicated Systems Engineer</span>
                </li>
              </ul>
              <button 
                onClick={handleCTA}
                className="w-full py-2.5 border border-outline text-on-surface font-semibold text-xs uppercase tracking-wider hover:bg-surface-container transition-all rounded-sm cursor-pointer"
              >
                Contact Sales
              </button>
            </div>
          </div>
        </section>

        {/* Call To Action Block */}
        <section className="py-xl max-w-container-max mx-auto px-lg">
          <div className="bg-secondary rounded-xl p-xl md:p-32 text-center text-white relative overflow-hidden">
            {/* Dec shadow */}
            <div className="absolute inset-0 opacity-15 select-none pointer-events-none bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]" />
            <div className="relative z-10 max-w-2xl mx-auto space-y-md">
              <h2 className="font-sans font-extrabold text-[36px] md:text-display-lg leading-tight text-white">
                Modernize your cable business today
              </h2>
              <p className="text-secondary-fixed text-body-lg opacity-90 max-w-md mx-auto leading-relaxed">
                Unlock higher collections, speed up billing updates, and offer beautiful subscriber dashboards with Connect.
              </p>
              <button 
                onClick={handleCTA}
                className="bg-primary text-white hover:bg-primary-container px-xl py-3 rounded-sm font-bold text-body-sm shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                Create Demo Account
              </button>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <footer className="bg-surface-container-lowest border-t border-outline-variant select-none">
        <div className="max-w-container-max mx-auto py-xl px-lg">
          <div className="flex flex-col md:flex-row justify-between items-start gap-xl mb-xl">
            <div>
              <div className="flex items-center gap-sm mb-md">
                <div className="bg-primary text-white p-1 rounded-lg">
                  <Cable className="h-4 w-4" />
                </div>
                <span className="font-sans font-bold text-headline-md text-primary">Connect</span>
              </div>
              <p className="text-on-surface-variant text-body-sm max-w-xs leading-relaxed">
                Advanced software suites tailored for ISP and Cable network operators. Built for reliability, high-density terminals, and premium billing control.
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-xl font-medium text-xs text-on-surface-variant uppercase tracking-wider">
              <div className="flex flex-col gap-sm">
                <span className="font-bold text-primary text-[10px] mb-xs">Product</span>
                <a href="#" className="hover:text-primary transition-colors">Invoicing</a>
                <a href="#" className="hover:text-primary transition-colors">Client CRM</a>
                <a href="#" className="hover:text-primary transition-colors">Node Analytics</a>
              </div>
              <div className="flex flex-col gap-sm">
                <span className="font-bold text-primary text-[10px] mb-xs">Company</span>
                <a href="#" className="hover:text-primary transition-colors">About Us</a>
                <a href="#" className="hover:text-primary transition-colors">Careers</a>
                <a href="#" className="hover:text-primary transition-colors">Contact</a>
              </div>
              <div className="flex flex-col gap-sm">
                <span className="font-bold text-primary text-[10px] mb-xs">Security</span>
                <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
                <a href="#" className="hover:text-primary transition-colors">Terms</a>
              </div>
            </div>
          </div>
          <div className="border-t border-outline-variant pt-lg flex flex-col sm:flex-row justify-between items-center text-body-sm text-on-surface-variant/60 font-mono">
            <span>© 2026 Connect Cable TV SaaS. All rights reserved.</span>
            <div className="flex gap-md mt-md sm:mt-0 font-sans font-semibold">
              <span className="flex items-center gap-xs">
                <ShieldCheck className="h-4 w-4 text-primary" />
                Secure Portal
              </span>
              <span className="flex items-center gap-xs">
                <Globe className="h-4 w-4 text-primary" />
                SLA 99.9%
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
