import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  initialCustomers,
  initialComplaints,
  initialInvoices,
  initialPlans
} from '../data/mockData';

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const [customers, setCustomers] = useState([]);
  const [complaints, setComplaints] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [plans, setPlans] = useState([]);

  // Load initial data from localStorage or mock file
  useEffect(() => {
    const localCustomers = localStorage.getItem('connect_customers');
    const localComplaints = localStorage.getItem('connect_complaints');
    const localInvoices = localStorage.getItem('connect_invoices');
    const localPlans = localStorage.getItem('connect_plans');

    if (localCustomers) setCustomers(JSON.parse(localCustomers));
    else {
      setCustomers(initialCustomers);
      localStorage.setItem('connect_customers', JSON.stringify(initialCustomers));
    }

    if (localComplaints) setComplaints(JSON.parse(localComplaints));
    else {
      setComplaints(initialComplaints);
      localStorage.setItem('connect_complaints', JSON.stringify(initialComplaints));
    }

    if (localInvoices) setInvoices(JSON.parse(localInvoices));
    else {
      setInvoices(initialInvoices);
      localStorage.setItem('connect_invoices', JSON.stringify(initialInvoices));
    }

    if (localPlans) setPlans(JSON.parse(localPlans));
    else {
      setPlans(initialPlans);
      localStorage.setItem('connect_plans', JSON.stringify(initialPlans));
    }
  }, []);

  // Sync helpers
  const saveCustomers = (data) => {
    setCustomers(data);
    localStorage.setItem('connect_customers', JSON.stringify(data));
  };

  const saveComplaints = (data) => {
    setComplaints(data);
    localStorage.setItem('connect_complaints', JSON.stringify(data));
  };

  const saveInvoices = (data) => {
    setInvoices(data);
    localStorage.setItem('connect_invoices', JSON.stringify(data));
  };

  const savePlans = (data) => {
    setPlans(data);
    localStorage.setItem('connect_plans', JSON.stringify(data));
  };

  // Customers CRUD
  const addCustomer = (customer) => {
    const newId = `CC-${Math.floor(10000 + Math.random() * 90000)}`;
    const newCustomer = {
      ...customer,
      id: newId,
      joinedDate: new Date().toISOString().split('T')[0],
      balance: parseFloat(customer.balance || 0),
      lastPaymentDate: '-',
      macAddress: customer.macAddress || `00:1A:2B:3C:4D:${Math.floor(10 + Math.random() * 89)}`,
      ipAddress: customer.ipAddress || `192.168.1.${Math.floor(10 + Math.random() * 240)}`,
      serialNumber: customer.serialNumber || `SN-${Math.floor(10000000 + Math.random() * 89999999)}-K`
    };
    const updated = [newCustomer, ...customers];
    saveCustomers(updated);
    return newCustomer;
  };

  const updateCustomer = (id, updatedFields) => {
    const updated = customers.map((c) => (c.id === id ? { ...c, ...updatedFields } : c));
    saveCustomers(updated);
  };

  const deleteCustomer = (id) => {
    const updated = customers.filter((c) => c.id !== id);
    saveCustomers(updated);
  };

  // Complaints CRUD
  const raiseComplaint = (complaint) => {
    const newId = `COMP-${Math.floor(105 + Math.random() * 890)}`;
    const newComplaint = {
      ...complaint,
      id: newId,
      status: 'Pending',
      dateRaised: new Date().toISOString().split('T')[0],
      assignedTechnician: complaint.assignedTechnician || 'David Vance (Tech-4)'
    };
    const updated = [newComplaint, ...complaints];
    saveComplaints(updated);
    return newComplaint;
  };

  const updateComplaintStatus = (id, status) => {
    const updated = complaints.map((comp) => (comp.id === id ? { ...comp, status } : comp));
    saveComplaints(updated);
  };

  // Payments / Billing Actions
  const payInvoice = (invoiceId) => {
    const targetInvoice = invoices.find((inv) => inv.id === invoiceId);
    if (!targetInvoice) return;

    // Generate Mock Transaction ID
    const randomTxn = `TXN_${Math.floor(10000000 + Math.random() * 89999999)}X`;
    
    // Update Invoice status
    const updatedInvoices = invoices.map((inv) => 
      inv.id === invoiceId ? { ...inv, status: 'Paid', transactionId: randomTxn } : inv
    );
    saveInvoices(updatedInvoices);

    // Update customer balance to 0 ifPaid
    const customer = customers.find((c) => c.id === targetInvoice.customerId);
    if (customer) {
      const newBalance = Math.max(0, customer.balance - targetInvoice.amount);
      updateCustomer(customer.id, {
        balance: newBalance,
        lastPaymentDate: new Date().toISOString().split('T')[0]
      });
    }
  };

  return (
    <DataContext.Provider
      value={{
        customers,
        complaints,
        invoices,
        plans,
        addCustomer,
        updateCustomer,
        deleteCustomer,
        raiseComplaint,
        updateComplaintStatus,
        payInvoice,
        savePlans
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
