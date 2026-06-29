import React, { useState } from 'react';
import { useData } from '../../context/DataContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Toast from '../../components/common/Toast';
import { Search, DollarSign, RefreshCw, Receipt, CheckSquare, Trash2, ArrowUpRight } from 'lucide-react';

const BillingPayments = () => {
  const { invoices, payInvoice } = useData();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  
  // Toast notifications
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  const handlePay = (inv) => {
    payInvoice(inv.id);
    setToastMsg(`Invoice ${inv.id} for ${inv.customerName} marked as PAID. Balance zeroed out.`);
    setToastOpen(true);
  };

  const filteredInvoices = invoices.filter(inv => {
    const matchesSearch = 
      inv.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (inv.transactionId && inv.transactionId.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesStatus = statusFilter === 'All' || inv.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Calculate totals
  const totalAmount = invoices.reduce((sum, i) => sum + i.amount, 0);
  const paidAmount = invoices.filter(i => i.status === 'Paid').reduce((sum, i) => sum + i.amount, 0);
  const overdueAmount = invoices.filter(i => i.status === 'Overdue').reduce((sum, i) => sum + i.amount, 0);

  return (
    <div className="space-y-lg animate-in fade-in duration-300 text-left">
      
      {/* Header Banner */}
      <div className="border-b border-outline-variant pb-md select-none">
        <h2 className="font-sans font-extrabold text-headline-xl text-primary leading-none">
          Billing & Collections Ledger
        </h2>
        <p className="text-body-sm text-on-surface-variant mt-1">
          Monitor transactional statements, settle client package balances, and issue invoices.
        </p>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-lg select-none">
        
        <div className="bg-surface-container-lowest p-lg border border-outline-variant rounded-xl shadow-sm flex items-center gap-md">
          <div className="p-3 bg-primary/5 text-primary rounded-lg">
            <DollarSign className="h-6 w-6" />
          </div>
          <div>
            <p className="font-label-caps text-[9px] text-on-surface-variant/50 font-bold uppercase tracking-wider">Total Invoiced Amount</p>
            <p className="font-sans font-extrabold text-headline-xl text-primary leading-none mt-1">${totalAmount.toFixed(2)}</p>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-lg border border-outline-variant rounded-xl shadow-sm flex items-center gap-md">
          <div className="p-3 bg-primary/10 text-primary rounded-lg">
            <DollarSign className="h-6 w-6" />
          </div>
          <div>
            <p className="font-label-caps text-[9px] text-on-surface-variant/50 font-bold uppercase tracking-wider">Reconciled Collections</p>
            <p className="font-sans font-extrabold text-headline-xl text-primary leading-none mt-1 text-primary">${paidAmount.toFixed(2)}</p>
          </div>
        </div>

        <div className="bg-surface-container-lowest p-lg border border-outline-variant rounded-xl shadow-sm flex items-center gap-md">
          <div className="p-3 bg-secondary/10 text-secondary rounded-lg">
            <DollarSign className="h-6 w-6" />
          </div>
          <div>
            <p className="font-label-caps text-[9px] text-on-surface-variant/50 font-bold uppercase tracking-wider">Outstanding Dues Overdue</p>
            <p className="font-sans font-extrabold text-headline-xl text-secondary leading-none mt-1 text-secondary">${overdueAmount.toFixed(2)}</p>
          </div>
        </div>

      </div>

      {/* Filters Bar */}
      <div className="flex flex-col md:flex-row gap-md justify-between items-center bg-surface-container-low p-md border border-outline-variant rounded-xl shadow-inner">
        <div className="relative w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant/60 h-4.5 w-4.5 pointer-events-none" />
          <input 
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-surface-container-lowest border border-outline-variant rounded pl-10 pr-4 py-1.5 text-xs outline-none focus:ring-2 focus:ring-primary/10 placeholder:text-on-surface-variant/40"
            placeholder="Search by invoice code, client name, txn hash..."
          />
        </div>

        <div className="flex gap-sm w-full md:w-auto select-none">
          {['All', 'Paid', 'Unpaid', 'Overdue'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-md py-1 text-xs font-bold uppercase tracking-wider rounded transition-all cursor-pointer ${
                statusFilter === status 
                  ? 'bg-primary text-white shadow-sm' 
                  : 'bg-surface hover:bg-surface-container-high text-on-surface-variant border border-outline-variant'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Invoices List Table */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left">
            <thead className="bg-surface-container border-b border-outline-variant text-[9px] font-bold text-on-surface-variant uppercase tracking-wider select-none">
              <tr>
                <th className="p-md">Statement ID</th>
                <th className="p-md">Client</th>
                <th className="p-md">Subscription Package</th>
                <th className="p-md">Amount</th>
                <th className="p-md">Due Date</th>
                <th className="p-md">Transaction Hash</th>
                <th className="p-md">Status</th>
                <th className="p-md text-right">Settlement Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant text-xs font-medium">
              {filteredInvoices.length > 0 ? (
                filteredInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-surface transition-colors">
                    <td className="p-md font-mono text-[11px] text-primary">{inv.id}</td>
                    <td className="p-md">
                      <p className="font-bold text-primary">{inv.customerName}</p>
                      <p className="text-[10px] text-on-surface-variant/50 font-mono mt-0.5">{inv.customerId}</p>
                    </td>
                    <td className="p-md text-on-surface-variant">{inv.planName}</td>
                    <td className="p-md font-mono text-primary font-bold">${inv.amount.toFixed(2)}</td>
                    <td className="p-md font-mono text-[11px] text-on-surface-variant/80">{inv.dueDate}</td>
                    <td className="p-md font-mono text-[11px] text-on-surface-variant">
                      {inv.transactionId ? inv.transactionId : <span className="text-on-surface-variant/30 italic">No Sync Record</span>}
                    </td>
                    <td className="p-md">
                      <Badge status={inv.status}>{inv.status}</Badge>
                    </td>
                    <td className="p-md text-right">
                      {inv.status !== 'Paid' ? (
                        <button
                          onClick={() => handlePay(inv)}
                          className="px-md py-1 bg-primary text-white font-bold text-[10px] uppercase tracking-wider hover:bg-primary-container transition-all rounded-sm cursor-pointer select-none shadow-sm flex items-center gap-xs ml-auto"
                        >
                          <CheckSquare className="h-3.5 w-3.5" />
                          <span>Process Pay</span>
                        </button>
                      ) : (
                        <span className="text-[10px] text-primary font-extrabold uppercase select-none flex items-center gap-xs justify-end">
                          <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
                          Settled
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={8} className="p-xl text-center text-on-surface-variant/40 font-mono select-none text-xs">
                    No invoicing statement history matches active filter queries.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Toast Notification element */}
      <Toast 
        isOpen={toastOpen} 
        onClose={() => setToastOpen(false)} 
        message={toastMsg}
        title="Ledger Settle System"
      />
    </div>
  );
};

export default BillingPayments;
