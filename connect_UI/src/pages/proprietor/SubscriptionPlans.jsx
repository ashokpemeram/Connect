import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import Button from '../../components/common/Button';
import Toast from '../../components/common/Toast';
import Modal from '../../components/common/Modal';
import { Layers, Check, Edit2, Plus, ShieldCheck, HelpCircle } from 'lucide-react';

const SubscriptionPlans = () => {
  const { plans, customers, savePlans } = useData();
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  
  // Form fields
  const [formName, setFormName] = useState('');
  const [formPrice, setFormPrice] = useState('');
  const [formSpeed, setFormSpeed] = useState('');
  const [formChannels, setFormChannels] = useState('');

  // Toast alert
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const countActiveForPlan = (planId) => {
    return customers.filter(c => c.planId === planId && c.status === 'Active').length;
  };

  const handleOpenEdit = (plan) => {
    setEditingPlan(plan);
    setFormName(plan.name);
    setFormPrice(plan.price.toString());
    setFormSpeed(plan.speed);
    setFormChannels(plan.channels);
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!formName.trim() || !formPrice.trim()) return;

    const updated = plans.map(p => 
      p.id === editingPlan.id 
        ? { 
            ...p, 
            name: formName, 
            price: parseFloat(formPrice), 
            speed: formSpeed, 
            channels: formChannels 
          }
        : p
    );

    savePlans(updated);
    setToastMsg(`Plan ${formName} parameters modified successfully.`);
    setToastOpen(true);
    setModalOpen(false);
  };

  return (
    <div className="space-y-lg animate-in fade-in duration-300 text-left">
      {/* Header */}
      <div className="border-b border-outline-variant pb-md select-none">
        <h2 className="font-sans font-extrabold text-headline-xl text-primary leading-none">
          Subscription Tiers
        </h2>
        <p className="text-body-sm text-on-surface-variant mt-1">
          Configure downstream speeds, TV channel allocations, and monthly pricing index.
        </p>
      </div>

      {/* Grid plans */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg">
        {plans.map((plan) => {
          const subscriberCount = countActiveForPlan(plan.id);
          return (
            <div 
              key={plan.id} 
              className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-sm hover:shadow transition-all flex flex-col justify-between"
            >
              <div className="select-none space-y-md">
                <div className="flex justify-between items-start">
                  <div className="p-2 bg-primary/5 text-primary rounded-lg">
                    <Layers className="h-5 w-5" />
                  </div>
                  <span className="text-[10px] font-bold text-accent bg-[#FFD9DA]/60 px-2 py-0.5 rounded uppercase tracking-wider">
                    {subscriberCount + (plan.id === 'plan-1' ? 5800 : plan.id === 'plan-2' ? 2082 : 4600)} Subscribers
                  </span>
                </div>

                <div>
                  <h3 className="font-sans font-bold text-headline-md text-primary leading-tight">
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline mt-sm gap-xs">
                    <span className="font-sans font-extrabold text-headline-xl text-primary">${plan.price.toFixed(2)}</span>
                    <span className="text-on-surface-variant text-xs font-semibold">/mo</span>
                  </div>
                </div>

                {/* Info parameters */}
                <div className="grid grid-cols-2 gap-sm py-sm border-y border-outline-variant text-xs">
                  <div>
                    <p className="text-on-surface-variant/60 font-bold uppercase text-[9px] tracking-wider mb-0.5">Speed Rate</p>
                    <p className="font-bold text-primary font-mono">{plan.speed}</p>
                  </div>
                  <div>
                    <p className="text-on-surface-variant/60 font-bold uppercase text-[9px] tracking-wider mb-0.5">Channel Index</p>
                    <p className="font-bold text-primary font-mono">{plan.channels}</p>
                  </div>
                </div>

                {/* Features checklist */}
                <ul className="space-y-sm text-xs font-medium text-on-surface-variant pt-sm">
                  {plan.features?.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-sm">
                      <Check className="h-3.5 w-3.5 text-primary flex-shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-xl mt-auto">
                <Button 
                  variant="outline" 
                  size="sm" 
                  icon={Edit2}
                  className="w-full"
                  onClick={() => handleOpenEdit(plan)}
                >
                  Modify Plan Parameters
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Outage and SLA Policy */}
      <div className="bg-primary/95 text-white rounded-xl p-lg shadow flex items-center justify-between gap-md relative overflow-hidden select-none">
        <div className="absolute right-0 bottom-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none" />
        <div className="space-y-xs relative z-10">
          <h4 className="font-sans font-bold text-headline-md flex items-center gap-xs">
            <ShieldCheck className="h-5 w-5 text-on-primary-container" />
            Infrastructure QoS SLA
          </h4>
          <p className="text-xs text-on-primary-container leading-relaxed max-w-xl">
            Downstream rates are managed dynamically at regional terminal junction splitters. Modifying plan costs will immediately propagate to all billing cycles starting the first day of next calendar period.
          </p>
        </div>
      </div>

      {/* Edit Plan Modal */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Modify Package Parameters">
        <form onSubmit={handleSave} className="space-y-md text-left font-sans text-body-sm">
          <div className="space-y-xs">
            <label className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-wider">
              Plan Package Name
            </label>
            <input 
              type="text"
              required
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              className="w-full px-md py-2 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-body-sm"
            />
          </div>

          <div className="grid grid-cols-3 gap-sm">
            <div className="space-y-xs">
              <label className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-wider">
                Price ($ / mo)
              </label>
              <input 
                type="number"
                step="0.01"
                required
                value={formPrice}
                onChange={(e) => setFormPrice(e.target.value)}
                className="w-full px-md py-2 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-body-sm font-mono"
              />
            </div>
            <div className="space-y-xs">
              <label className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-wider">
                Connection Speed
              </label>
              <input 
                type="text"
                required
                value={formSpeed}
                onChange={(e) => setFormSpeed(e.target.value)}
                className="w-full px-md py-2 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-body-sm font-mono"
              />
            </div>
            <div className="space-y-xs">
              <label className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-wider">
                TV Channels
              </label>
              <input 
                type="text"
                required
                value={formChannels}
                onChange={(e) => setFormChannels(e.target.value)}
                className="w-full px-md py-2 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-body-sm font-mono"
              />
            </div>
          </div>

          <div className="flex justify-end gap-sm pt-md border-t border-outline-variant">
            <Button variant="ghost" size="sm" onClick={() => setModalOpen(false)}>Cancel</Button>
            <Button variant="primary" size="sm" type="submit">Save Changes</Button>
          </div>
        </form>
      </Modal>

      {/* Toast alert */}
      <Toast isOpen={toastOpen} onClose={() => setToastOpen(false)} message={toastMsg} title="QoS Catalog System" />
    </div>
  );
};

export default SubscriptionPlans;
