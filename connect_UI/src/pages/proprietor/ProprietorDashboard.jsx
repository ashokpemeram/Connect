import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Toast from '../../components/common/Toast';
import { 
  Users, 
  CheckCircle, 
  DollarSign, 
  AlertCircle,
  Plus,
  FileText,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  Activity
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { revenueAnalytics } from '../../data/mockData';

const ProprietorDashboard = () => {
  const { customers, complaints, invoices, addCustomer } = useData();
  const navigate = useNavigate();
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    // Show synchronization toast on entry for high fidelity feel
    const timer = setTimeout(() => {
      setToastMsg('Syncing fiber node terminal #441 status...');
      setToastOpen(true);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Compute stats from dynamic lists
  const totalCustomers = customers.length;
  const activeSubscribers = customers.filter(c => c.status === 'Active').length;
  const retentionRate = totalCustomers > 0 ? ((activeSubscribers / totalCustomers) * 100).toFixed(1) : 0;
  
  // Calculate collection sum
  const paidInvoices = invoices.filter(i => i.status === 'Paid');
  const collectionsSum = paidInvoices.reduce((sum, inv) => sum + inv.amount, 0).toFixed(2);
  
  // Calculate pending dues
  const overdueInvoices = invoices.filter(i => i.status === 'Overdue');
  const overdueDues = overdueInvoices.reduce((sum, inv) => sum + inv.amount, 0).toFixed(2);
  const overdueCount = overdueInvoices.length;

  // Collection statuses for BarChart
  const paidAmount = paidInvoices.reduce((sum, i) => sum + i.amount, 0);
  const unpaidAmount = invoices.filter(i => i.status === 'Unpaid').reduce((sum, i) => sum + i.amount, 0);
  const overdueAmount = parseFloat(overdueDues);

  const barChartData = [
    { name: 'PAID', value: paidAmount, color: '#003e59' }, // Baltic Blue
    { name: 'UNPAID', value: unpaidAmount, color: '#6f4912' }, // Tertiary
    { name: 'OVERDUE', value: overdueAmount, color: '#ae2858' } // Dark Raspberry
  ];

  return (
    <div className="space-y-lg animate-in fade-in duration-300">
      
      {/* Page Header Banner */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-md select-none border-b border-outline-variant pb-md">
        <div>
          <p className="font-label-caps text-[10px] text-secondary font-bold tracking-widest uppercase mb-0.5">
            ADMINISTRATION
          </p>
          <h2 className="font-sans font-extrabold text-headline-xl text-primary leading-none">
            Proprietor Dashboard
          </h2>
          <p className="text-on-surface-variant text-body-sm mt-1">
            Centralized controller terminal for client routing, invoicing, and node tickets.
          </p>
        </div>
        
        {/* Quick Admin Actions */}
        <div className="flex flex-wrap gap-sm">
          <Button 
            variant="outline" 
            size="sm" 
            icon={Plus} 
            onClick={() => navigate('/proprietor/customers')}
          >
            Add Customer
          </Button>
          <Button 
            variant="outline" 
            size="sm" 
            icon={FileText} 
            onClick={() => navigate('/proprietor/billing')}
          >
            Generate Invoice
          </Button>
          <Button 
            variant="destructive" 
            size="sm" 
            icon={AlertTriangle} 
            onClick={() => navigate('/proprietor/complaints')}
          >
            View Complaints
          </Button>
        </div>
      </div>

      {/* Analytics Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-lg">
        <Card 
          title="Total Customers"
          value={totalCustomers + 12836} // Combine mock base with local CRUD length
          icon={Users}
          trend="+4.2% this month"
          trendType="positive"
          subtitle="growth trend"
        />
        <Card 
          title="Active Subscribers"
          value={activeSubscribers + 11204}
          icon={CheckCircle}
          trend={`${retentionRate}% retention`}
          trendType="neutral"
          subtitle="stable network"
        />
        <Card 
          title="Monthly Collections"
          value={`$${(parseFloat(collectionsSum) + 42310).toFixed(0)}`} // Combine mock and local
          icon={DollarSign}
          trend="+12% growth"
          trendType="positive"
          subtitle="collected funds"
        />
        <Card 
          title="Pending Dues"
          value={`$${(parseFloat(overdueDues) + 2995).toFixed(2)}`}
          icon={AlertCircle}
          trend={`${overdueCount + 12} overdue lines`}
          trendType="negative"
          subtitle="overdue accounts"
          outlineHoverClass="hover:border-secondary/40"
        />
      </div>

      {/* Interactive Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">
        
        {/* Area Revenue Growth Chart */}
        <div className="lg:col-span-2 bg-surface-container-lowest border border-outline-variant rounded-xl p-lg flex flex-col justify-between">
          <div className="flex justify-between items-center mb-xl select-none">
            <div>
              <h4 className="font-sans font-bold text-headline-md text-primary">Revenue Growth</h4>
              <p className="text-body-sm text-on-surface-variant">Daily net billing collections for current quarter</p>
            </div>
            <div className="flex gap-xs bg-surface-container p-0.5 rounded text-[11px] font-bold">
              <button className="px-md py-1 bg-surface-container-lowest rounded shadow-sm">30D</button>
              <button className="px-md py-1 hover:bg-surface-container-high rounded transition-colors">90D</button>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueAnalytics}>
                <defs>
                  <linearGradient id="revenueGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1f5673" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#1f5673" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#edeef0" />
                <XAxis dataKey="day" stroke="#71787e" fontSize={11} fontStyle="italic" />
                <YAxis stroke="#71787e" fontSize={11} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#ffffff', 
                    borderColor: '#c1c7ce', 
                    borderRadius: '8px',
                    fontFamily: 'Inter',
                    fontSize: '12px'
                  }} 
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#003e59" 
                  strokeWidth={2} 
                  fillOpacity={1} 
                  fill="url(#revenueGrad)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Collections Status Bar Chart */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg flex flex-col justify-between">
          <div className="select-none">
            <h4 className="font-sans font-bold text-headline-md text-primary">Collection Status</h4>
            <p className="text-body-sm text-on-surface-variant">Reconciliation categorization index</p>
          </div>

          <div className="h-48 w-full mt-lg">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={barChartData} barSize={40}>
                <CartesianGrid strokeDasharray="3 3" stroke="#edeef0" />
                <XAxis dataKey="name" stroke="#71787e" fontSize={10} fontWeight="bold" />
                <YAxis stroke="#71787e" fontSize={11} />
                <Tooltip 
                  cursor={{ fill: 'rgba(0,0,0,0.02)' }}
                  contentStyle={{ fontSize: '11px', borderRadius: '4px' }}
                  formatter={(val) => [`$${val.toFixed(2)}`, 'Balance']}
                />
                <Bar dataKey="value">
                  {barChartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="border-t border-outline-variant pt-md mt-md select-none flex justify-between items-center text-body-sm font-medium">
            <span className="text-on-surface-variant">Efficiency Rate</span>
            <span className="font-extrabold text-primary flex items-center gap-xs">
              <TrendingUp className="h-4 w-4 text-accent" />
              92.4%
            </span>
          </div>
        </div>

      </div>

      {/* Recent Payments Table Card */}
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl overflow-hidden shadow-sm">
        <div className="p-lg border-b border-outline-variant flex justify-between items-center select-none">
          <h4 className="font-sans font-bold text-headline-md text-primary">Recent Transactions</h4>
          <button 
            onClick={() => navigate('/proprietor/billing')}
            className="text-primary font-bold text-body-sm flex items-center gap-xs hover:underline cursor-pointer"
          >
            <span>View All Ledger</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant select-none">
                <th className="p-md font-label-caps text-[10px] text-on-surface-variant font-bold tracking-wider uppercase">
                  Customer
                </th>
                <th className="p-md font-label-caps text-[10px] text-on-surface-variant font-bold tracking-wider uppercase">
                  Transaction ID
                </th>
                <th className="p-md font-label-caps text-[10px] text-on-surface-variant font-bold tracking-wider uppercase">
                  Plan Category
                </th>
                <th className="p-md font-label-caps text-[10px] text-on-surface-variant font-bold tracking-wider uppercase">
                  Amount
                </th>
                <th className="p-md font-label-caps text-[10px] text-on-surface-variant font-bold tracking-wider uppercase">
                  Date stamp
                </th>
                <th className="p-md font-label-caps text-[10px] text-on-surface-variant font-bold tracking-wider uppercase">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant text-body-sm font-medium">
              {invoices.slice(0, 3).map((inv) => (
                <tr 
                  key={inv.id} 
                  onClick={() => navigate(`/proprietor/customers`)}
                  className="hover:bg-surface transition-colors cursor-pointer"
                >
                  <td className="p-md flex items-center gap-md select-none">
                    <div className="w-9 h-9 rounded-full bg-primary/5 border border-primary/20 flex items-center justify-center text-primary font-extrabold text-xs">
                      {inv.customerName.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-bold text-primary leading-tight">{inv.customerName}</p>
                      <p className="text-[11px] text-on-surface-variant/60 font-mono mt-0.5">{inv.customerId}</p>
                    </div>
                  </td>
                  <td className="p-md font-mono text-[12px] text-on-surface-variant">
                    {inv.transactionId || <span className="text-on-surface-variant/40 italic">N/A (Cash/Overdue)</span>}
                  </td>
                  <td className="p-md">
                    <span className="px-2 py-0.5 bg-surface-container rounded text-xs text-on-surface">
                      {inv.planName}
                    </span>
                  </td>
                  <td className="p-md font-mono font-bold text-primary">
                    ${inv.amount.toFixed(2)}
                  </td>
                  <td className="p-md text-on-surface-variant text-[11px] font-mono">
                    {inv.issueDate}
                  </td>
                  <td className="p-md">
                    <Badge status={inv.status}>{inv.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Toast Notification element */}
      <Toast 
        isOpen={toastOpen} 
        onClose={() => setToastOpen(false)} 
        message={toastMsg}
        title="Terminal Synchronizer"
        type="info"
      />
    </div>
  );
};

export default ProprietorDashboard;
