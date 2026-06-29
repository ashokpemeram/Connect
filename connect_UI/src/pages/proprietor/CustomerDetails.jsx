import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { 
  ArrowLeft, 
  Cpu, 
  MapPin, 
  Mail, 
  Phone, 
  Calendar, 
  Receipt,
  FileSpreadsheet,
  Activity,
  UserCheck
} from 'lucide-react';

const CustomerDetails = () => {
  const { id } = useParams();
  const { customers, plans, invoices, complaints } = useData();
  const navigate = useNavigate();

  // Find target customer
  const customer = customers.find((c) => c.id === id);

  if (!customer) {
    return (
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-xl text-center select-none animate-in fade-in duration-300">
        <h3 className="font-sans font-bold text-headline-md text-secondary">Customer Not Found</h3>
        <p className="text-body-sm text-on-surface-variant mt-sm mb-lg">
          The requested technical client ID <strong>{id}</strong> is not listed inside our terminal database logs.
        </p>
        <Button variant="primary" size="sm" onClick={() => navigate('/proprietor/customers')}>
          Return to Directory
        </Button>
      </div>
    );
  }

  // Get plan details
  const activePlan = plans.find((p) => p.id === customer.planId) || { name: 'Basic Tier', price: 0 };
  
  // Get customer specific invoices
  const customerInvoices = invoices.filter((i) => i.customerId === customer.id);
  
  // Get customer specific complaints
  const customerComplaints = complaints.filter((c) => c.customerId === customer.id);

  return (
    <div className="space-y-lg animate-in fade-in duration-300 text-left">
      
      {/* Header Banner */}
      <div className="flex items-center gap-md select-none">
        <button
          onClick={() => navigate('/proprietor/customers')}
          className="p-1.5 hover:bg-surface-container-high rounded border border-outline-variant bg-surface transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4.5 w-4.5 text-primary" />
        </button>
        <div>
          <span className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-wider">
            CUSTOMER ACCOUNT INSPECTOR
          </span>
          <h2 className="font-sans font-extrabold text-headline-xl text-primary leading-tight">
            {customer.name}
          </h2>
        </div>
      </div>

      {/* Main Grid Info */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        
        {/* CRM Personal / General Info Card */}
        <div className="lg:col-span-2 space-y-lg">
          
          {/* Detailed Specifications */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-sm space-y-md">
            <div className="flex items-center justify-between border-b border-outline-variant pb-md select-none">
              <h4 className="font-sans font-bold text-headline-md text-primary flex items-center gap-xs">
                <UserCheck className="h-5 w-5 text-accent" />
                Subscriber Details
              </h4>
              <Badge status={customer.status}>{customer.status}</Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-lg text-body-sm">
              <div className="flex items-start gap-md">
                <Mail className="h-4.5 w-4.5 text-on-surface-variant/70 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-label-caps text-[9px] text-on-surface-variant/50 font-bold uppercase tracking-wider">Email Address</p>
                  <p className="font-bold text-primary truncate select-all">{customer.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-md">
                <Phone className="h-4.5 w-4.5 text-on-surface-variant/70 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-label-caps text-[9px] text-on-surface-variant/50 font-bold uppercase tracking-wider">Phone number</p>
                  <p className="font-bold text-primary select-all">{customer.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-md">
                <MapPin className="h-4.5 w-4.5 text-on-surface-variant/70 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-label-caps text-[9px] text-on-surface-variant/50 font-bold uppercase tracking-wider">District Area</p>
                  <p className="font-bold text-primary">{customer.district}</p>
                </div>
              </div>
              <div className="flex items-start gap-md">
                <Calendar className="h-4.5 w-4.5 text-on-surface-variant/70 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-label-caps text-[9px] text-on-surface-variant/50 font-bold uppercase tracking-wider">Registration Joined Date</p>
                  <p className="font-bold text-primary font-mono text-[12px]">{customer.joinedDate}</p>
                </div>
              </div>
            </div>

            <div className="border-t border-outline-variant pt-md mt-sm flex gap-md">
              <MapPin className="h-4.5 w-4.5 text-on-surface-variant/70 mt-0.5 flex-shrink-0" />
              <div>
                <p className="font-label-caps text-[9px] text-on-surface-variant/50 font-bold uppercase tracking-wider">Physical Installation Address</p>
                <p className="text-on-surface font-medium leading-relaxed">{customer.address}</p>
              </div>
            </div>
          </div>

          {/* Technical properties Card (STITCH JETBRAINS MONO SPECIFICATIONS) */}
          <div className="bg-primary/95 text-white border border-primary rounded-xl p-lg shadow-md space-y-md relative overflow-hidden">
            {/* Dec shading blur */}
            <div className="absolute -right-16 -top-16 w-48 h-48 rounded-full bg-secondary-container/15 blur-2xl pointer-events-none" />
            
            <div className="flex items-center gap-sm border-b border-white/10 pb-md select-none relative z-10">
              <Cpu className="h-5 w-5 text-on-primary-container" />
              <h4 className="font-sans font-bold text-headline-md">Technical Hardware Node Settings</h4>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-md font-mono text-xs z-10 relative select-all">
              
              <div className="bg-white/5 border border-white/10 p-md rounded">
                <p className="font-label-caps text-[9px] text-on-primary-container font-black uppercase tracking-wider mb-sm">
                  Client MAC Address
                </p>
                <p className="font-bold text-white text-[13px] tracking-tight">{customer.macAddress}</p>
              </div>

              <div className="bg-white/5 border border-white/10 p-md rounded">
                <p className="font-label-caps text-[9px] text-on-primary-container font-black uppercase tracking-wider mb-sm">
                  Allocated IP Address
                </p>
                <p className="font-bold text-white text-[13px] tracking-tight">{customer.ipAddress}</p>
              </div>

              <div className="bg-white/5 border border-white/10 p-md rounded">
                <p className="font-label-caps text-[9px] text-on-primary-container font-black uppercase tracking-wider mb-sm">
                  Hardware Serial Number
                </p>
                <p className="font-bold text-white text-[13px] tracking-tight">{customer.serialNumber}</p>
              </div>

            </div>
          </div>

          {/* Recent Invoices list */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm">
            <div className="p-md bg-surface-container-low border-b border-outline-variant select-none">
              <h4 className="font-sans font-bold text-headline-md text-primary flex items-center gap-xs">
                <Receipt className="h-5 w-5 text-accent" />
                Invoice History
              </h4>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-surface-container border-b border-outline-variant text-[9px] font-bold text-on-surface-variant uppercase tracking-wider select-none">
                  <tr>
                    <th className="p-md">Invoice ID</th>
                    <th className="p-md">Subscribed Package</th>
                    <th className="p-md">Amount Due</th>
                    <th className="p-md">Due Date</th>
                    <th className="p-md">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-outline-variant text-xs font-semibold">
                  {customerInvoices.length > 0 ? (
                    customerInvoices.map((inv) => (
                      <tr key={inv.id} className="hover:bg-surface/50">
                        <td className="p-md font-mono text-[11px] text-primary">{inv.id}</td>
                        <td className="p-md text-on-surface-variant">{inv.planName}</td>
                        <td className="p-md font-mono text-primary font-bold">${inv.amount.toFixed(2)}</td>
                        <td className="p-md text-on-surface-variant font-mono text-[11px]">{inv.dueDate}</td>
                        <td className="p-md">
                          <Badge status={inv.status}>{inv.status}</Badge>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="p-md text-center text-on-surface-variant/40 font-mono text-xs select-none">
                        No technical invoices archived.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>

        {/* Side Panel: Active plan, complaints history, technical events */}
        <div className="space-y-lg">
          
          {/* Financial details panel */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-sm space-y-md select-none">
            <h4 className="font-sans font-bold text-headline-md text-primary uppercase text-[11px] tracking-wider border-b border-outline-variant pb-sm">
              Billing Ledger Account
            </h4>
            
            <div className="space-y-xs">
              <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Dues Balance</span>
              <div className="font-mono text-display-lg font-black text-secondary leading-none">
                ${customer.balance.toFixed(2)}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-sm border-t border-outline-variant pt-md font-medium text-xs">
              <div>
                <p className="text-on-surface-variant/60 uppercase text-[9px] tracking-wider mb-0.5">Last Paid Date</p>
                <p className="font-bold text-primary font-mono">{customer.lastPaymentDate}</p>
              </div>
              <div>
                <p className="text-on-surface-variant/60 uppercase text-[9px] tracking-wider mb-0.5">Package Price</p>
                <p className="font-bold text-primary font-mono">${activePlan.price.toFixed(2)}/mo</p>
              </div>
            </div>
          </div>

          {/* Complaints list */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-sm space-y-md">
            <h4 className="font-sans font-bold text-headline-md text-primary uppercase text-[11px] tracking-wider border-b border-outline-variant pb-sm select-none">
              Complaints & Support Tickets
            </h4>

            <div className="space-y-md max-h-56 overflow-y-auto custom-scrollbar pr-xs">
              {customerComplaints.length > 0 ? (
                customerComplaints.map((comp) => (
                  <div key={comp.id} className="p-md bg-surface border border-outline-variant rounded relative">
                    <div className="flex justify-between items-center mb-xs select-none">
                      <span className="font-mono text-[10px] font-bold text-primary">{comp.id}</span>
                      <Badge status={comp.status}>{comp.status}</Badge>
                    </div>
                    <p className="text-xs font-semibold text-primary">{comp.category}</p>
                    <p className="text-[11px] text-on-surface-variant/80 mt-1">{comp.description}</p>
                    <div className="flex justify-between items-center text-[10px] text-on-surface-variant/40 mt-sm select-none">
                      <span>{comp.dateRaised}</span>
                      <span className="font-semibold text-secondary">Priority: {comp.priority}</span>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-on-surface-variant/45 text-center py-md font-mono select-none">
                  No registered network complaints.
                </p>
              )}
            </div>
          </div>

          {/* Node Interaction Timeline */}
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-sm space-y-md">
            <h4 className="font-sans font-bold text-headline-md text-primary uppercase text-[11px] tracking-wider border-b border-outline-variant pb-sm select-none">
              System Dispatch Logs
            </h4>

            <div className="relative border-l border-outline-variant ml-2 pl-md space-y-lg text-xs">
              
              <div className="relative">
                <span className="absolute -left-[23px] top-0.5 bg-primary rounded-full p-0.5 flex items-center justify-center text-white">
                  <Activity className="h-3 w-3" />
                </span>
                <p className="font-bold text-primary">Terminal Sync Successful</p>
                <p className="text-on-surface-variant/70 text-[11px] mt-0.5">Junction box splitter verified node latency.</p>
                <span className="text-[9px] text-on-surface-variant/40 block mt-1 font-mono">2026-05-30 18:24</span>
              </div>

              <div className="relative">
                <span className="absolute -left-[23px] top-0.5 bg-primary rounded-full p-0.5 flex items-center justify-center text-white">
                  <FileSpreadsheet className="h-3 w-3" />
                </span>
                <p className="font-bold text-primary">Active Plan Setup</p>
                <p className="text-on-surface-variant/70 text-[11px] mt-0.5">Subscriber package configured to {activePlan.name}.</p>
                <span className="text-[9px] text-on-surface-variant/40 block mt-1 font-mono">2026-05-24 10:12</span>
              </div>

            </div>
          </div>

        </div>

      </div>

    </div>
  );
};

export default CustomerDetails;
