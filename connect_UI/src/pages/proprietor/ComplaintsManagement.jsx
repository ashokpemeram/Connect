import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import Badge from '../../components/common/Badge';
import Toast from '../../components/common/Toast';
import { Search, AlertTriangle, ArrowRight, CheckSquare, Wrench, ShieldAlert } from 'lucide-react';

const ComplaintsManagement = () => {
  const { complaints, updateComplaintStatus } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');

  // Toast alerts
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const handleStatusChange = (id, newStatus) => {
    updateComplaintStatus(id, newStatus);
    setToastMsg(`Ticket ${id} transition status set to: ${newStatus}`);
    setToastOpen(true);
  };

  const filteredComplaints = complaints.filter(comp => {
    const matchesSearch = 
      comp.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comp.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comp.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      comp.description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'All' || comp.status === statusFilter;
    const matchesPriority = priorityFilter === 'All' || comp.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <div className="space-y-lg animate-in fade-in duration-300 text-left">
      
      {/* Header Banner */}
      <div className="border-b border-outline-variant pb-md select-none">
        <h2 className="font-sans font-extrabold text-headline-xl text-primary leading-none">
          Support Ticketing Terminal
        </h2>
        <p className="text-body-sm text-on-surface-variant mt-1">
          Monitor junction box outages, channel errors, and assign technical dispatches.
        </p>
      </div>

      {/* Filter Options */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-md bg-surface-container-low p-md border border-outline-variant rounded-xl shadow-inner">
        
        {/* Search */}
        <div className="relative w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60 h-4.5 w-4.5 pointer-events-none" />
          <input 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-surface-container-lowest border border-outline-variant rounded pl-10 pr-4 py-1.5 text-xs outline-none focus:ring-2 focus:ring-primary/15 placeholder:text-on-surface-variant/40"
            placeholder="Search tickets by ID, client, category..."
          />
        </div>

        {/* Status selection */}
        <div className="flex gap-sm items-center w-full justify-between select-none">
          <span className="font-label-caps text-[9px] font-extrabold text-on-surface-variant uppercase tracking-wider">Status:</span>
          <div className="flex gap-xs">
            {['All', 'Pending', 'In Progress', 'Resolved'].map(st => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-sm py-1 text-[10px] font-bold uppercase tracking-wider rounded transition-all cursor-pointer ${
                  statusFilter === st 
                    ? 'bg-primary text-white shadow-sm' 
                    : 'bg-surface hover:bg-surface-container-high text-on-surface-variant border border-outline-variant'
                }`}
              >
                {st === 'In Progress' ? 'Active' : st}
              </button>
            ))}
          </div>
        </div>

        {/* Priority select */}
        <div className="flex gap-sm items-center w-full justify-between select-none">
          <span className="font-label-caps text-[9px] font-extrabold text-on-surface-variant uppercase tracking-wider">Priority:</span>
          <div className="flex gap-xs">
            {['All', 'High', 'Medium', 'Low'].map(pr => (
              <button
                key={pr}
                onClick={() => setPriorityFilter(pr)}
                className={`px-sm py-1 text-[10px] font-bold uppercase tracking-wider rounded transition-all cursor-pointer ${
                  priorityFilter === pr 
                    ? 'bg-secondary text-white shadow-sm' 
                    : 'bg-surface hover:bg-surface-container-high text-on-surface-variant border border-outline-variant'
                }`}
              >
                {pr}
              </button>
            ))}
          </div>
        </div>

      </div>

      {/* Grid of Ticketing Boxes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
        {filteredComplaints.length > 0 ? (
          filteredComplaints.map((comp) => (
            <div 
              key={comp.id} 
              className={`bg-surface-container-lowest border rounded-xl p-lg shadow-sm flex flex-col justify-between transition-all ${
                comp.status === 'Pending' ? 'border-l-4 border-l-secondary border-outline-variant' : comp.status === 'In Progress' ? 'border-l-4 border-l-tertiary border-outline-variant' : 'border-outline-variant'
              }`}
            >
              <div>
                {/* Top header */}
                <div className="flex justify-between items-start mb-md select-none">
                  <div className="space-y-xs">
                    <span className="font-mono text-[11px] font-bold text-primary block uppercase select-all">
                      Ticket ID: {comp.id}
                    </span>
                    <span className="font-sans font-extrabold text-body-sm text-primary">
                      {comp.customerName}
                    </span>
                  </div>
                  <Badge status={comp.status}>{comp.status}</Badge>
                </div>

                {/* Priority / Category badge */}
                <div className="flex flex-wrap gap-xs mb-md select-none">
                  <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-surface border border-outline-variant text-on-surface">
                    {comp.category}
                  </span>
                  <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-sm ${
                    comp.priority === 'High' ? 'bg-secondary/10 text-secondary' : comp.priority === 'Medium' ? 'bg-tertiary/10 text-tertiary-container' : 'bg-surface-container-highest text-on-surface-variant'
                  }`}>
                    Priority: {comp.priority}
                  </span>
                </div>

                {/* Description */}
                <p className="text-xs font-medium text-on-surface-variant leading-relaxed mb-lg italic bg-surface p-md rounded border border-outline-variant shadow-inner">
                  "{comp.description}"
                </p>
              </div>

              {/* Operations Footer */}
              <div className="border-t border-outline-variant pt-md mt-md flex flex-wrap gap-md items-center justify-between text-xs font-semibold select-none">
                <div className="flex items-center gap-xs text-[11px] text-on-surface-variant/70">
                  <Wrench className="h-4 w-4 text-primary" />
                  <span>Dispatch: <strong>{comp.assignedTechnician}</strong></span>
                </div>

                {/* Status Transition Select Dropdown */}
                <div className="flex items-center gap-sm">
                  <span className="text-[10px] text-on-surface-variant/50 uppercase tracking-wider">Shift Status:</span>
                  <select
                    value={comp.status}
                    onChange={(e) => handleStatusChange(comp.id, e.target.value)}
                    className="p-1 bg-surface border border-outline-variant rounded font-sans text-xs focus:ring-1 focus:ring-primary focus:border-primary outline-none cursor-pointer font-bold text-primary"
                  >
                    <option value="Pending">Pending</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Resolved">Resolved</option>
                  </select>
                </div>
              </div>

            </div>
          ))
        ) : (
          <div className="col-span-2 bg-surface-container-lowest border border-outline-variant rounded-xl p-xl text-center select-none font-mono text-xs text-on-surface-variant/40">
            No registered technical support tickets match your filter criteria.
          </div>
        )}
      </div>

      {/* Toast Notification element */}
      <Toast 
        isOpen={toastOpen} 
        onClose={() => setToastOpen(false)} 
        message={toastMsg}
        title="QoS Dispatch System"
      />
    </div>
  );
};

export default ComplaintsManagement;
