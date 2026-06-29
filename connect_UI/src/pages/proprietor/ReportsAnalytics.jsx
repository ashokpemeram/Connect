import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { districtData, categoryComplaintsData } from '../../data/mockData';
import { BarChart3, PieChart as PieIcon, TrendingUp, ShieldCheck } from 'lucide-react';

const ReportsAnalytics = () => {
  const PIE_COLORS = ['#003e59', '#ae2858', '#6f4912', '#ea638c'];

  return (
    <div className="space-y-lg animate-in fade-in duration-300 text-left">
      {/* Header */}
      <div className="border-b border-outline-variant pb-md select-none">
        <h2 className="font-sans font-extrabold text-headline-xl text-primary leading-none">
          System Reports & Analytics
        </h2>
        <p className="text-body-sm text-on-surface-variant mt-1">
          Detailed metrics of physical junction node loads and support dispatch category distributions.
        </p>
      </div>

      {/* Grid of details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-lg">
        
        {/* District Load bar chart */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg flex flex-col justify-between">
          <div className="select-none mb-lg">
            <h4 className="font-sans font-bold text-headline-md text-primary flex items-center gap-xs">
              <BarChart3 className="h-5 w-5 text-accent" />
              District Node Loading
            </h4>
            <p className="text-xs text-on-surface-variant">Active vs Suspended vs Inactive subscriber terminal balances per district</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={districtData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#edeef0" />
                <XAxis dataKey="name" stroke="#71787e" fontSize={10} fontStyle="italic" />
                <YAxis stroke="#71787e" fontSize={11} />
                <Tooltip contentStyle={{ fontSize: '11px' }} />
                <Legend wrapperStyle={{ fontSize: '10px' }} />
                <Bar dataKey="active" stackId="a" fill="#003e59" name="Active Connection" />
                <Bar dataKey="suspended" stackId="a" fill="#ae2858" name="Suspended Connection" />
                <Bar dataKey="inactive" stackId="a" fill="#c1c7ce" name="Inactive Terminal" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Complaints category pie chart */}
        <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-lg flex flex-col justify-between">
          <div className="select-none mb-lg">
            <h4 className="font-sans font-bold text-headline-md text-primary flex items-center gap-xs">
              <PieIcon className="h-5 w-5 text-accent" />
              Support Dispatch Categories
            </h4>
            <p className="text-xs text-on-surface-variant">Relative weight distribution of support categories</p>
          </div>

          <div className="h-64 w-full flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryComplaintsData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryComplaintsData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Analytical Summary */}
      <div className="bg-primary/95 text-white rounded-xl p-lg shadow relative overflow-hidden select-none">
        <div className="space-y-xs relative z-10">
          <h4 className="font-sans font-bold text-headline-md flex items-center gap-xs">
            <TrendingUp className="h-5 w-5 text-on-primary-container" />
            Infrastructure Capacity Analysis
          </h4>
          <p className="text-xs text-on-primary-container leading-relaxed">
            The Downtown Core district retains the heaviest client terminal loading index at 5,800 active lines. Outages are primarily category connectivity line severances caused by seasonal maintenance.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ReportsAnalytics;
