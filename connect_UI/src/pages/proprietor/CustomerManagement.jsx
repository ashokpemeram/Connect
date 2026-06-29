import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Toast from '../../components/common/Toast';
import { 
  Plus, 
  Search, 
  Filter, 
  Download, 
  MoreVertical, 
  ChevronLeft, 
  ChevronRight,
  Trash2,
  Edit2,
  Eye,
  Radio,
  X
} from 'lucide-react';

const CustomerManagement = () => {
  const { customers, plans, addCustomer, updateCustomer, deleteCustomer } = useData();
  const navigate = useNavigate();

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All Statuses');
  const [areaFilter, setAreaFilter] = useState('All Districts');
  const [planFilter, setPlanFilter] = useState('All Plans');

  // Modal forms state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [formName, setFormName] = useState('');
  const [formEmail, setFormEmail] = useState('');
  const [formPhone, setFormPhone] = useState('');
  const [formStatus, setFormStatus] = useState('Active');
  const [formDistrict, setFormDistrict] = useState('Downtown Core');
  const [formPlan, setFormPlan] = useState('plan-1');
  const [formBalance, setFormBalance] = useState('0.00');

  // Action Dropdown row states
  const [activeRowMenu, setActiveRowMenu] = useState(null);

  // Toast notification state
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState('success');

  // Pagination states
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const triggerToast = (msg, type = 'success') => {
    setToastMsg(msg);
    setToastType(type);
    setToastOpen(true);
  };

  // Handle open add modal
  const handleOpenAdd = () => {
    setEditingCustomer(null);
    setFormName('');
    setFormEmail('');
    setFormPhone('');
    setFormStatus('Active');
    setFormDistrict('Downtown Core');
    setFormPlan('plan-1');
    setFormBalance('0.00');
    setModalOpen(true);
  };

  // Handle open edit modal
  const handleOpenEdit = (cust) => {
    setEditingCustomer(cust);
    setFormName(cust.name);
    setFormEmail(cust.email);
    setFormPhone(cust.phone);
    setFormStatus(cust.status);
    setFormDistrict(cust.district);
    setFormPlan(cust.planId);
    setFormBalance(cust.balance.toString());
    setActiveRowMenu(null);
    setModalOpen(true);
  };

  // Handle save (Add or Update)
  const handleSave = (e) => {
    e.preventDefault();

    if (!formName.trim() || !formEmail.trim()) {
      triggerToast('Please complete all mandatory parameters.', 'warning');
      return;
    }

    const payload = {
      name: formName,
      email: formEmail,
      phone: formPhone,
      status: formStatus,
      district: formDistrict,
      planId: formPlan,
      balance: parseFloat(formBalance || 0)
    };

    if (editingCustomer) {
      updateCustomer(editingCustomer.id, payload);
      triggerToast(`Successfully modified client settings for ${formName}.`);
    } else {
      const created = addCustomer(payload);
      triggerToast(`Registered new subscriber ${formName} with Account ID ${created.id}.`);
    }
    setModalOpen(false);
  };

  // Handle delete
  const handleDelete = (cust) => {
    if (window.confirm(`Are you absolutely sure you want to deactivate subscriber ${cust.name}?`)) {
      deleteCustomer(cust.id);
      setActiveRowMenu(null);
      triggerToast(`Subscriber ${cust.name} de-registered from directory.`, 'error');
    }
  };

  // Run Search and Filters
  const filteredCustomers = customers.filter((cust) => {
    const matchesSearch = 
      cust.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cust.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cust.email.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'All Statuses' || cust.status === statusFilter;
    const matchesArea = areaFilter === 'All Districts' || cust.district === areaFilter;
    
    // Get plan details matching key
    const targetPlan = plans.find(p => p.id === cust.planId);
    const planName = targetPlan ? targetPlan.name : '';
    const matchesPlan = planFilter === 'All Plans' || planName.includes(planFilter.replace('All ', '').split(' ')[0]);

    return matchesSearch && matchesStatus && matchesArea && matchesPlan;
  });

  // Calculate Pagination slice
  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage) || 1;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filteredCustomers.slice(indexOfFirstItem, indexOfLastItem);

  return (
    <div className="space-y-lg animate-in fade-in duration-300">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-md border-b border-outline-variant pb-md select-none">
        <div>
          <h2 className="font-sans font-extrabold text-headline-xl text-primary leading-none">
            Customer Directory
          </h2>
          <p className="text-body-sm text-on-surface-variant mt-1">
            Manage subscriber details, technical terminal MACs, and package dues.
          </p>
        </div>
        
        {/* Top Tools */}
        <div className="flex flex-wrap gap-sm">
          <Button 
            variant="outline" 
            size="sm" 
            icon={Filter}
            onClick={() => {
              setSearchTerm('');
              setStatusFilter('All Statuses');
              setAreaFilter('All Districts');
              setPlanFilter('All Plans');
            }}
          >
            Clear Filters
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            icon={Download}
            onClick={() => triggerToast('CSV database exported successfully.', 'info')}
          >
            Export CSV
          </Button>
          <Button 
            variant="primary" 
            size="sm" 
            icon={Plus} 
            onClick={handleOpenAdd}
          >
            Add Customer
          </Button>
        </div>
      </div>

      {/* Bento Filter dropdown bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-md">
        
        <div className="bg-surface-container-lowest p-md border border-outline-variant rounded flex flex-col justify-between shadow-sm">
          <span className="font-label-caps text-[9px] font-bold text-on-surface-variant mb-1 uppercase tracking-wider select-none">
            Filter by Status
          </span>
          <select 
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setCurrentPage(1); }}
            className="bg-transparent border-none p-0 font-sans font-bold text-body-sm text-primary focus:ring-0 cursor-pointer outline-none w-full"
          >
            <option>All Statuses</option>
            <option>Active</option>
            <option>Inactive</option>
            <option>Suspended</option>
          </select>
        </div>

        <div className="bg-surface-container-lowest p-md border border-outline-variant rounded flex flex-col justify-between shadow-sm">
          <span className="font-label-caps text-[9px] font-bold text-on-surface-variant mb-1 uppercase tracking-wider select-none">
            Service District
          </span>
          <select 
            value={areaFilter}
            onChange={(e) => { setAreaFilter(e.target.value); setCurrentPage(1); }}
            className="bg-transparent border-none p-0 font-sans font-bold text-body-sm text-primary focus:ring-0 cursor-pointer outline-none w-full"
          >
            <option>All Districts</option>
            <option>Downtown Core</option>
            <option>Suburban West</option>
            <option>Industrial Park</option>
          </select>
        </div>

        <div className="bg-surface-container-lowest p-md border border-outline-variant rounded flex flex-col justify-between shadow-sm">
          <span className="font-label-caps text-[9px] font-bold text-on-surface-variant mb-1 uppercase tracking-wider select-none">
            Package Plan
          </span>
          <select 
            value={planFilter}
            onChange={(e) => { setPlanFilter(e.target.value); setCurrentPage(1); }}
            className="bg-transparent border-none p-0 font-sans font-bold text-body-sm text-primary focus:ring-0 cursor-pointer outline-none w-full"
          >
            <option>All Plans</option>
            <option>Fiber 1Gbps</option>
            <option>Premium Bundle</option>
            <option>Basic Starter</option>
          </select>
        </div>

        <div className="bg-primary-container p-md border border-primary text-on-primary-container rounded flex flex-col justify-between shadow select-none">
          <span className="font-label-caps text-[9px] font-bold text-white/80 mb-0.5 uppercase tracking-wider">
            Directory Total
          </span>
          <div className="flex items-baseline justify-between">
            <span className="font-sans font-black text-headline-md leading-none text-white">
              {filteredCustomers.length}
            </span>
            <span className="text-[9px] font-bold text-accent">Active Query</span>
          </div>
        </div>

      </div>

      {/* Outage Warnings (Stitch Specifications Alert) */}
      <div className="bg-surface-container border border-outline-variant rounded-xl p-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-md shadow-sm">
        <div className="space-y-xs max-w-xl">
          <div className="flex items-center gap-xs text-secondary font-bold text-body-sm">
            <Radio className="h-4.5 w-4.5 animate-pulse" />
            <span>Service Outage Alert</span>
          </div>
          <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed">
            32 customers in 'Suburban West' district are currently experiencing network degradation due to junction split box de-synchronization. You may inspect details to dispatch bulk SMS alerts.
          </p>
        </div>
        <button 
          onClick={() => triggerToast('Notification queue initialized for Suburban West.', 'info')}
          className="px-md py-1.5 bg-secondary text-white font-bold rounded-sm text-[10px] uppercase tracking-wider hover:brightness-95 transition-all flex-shrink-0 cursor-pointer select-none"
        >
          View Affected List
        </button>
      </div>

      {/* Main Directory Table */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl shadow-sm overflow-hidden flex flex-col justify-between">
        
        {/* Real-time search bar */}
        <div className="p-md border-b border-outline-variant bg-surface-container-low flex items-center relative">
          <Search className="absolute left-6 text-on-surface-variant/50 h-4.5 w-4.5 pointer-events-none" />
          <input 
            type="text"
            value={searchTerm}
            onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
            className="w-full pl-10 pr-4 py-2 bg-surface-container-lowest border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-body-sm placeholder:text-on-surface-variant/40"
            placeholder="Search directory by name, ID string, or contact email..."
          />
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container border-b border-outline-variant text-[10px] text-on-surface-variant font-bold select-none uppercase tracking-wider">
              <tr>
                <th className="px-lg py-md">Customer Name</th>
                <th className="px-lg py-md">Active Plan</th>
                <th className="px-lg py-md">Terminal Status</th>
                <th className="px-lg py-md">District</th>
                <th className="px-lg py-md">Last Payment</th>
                <th className="px-lg py-md text-right">Dues Balance</th>
                <th className="px-lg py-md"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant text-body-sm font-medium">
              {currentItems.length > 0 ? (
                currentItems.map((cust) => {
                  const custPlan = plans.find(p => p.id === cust.planId) || { name: 'Unknown Plan' };
                  return (
                    <tr key={cust.id} className="hover:bg-surface transition-colors group">
                      <td className="px-lg py-md flex items-center gap-md">
                        <div className="h-9 w-9 rounded-sm bg-primary-container/10 border border-primary/20 flex items-center justify-center text-primary font-black text-xs select-none">
                          {cust.name.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div>
                          <p 
                            onClick={() => navigate(`/proprietor/customers/${cust.id}`)}
                            className="font-bold text-primary hover:underline cursor-pointer leading-tight"
                          >
                            {cust.name}
                          </p>
                          <p className="font-mono text-[11px] text-on-surface-variant/60 uppercase mt-0.5 select-all">
                            ID: {cust.id}
                          </p>
                        </div>
                      </td>
                      <td className="px-lg py-md select-none">
                        <Badge status="inactive">{custPlan.name.split(' ')[0]}</Badge>
                      </td>
                      <td className="px-lg py-md select-none">
                        <div className="flex items-center gap-xs">
                          <span className={`h-2 w-2 rounded-full ${
                            cust.status === 'Active' ? 'bg-primary' : cust.status === 'Suspended' ? 'bg-secondary' : 'bg-outline'
                          }`} />
                          <span className="text-on-surface text-[12px]">{cust.status}</span>
                        </div>
                      </td>
                      <td className="px-lg py-md text-on-surface-variant text-[12px] select-none">
                        {cust.district}
                      </td>
                      <td className="px-lg py-md font-mono text-[11px] text-on-surface-variant/80 select-none">
                        {cust.lastPaymentDate}
                      </td>
                      <td className="px-lg py-md text-right font-mono font-bold select-none">
                        <span className={cust.balance > 0 ? 'text-secondary' : 'text-primary'}>
                          ${cust.balance.toFixed(2)}
                        </span>
                      </td>
                      <td className="px-lg py-md text-right relative">
                        <button 
                          onClick={() => setActiveRowMenu(activeRowMenu === cust.id ? null : cust.id)}
                          className="p-1 hover:text-primary hover:bg-surface-container-high rounded text-on-surface-variant cursor-pointer transition-colors"
                        >
                          <MoreVertical className="h-4.5 w-4.5" />
                        </button>

                        {/* Dropdown Menu actions */}
                        {activeRowMenu === cust.id && (
                          <>
                            <div 
                              onClick={() => setActiveRowMenu(null)}
                              className="fixed inset-0 z-10"
                            />
                            <div className="absolute right-6 mt-1 w-36 bg-surface-container-lowest border border-outline-variant rounded-lg precision-shadow overflow-hidden z-20 text-left p-sm flex flex-col gap-xs font-semibold text-xs">
                              <button
                                onClick={() => navigate(`/proprietor/customers/${cust.id}`)}
                                className="flex items-center gap-sm w-full px-md py-1.5 rounded hover:bg-surface text-on-surface-variant hover:text-primary cursor-pointer transition-colors"
                              >
                                <Eye className="h-3.5 w-3.5" />
                                <span>Inspect Node</span>
                              </button>
                              <button
                                onClick={() => handleOpenEdit(cust)}
                                className="flex items-center gap-sm w-full px-md py-1.5 rounded hover:bg-surface text-on-surface-variant hover:text-primary cursor-pointer transition-colors"
                              >
                                <Edit2 className="h-3.5 w-3.5" />
                                <span>Modify Info</span>
                              </button>
                              <div className="h-px bg-outline-variant my-0.5" />
                              <button
                                onClick={() => handleDelete(cust)}
                                className="flex items-center gap-sm w-full px-md py-1.5 rounded hover:bg-error-container/20 text-secondary hover:bg-secondary/5 cursor-pointer transition-colors"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span>De-register</span>
                              </button>
                            </div>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={7} className="px-lg py-xl text-center text-on-surface-variant/45 select-none font-mono text-xs">
                    No subscriber records match your current directory query parameters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination footer block */}
        <div className="px-lg py-md bg-surface-container-low flex flex-col sm:flex-row justify-between items-center border-t border-outline-variant gap-md select-none">
          <p className="text-body-sm text-xs text-on-surface-variant font-medium">
            Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredCustomers.length)} of {filteredCustomers.length} subscribers
          </p>
          <div className="flex items-center gap-sm">
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
              className="p-1.5 rounded hover:bg-surface-variant disabled:opacity-30 transition-all border border-outline-variant bg-surface cursor-pointer"
            >
              <ChevronLeft className="h-4.5 w-4.5 text-primary" />
            </button>
            <span className="px-3 py-1 bg-primary text-white text-xs font-bold rounded-sm font-mono shadow-sm">
              {currentPage}
            </span>
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
              className="p-1.5 rounded hover:bg-surface-variant disabled:opacity-30 transition-all border border-outline-variant bg-surface cursor-pointer"
            >
              <ChevronRight className="h-4.5 w-4.5 text-primary" />
            </button>
          </div>
        </div>

      </div>

      {/* CRUD Overlay Form (Add / Edit Customer Modal) */}
      <Modal 
        isOpen={modalOpen} 
        onClose={() => setModalOpen(false)}
        title={editingCustomer ? `Edit Subscriber Profile: ${editingCustomer.id}` : 'Register New Subscriber'}
      >
        <form onSubmit={handleSave} className="space-y-md text-left font-sans text-body-sm">
          
          {/* Subscriber Name */}
          <div className="space-y-xs">
            <label className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-wider">
              Full Name *
            </label>
            <input 
              type="text"
              required
              value={formName}
              onChange={(e) => setFormName(e.target.value)}
              placeholder="e.g. Julianne Davenport"
              className="w-full px-md py-2 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-body-sm"
            />
          </div>

          {/* Email Address */}
          <div className="space-y-xs">
            <label className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-wider">
              Email Address *
            </label>
            <input 
              type="email"
              required
              value={formEmail}
              onChange={(e) => setFormEmail(e.target.value)}
              placeholder="e.g. julianne.d@gmail.com"
              className="w-full px-md py-2 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-body-sm"
            />
          </div>

          {/* Contact phone */}
          <div className="space-y-xs">
            <label className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-wider">
              Phone Number
            </label>
            <input 
              type="text"
              value={formPhone}
              onChange={(e) => setFormPhone(e.target.value)}
              placeholder="e.g. +1 (555) 234-5678"
              className="w-full px-md py-2 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-body-sm"
            />
          </div>

          {/* Double Column settings */}
          <div className="grid grid-cols-2 gap-md">
            
            {/* Status select */}
            <div className="space-y-xs">
              <label className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-wider">
                Status
              </label>
              <select
                value={formStatus}
                onChange={(e) => setFormStatus(e.target.value)}
                className="w-full px-md py-2 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-body-sm"
              >
                <option value="Active">Active</option>
                <option value="Suspended">Suspended</option>
                <option value="Inactive">Inactive</option>
              </select>
            </div>

            {/* Area District select */}
            <div className="space-y-xs">
              <label className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-wider">
                Area District
              </label>
              <select
                value={formDistrict}
                onChange={(e) => setFormDistrict(e.target.value)}
                className="w-full px-md py-2 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-body-sm"
              >
                <option value="Downtown Core">Downtown Core</option>
                <option value="Suburban West">Suburban West</option>
                <option value="Industrial Park">Industrial Park</option>
              </select>
            </div>

          </div>

          {/* Plan subscription & Balance fields */}
          <div className="grid grid-cols-2 gap-md">
            
            {/* Select plan package */}
            <div className="space-y-xs">
              <label className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-wider">
                Subscription Plan
              </label>
              <select
                value={formPlan}
                onChange={(e) => setFormPlan(e.target.value)}
                className="w-full px-md py-2 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-body-sm"
              >
                {plans.map((p) => (
                  <option key={p.id} value={p.id}>{p.name} (${p.price})</option>
                ))}
              </select>
            </div>

            {/* Dues Balance */}
            <div className="space-y-xs">
              <label className="font-label-caps text-[9px] text-on-surface-variant font-bold block uppercase tracking-wider">
                Initial Dues ($)
              </label>
              <input 
                type="number"
                step="0.01"
                min="0"
                value={formBalance}
                onChange={(e) => setFormBalance(e.target.value)}
                className="w-full px-md py-2 bg-surface border border-outline-variant rounded focus:border-primary focus:ring-2 focus:ring-primary/10 outline-none text-body-sm font-mono"
              />
            </div>

          </div>

          {/* Submit Actions */}
          <div className="flex justify-end gap-sm pt-md border-t border-outline-variant select-none">
            <Button variant="ghost" size="sm" onClick={() => setModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" type="submit">
              {editingCustomer ? 'Save Modification' : 'Register Customer'}
            </Button>
          </div>

        </form>
      </Modal>

      {/* Global directory Toast alert */}
      <Toast 
        isOpen={toastOpen} 
        onClose={() => setToastOpen(false)} 
        message={toastMsg}
        type={toastType}
        title="CRM Terminal Update"
      />
    </div>
  );
};

export default CustomerManagement;
