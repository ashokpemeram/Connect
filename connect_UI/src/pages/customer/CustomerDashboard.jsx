import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { Layers, Receipt, AlertTriangle, ArrowRight, HelpCircle, Activity, DollarSign } from 'lucide-react';

const CustomerDashboard = () => {
  const { user } = useAuth();
  const { customers, plans, invoices, complaints } = useData();
  const navigate = useNavigate();

  // Find customer profile linked to the logged-in customer (default to Julianne cc-48201 if mock)
  const custId = user?.customerId || 'CC-48201';
  const customer = customers.find(c => c.id === custId) || {
    name: user?.name || 'Julianne Davenport',
    id: custId,
    status: 'Active',
    balance: 0.00,
    planId: 'plan-1'
  };

  const activePlan = plans.find(p => p.id === customer.planId) || { name: 'Fiber Basic', price: 45.00, speed: '100 Mbps' };

  // Filter dynamic lists for this customer
  const myInvoices = invoices.filter(i => i.customerId === customer.id);
  const myComplaints = complaints.filter(c => c.customerId === customer.id);
  const unpaidInvoices = myInvoices.filter(i => i.status !== 'Paid');
  const activeTickets = myComplaints.filter(c => c.status !== 'Resolved');

  return (
    <div className="space-y-lg animate-in fade-in duration-300 text-left">
      
      {/* Header Banner */}
      <div className="border-b border-outline-variant pb-md select-none">
        <span className="font-label-caps text-[9px] text-secondary font-bold block uppercase tracking-wider mb-0.5">
          SUBSCRIBER PORTAL
        </span>
        <h2 className="font-sans font-extrabold text-headline-xl text-primary leading-none">
          Welcome back, {customer.name}
        </h2>
        <p className="text-body-sm text-on-surface-variant mt-1">
          Review your subscription health, invoices ledger, and track active dispatch dispatches.
        </p>
      </div>

      {/* Bento Summary Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        
        <Card 
          title="Active Subscription"
          value={activePlan.name.split(' ')[0]}
          icon={Layers}
          trend={activePlan.speed}
          subtitle={`$${activePlan.price.toFixed(2)}/mo`}
        />

        <Card 
          title="What I Owe"
          value={`$${customer.balance.toFixed(2)}`}
          icon={Receipt}
          trend={unpaidInvoices.length > 0 ? `${unpaidInvoices.length} unpaid bill` : 'Account balanced'}
          trendType={unpaidInvoices.length > 0 ? 'negative' : 'positive'}
          subtitle="current balance"
          outlineHoverClass={customer.balance > 0 ? 'hover:border-secondary/40' : 'hover:border-primary/40'}
        />

        <Card 
          title="Active Support Tickets"
          value={activeTickets.length}
          icon={AlertTriangle}
          trend={activeTickets.length > 0 ? 'Outage reported' : 'Nodes stable'}
          trendType={activeTickets.length > 0 ? 'neutral' : 'positive'}
          subtitle="pending tickets"
        />

      </div>

      {/* Quick Action blocks */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        
        {/* Support & Billing shortcuts */}
        <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-sm flex flex-col justify-between select-none">
          <div className="space-y-xs">
            <h4 className="font-sans font-bold text-headline-md text-primary flex items-center gap-xs">
              <Activity className="h-5 w-5 text-accent" />
              Service Status Dashboard
            </h4>
            <p className="text-xs text-on-surface-variant leading-relaxed">
              Your neighborhood fiber junction terminal node is operating **STABLE** at normal packet speeds. Latency tests indicate 8ms response rates. If you are experiencing downstream channel errors, please raise a technical ticket.
            </p>
          </div>

          <div className="flex gap-sm mt-lg flex-wrap">
            {customer.balance > 0 && (
              <Button 
                variant="primary" 
                size="sm" 
                icon={Receipt}
                onClick={() => navigate('/customer/billing')}
              >
                Pay Outstanding Bill
              </Button>
            )}
            <Button 
              variant="outline" 
              size="sm" 
              icon={AlertTriangle}
              onClick={() => navigate('/customer/support')}
            >
              File Connectivity Complaint
            </Button>
          </div>
        </div>

        {/* Info contact helper */}
        <div className="bg-primary/95 text-white border border-primary rounded-xl p-lg shadow-md flex flex-col justify-between select-none">
          <div className="space-y-sm z-10 relative">
            <div className="flex justify-between items-center border-b border-white/10 pb-sm">
              <span className="font-sans font-bold text-xs uppercase tracking-wider text-on-primary-container">Support Hotline</span>
              <HelpCircle className="h-4 w-4 text-on-primary-container" />
            </div>
            <p className="text-xs leading-relaxed text-on-primary-container">
              Need hardware replacement or cable junction splices? Standard corporate dispatches are resolved within 24 hours.
            </p>
          </div>
          <div className="mt-lg z-10 relative">
            <p className="font-label-caps text-[9px] text-on-primary-container font-black tracking-wider uppercase">Hotline Number</p>
            <p className="font-mono text-headline-md font-bold">+1 (800) 555-CONX</p>
          </div>
        </div>

      </div>

      {/* Ticket Logs and Invoice Statements */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        
        {/* Unpaid bills list */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="p-md bg-surface-container-low border-b border-outline-variant flex justify-between items-center select-none">
            <h4 className="font-sans font-bold text-headline-md text-primary flex items-center gap-xs">
              <Receipt className="h-5 w-5 text-accent" />
              Outstanding Statements
            </h4>
            <button 
              onClick={() => navigate('/customer/billing')}
              className="text-xs font-bold text-primary hover:underline cursor-pointer flex items-center gap-xs"
            >
              <span>Ledger Page</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="divide-y divide-outline-variant p-sm bg-surface-container-lowest space-y-xs min-h-[160px]">
            {myInvoices.length > 0 ? (
              myInvoices.map((inv) => (
                <div key={inv.id} className="p-md flex justify-between items-center hover:bg-surface/30 rounded transition-colors">
                  <div>
                    <span className="font-mono text-[11px] font-bold text-primary select-all">{inv.id}</span>
                    <p className="text-xs text-on-surface-variant font-semibold mt-0.5">{inv.planName}</p>
                    <p className="text-[10px] text-on-surface-variant/40 mt-0.5">Due: {inv.dueDate}</p>
                  </div>
                  <div className="text-right flex items-center gap-md">
                    <span className="font-mono font-bold text-primary text-xs">${inv.amount.toFixed(2)}</span>
                    <Badge status={inv.status}>{inv.status}</Badge>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-on-surface-variant/40 text-center py-xl font-mono select-none">
                No billing statements archived.
              </p>
            )}
          </div>
        </div>

        {/* Complaints list */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
          <div className="p-md bg-surface-container-low border-b border-outline-variant flex justify-between items-center select-none">
            <h4 className="font-sans font-bold text-headline-md text-primary flex items-center gap-xs">
              <AlertTriangle className="h-5 w-5 text-accent" />
              My Service Tickets
            </h4>
            <button 
              onClick={() => navigate('/customer/support')}
              className="text-xs font-bold text-primary hover:underline cursor-pointer flex items-center gap-xs"
            >
              <span>Raise Ticket</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="divide-y divide-outline-variant p-sm bg-surface-container-lowest space-y-xs min-h-[160px]">
            {myComplaints.length > 0 ? (
              myComplaints.map((comp) => (
                <div key={comp.id} className="p-md hover:bg-surface/30 rounded transition-colors">
                  <div className="flex justify-between items-center select-none mb-xs">
                    <span className="font-mono text-[10px] font-bold text-primary select-all">{comp.id}</span>
                    <Badge status={comp.status}>{comp.status}</Badge>
                  </div>
                  <p className="text-xs font-bold text-primary leading-tight">{comp.category}</p>
                  <p className="text-[11px] text-on-surface-variant/70 mt-1 line-clamp-1">"{comp.description}"</p>
                  <div className="flex justify-between items-center text-[10px] text-on-surface-variant/40 mt-sm select-none">
                    <span>Raised: {comp.dateRaised}</span>
                    <span className="font-bold text-secondary">Priority: {comp.priority}</span>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-xs text-on-surface-variant/40 text-center py-xl font-mono select-none">
                No active complaints reported.
              </p>
            )}
          </div>
        </div>

      </div>

    </div>
  );
};

export default CustomerDashboard;
