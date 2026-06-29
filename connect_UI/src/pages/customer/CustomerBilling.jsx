import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Badge from '../../components/common/Badge';
import Toast from '../../components/common/Toast';
import Modal from '../../components/common/Modal';
import Button from '../../components/common/Button';
import { CreditCard, Receipt, FileText, CheckCircle2, ShieldCheck } from 'lucide-react';

const CustomerBilling = () => {
  const { user } = useAuth();
  const { customers, invoices, payInvoice } = useData();
  
  // Modals / Toast state
  const [payModalOpen, setPayModalOpen] = useState(false);
  const [activeInvoice, setActiveInvoice] = useState(null);
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  
  const custId = user?.customerId || 'CC-48201';
  const customer = customers.find(c => c.id === custId) || { id: custId, balance: 0.00 };

  const myInvoices = invoices.filter(i => i.customerId === customer.id);
  const pendingInvoices = myInvoices.filter(i => i.status !== 'Paid');

  const triggerPayFlow = (inv) => {
    setActiveInvoice(inv);
    setPayModalOpen(true);
  };

  const handleProcessPayment = () => {
    if (!activeInvoice) return;
    payInvoice(activeInvoice.id);
    setPayModalOpen(false);
    setToastMsg(`Settle transaction successful. Invoice ${activeInvoice.id} marked as PAID.`);
    setToastOpen(true);
    setActiveInvoice(null);
  };

  return (
    <div className="space-y-lg animate-in fade-in duration-300 text-left">
      
      {/* Header */}
      <div className="border-b border-outline-variant pb-md select-none">
        <h2 className="font-sans font-extrabold text-headline-xl text-primary leading-none">
          Billing Ledger Statements
        </h2>
        <p className="text-body-sm text-on-surface-variant mt-1">
          Review invoices statement sheets, transaction hashes, and complete pending payments.
        </p>
      </div>

      {/* Dues summary bar */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-md select-none">
        <div className="space-y-xs">
          <span className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">Total Outstanding Balance</span>
          <div className="font-mono text-display-lg font-black text-secondary leading-none">
            ${customer.balance.toFixed(2)}
          </div>
        </div>

        {pendingInvoices.length > 0 && (
          <Button 
            variant="primary" 
            size="md" 
            icon={CreditCard}
            onClick={() => triggerPayFlow(pendingInvoices[0])}
          >
            Settle Statement Dues
          </Button>
        )}
      </div>

      {/* Invoice Ledger Tables */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm">
        <div className="p-md bg-surface-container-low border-b border-outline-variant select-none">
          <h4 className="font-sans font-bold text-headline-md text-primary flex items-center gap-xs">
            <Receipt className="h-5 w-5 text-accent" />
            Statements Ledger Log
          </h4>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-surface-container border-b border-outline-variant text-[9px] font-bold text-on-surface-variant uppercase tracking-wider select-none">
              <tr>
                <th className="p-md">Invoice Code</th>
                <th className="p-md">Plan Package</th>
                <th className="p-md">Amount Due</th>
                <th className="p-md">Due Date</th>
                <th className="p-md">Transaction Hash</th>
                <th className="p-md">Status</th>
                <th className="p-md text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant text-xs font-semibold">
              {myInvoices.length > 0 ? (
                myInvoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-surface transition-colors">
                    <td className="p-md font-mono text-[11px] text-primary">{inv.id}</td>
                    <td className="p-md text-on-surface-variant">{inv.planName}</td>
                    <td className="p-md font-mono text-primary font-bold">${inv.amount.toFixed(2)}</td>
                    <td className="p-md text-on-surface-variant font-mono text-[11px]">{inv.dueDate}</td>
                    <td className="p-md font-mono text-[11px] text-on-surface-variant">
                      {inv.transactionId ? inv.transactionId : <span className="text-on-surface-variant/30 italic">No Sync Record</span>}
                    </td>
                    <td className="p-md">
                      <Badge status={inv.status}>{inv.status}</Badge>
                    </td>
                    <td className="p-md text-right">
                      {inv.status !== 'Paid' ? (
                        <button
                          onClick={() => triggerPayFlow(inv)}
                          className="px-md py-1 bg-primary text-white font-bold text-[10px] uppercase tracking-wider hover:bg-primary-container rounded-sm shadow-sm transition-all cursor-pointer select-none"
                        >
                          Settle Pay
                        </button>
                      ) : (
                        <span className="text-[10px] text-primary font-extrabold uppercase select-none flex items-center justify-end gap-xs">
                          <CheckCircle2 className="h-4 w-4 text-accent" />
                          Complete
                        </span>
                      )}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="p-xl text-center text-on-surface-variant/40 font-mono text-xs select-none">
                    No billing ledger statements found for this client.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pay Mockup Dialog */}
      <Modal 
        isOpen={payModalOpen} 
        onClose={() => setPayModalOpen(false)}
        title="Bypass Checkout Portal"
      >
        <div className="space-y-md text-left font-sans text-body-sm select-none">
          <div className="bg-primary/5 border border-primary/20 p-md rounded flex items-center gap-md">
            <ShieldCheck className="h-6 w-6 text-primary" />
            <div>
              <p className="font-bold text-primary text-xs">Mock Secure Bypass Checkout</p>
              <p className="text-[11px] text-on-surface-variant mt-0.5">Transactions are executed inside local state loopbacks. No real charges apply.</p>
            </div>
          </div>

          <div className="space-y-sm border-y border-outline-variant py-md text-xs font-semibold">
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Statement Code</span>
              <span className="font-mono text-primary">{activeInvoice?.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-on-surface-variant">Subscribed Package</span>
              <span className="text-primary">{activeInvoice?.planName}</span>
            </div>
            <div className="flex justify-between text-body-sm font-bold pt-xs border-t border-outline-variant/60">
              <span className="text-primary">Total Amount Due</span>
              <span className="text-secondary font-mono">${activeInvoice?.amount.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex justify-end gap-sm pt-md">
            <Button variant="ghost" size="sm" onClick={() => setPayModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleProcessPayment}>
              Authorize Settle Pay
            </Button>
          </div>
        </div>
      </Modal>

      {/* Toast Notification element */}
      <Toast 
        isOpen={toastOpen} 
        onClose={() => setToastOpen(false)} 
        message={toastMsg}
        title="Ledger Statement Pay"
      />
    </div>
  );
};

export default CustomerBilling;
