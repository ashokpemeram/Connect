import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Badge from '../../components/common/Badge';
import { Layers, Cpu, ShieldCheck, Check } from 'lucide-react';

const CustomerSubscription = () => {
  const { user } = useAuth();
  const { customers, plans } = useData();

  const custId = user?.customerId || 'CC-48201';
  const customer = customers.find(c => c.id === custId) || {
    planId: 'plan-1',
    status: 'Active',
    macAddress: '00:1A:2B:3C:4D:5E',
    ipAddress: '192.168.1.104',
    serialNumber: 'SN-88492019-X'
  };

  const activePlan = plans.find(p => p.id === customer.planId) || { name: 'Fiber Gold', price: 89.99, speed: '1 Gbps', data: 'Unlimited', channels: '250+' };

  return (
    <div className="space-y-lg animate-in fade-in duration-300 text-left">
      {/* Header */}
      <div className="border-b border-outline-variant pb-md select-none">
        <h2 className="font-sans font-extrabold text-headline-xl text-primary leading-none">
          My Subscription Plan
        </h2>
        <p className="text-body-sm text-on-surface-variant mt-1">
          Review active network package details, downstream rates, and hardware configurations.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        {/* Subscription details */}
        <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-sm space-y-md">
          <div className="flex justify-between items-center border-b border-outline-variant pb-md select-none">
            <h4 className="font-sans font-bold text-headline-md text-primary flex items-center gap-xs">
              <Layers className="h-5 w-5 text-accent" />
              Active Package Summary
            </h4>
            <Badge status={customer.status}>{customer.status}</Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-md font-sans text-xs">
            <div className="bg-surface p-md rounded border border-outline-variant select-none">
              <p className="font-label-caps text-[9px] text-on-surface-variant font-bold uppercase tracking-wider mb-sm">Package Name</p>
              <p className="font-bold text-primary text-sm leading-none">{activePlan.name}</p>
            </div>
            <div className="bg-surface p-md rounded border border-outline-variant select-none">
              <p className="font-label-caps text-[9px] text-on-surface-variant font-bold uppercase tracking-wider mb-sm">Pricing Tier</p>
              <p className="font-bold text-primary text-sm leading-none">${activePlan.price.toFixed(2)}/mo</p>
            </div>
            <div className="bg-surface p-md rounded border border-outline-variant select-none">
              <p className="font-label-caps text-[9px] text-on-surface-variant font-bold uppercase tracking-wider mb-sm">Downstream Speed</p>
              <p className="font-bold text-primary text-sm leading-none font-mono">{activePlan.speed}</p>
            </div>
          </div>

          {/* Plan features */}
          <div className="pt-sm space-y-sm select-none">
            <h5 className="font-sans font-bold text-xs uppercase tracking-wider text-primary border-b border-outline-variant pb-xs">
              Package Features & Channels
            </h5>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-sm text-xs font-semibold text-on-surface-variant">
              {activePlan.features?.map((feat, idx) => (
                <li key={idx} className="flex items-center gap-sm">
                  <Check className="h-4 w-4 text-primary flex-shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Technical properties Card (JetBrains Mono format) */}
        <div className="bg-primary/95 text-white rounded-xl p-lg shadow-md space-y-md relative overflow-hidden select-all">
          <div className="absolute right-0 bottom-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
          <div className="flex items-center gap-sm border-b border-white/10 pb-md select-none">
            <Cpu className="h-5 w-5 text-on-primary-container" />
            <h4 className="font-sans font-bold text-headline-md">My Hardware Settings</h4>
          </div>

          <div className="space-y-md font-mono text-[11px] leading-tight">
            <div className="bg-white/5 border border-white/10 p-md rounded">
              <p className="font-label-caps text-[9px] text-on-primary-container font-black uppercase tracking-wider mb-sm select-none">MAC Address</p>
              <p className="font-bold tracking-wider">{customer.macAddress}</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-md rounded">
              <p className="font-label-caps text-[9px] text-on-primary-container font-black uppercase tracking-wider mb-sm select-none">Allocated IP</p>
              <p className="font-bold tracking-wider">{customer.ipAddress}</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-md rounded">
              <p className="font-label-caps text-[9px] text-on-primary-container font-black uppercase tracking-wider mb-sm select-none">Serial Number</p>
              <p className="font-bold tracking-wider">{customer.serialNumber}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerSubscription;
