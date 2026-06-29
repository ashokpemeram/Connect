import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Toast from '../../components/common/Toast';
import { AlertTriangle, AlertCircle, Wrench, FileSpreadsheet, PlusCircle } from 'lucide-react';

const CustomerSupport = () => {
  const { user } = useAuth();
  const { complaints, raiseComplaint } = useData();

  // Form states
  const [category, setCategory] = useState('Connectivity Outage');
  const [priority, setPriority] = useState('Medium');
  const [description, setDescription] = useState('');
  
  // Toast notifications
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const custId = user?.customerId || 'CC-48201';
  const myComplaints = complaints.filter(c => c.customerId === custId);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!description.trim()) {
      setToastMsg('Please enter a description for the support dispatch.');
      setToastOpen(true);
      return;
    }

    const payload = {
      customerId: custId,
      customerName: user?.name || 'Julianne Davenport',
      category,
      priority,
      description
    };

    const comp = raiseComplaint(payload);
    setToastMsg(`Support ticket ${comp.id} raised successfully.`);
    setToastOpen(true);
    setDescription('');
  };

  return (
    <div className="space-y-lg animate-in fade-in duration-300 text-left">
      
      {/* Header */}
      <div className="border-b border-outline-variant pb-md select-none">
        <h2 className="font-sans font-extrabold text-headline-xl text-primary leading-none">
          Support Ticketing Terminal
        </h2>
        <p className="text-body-sm text-on-surface-variant mt-1">
          Raise technical hardware issues, report outages, and check dispatch status.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        
        {/* Support ticket raiser */}
        <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-sm">
          <h4 className="font-sans font-bold text-headline-md text-primary mb-lg flex items-center gap-xs select-none">
            <PlusCircle className="h-5 w-5 text-accent" />
            Raise Technical Support Ticket
          </h4>

          <form onSubmit={handleSubmit} className="space-y-md text-body-sm font-medium">
            <div className="grid grid-cols-2 gap-md select-none">
              
              {/* Category selector */}
              <div className="space-y-xs">
                <label className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-wider">
                  Complaint Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-md py-2 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-body-sm cursor-pointer"
                >
                  <option value="Connectivity Outage">Connectivity Outage</option>
                  <option value="Billing Dispute">Billing Dispute</option>
                  <option value="Slow Speed">Slow Speed</option>
                  <option value="Channel Missing">Channel Missing</option>
                </select>
              </div>

              {/* Priority Select */}
              <div className="space-y-xs">
                <label className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-wider">
                  Priority Urgency
                </label>
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  className="w-full px-md py-2 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-body-sm cursor-pointer font-bold text-primary"
                >
                  <option value="High">High (Severed Lines)</option>
                  <option value="Medium">Medium (Speed Issues)</option>
                  <option value="Low">Low (Billing/Channels)</option>
                </select>
              </div>

            </div>

            {/* Description textarea */}
            <div className="space-y-xs">
              <label className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-wider">
                Technical details description
              </label>
              <textarea
                required
                rows={4}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Please describe the outage. E.g. Severed lines after storm or authorization error on screen..."
                className="w-full px-md py-2 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-body-sm"
              />
            </div>

            <div className="pt-md border-t border-outline-variant flex justify-end select-none">
              <Button variant="primary" size="sm" type="submit" icon={AlertTriangle}>
                Dispatch Ticket to Proprietor
              </Button>
            </div>

          </form>
        </div>

        {/* Support instructions */}
        <div className="space-y-lg select-none text-xs">
          <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-sm space-y-md">
            <h4 className="font-sans font-bold text-headline-md text-primary uppercase text-[11px] tracking-wider border-b border-outline-variant pb-sm">
              Outage Dispatch SLA
            </h4>
            <div className="flex gap-sm">
              <Wrench className="h-4.5 w-4.5 text-primary mt-0.5" />
              <div>
                <p className="font-bold text-primary">Junction Maintenance</p>
                <p className="text-on-surface-variant/70 mt-0.5 leading-relaxed">Technical dispatches are prioritized. Severed physical lines (High Priority) are dispatched immediately with 4-hour resolve rates.</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* Ticket Logs list */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm flex flex-col justify-between">
        <div className="p-md bg-surface-container-low border-b border-outline-variant select-none">
          <h4 className="font-sans font-bold text-headline-md text-primary flex items-center gap-xs">
            <AlertCircle className="h-5 w-5 text-accent" />
            Active Service Ticket Logs
          </h4>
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
                <p className="text-[11px] text-on-surface-variant/70 mt-1">"{comp.description}"</p>
                <div className="flex justify-between items-center text-[10px] text-on-surface-variant/40 mt-sm select-none">
                  <span>Raised Date: {comp.dateRaised}</span>
                  <div className="flex items-center gap-md font-semibold text-secondary">
                    <span>Dispatch: {comp.assignedTechnician}</span>
                    <span>Priority: {comp.priority}</span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <p className="text-xs text-on-surface-variant/40 text-center py-xl font-mono select-none">
              No technical support logs recorded.
            </p>
          )}
        </div>
      </div>

      {/* Toast Notification element */}
      <Toast 
        isOpen={toastOpen} 
        onClose={() => setToastOpen(false)} 
        message={toastMsg}
        title="Support Terminal"
      />
    </div>
  );
};

export default CustomerSupport;
