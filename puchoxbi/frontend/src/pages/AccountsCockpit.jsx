import React from 'react';
import { motion } from 'framer-motion';
import { Table, Tabs } from 'antd';
import { DollarSign, TrendingDown, Clock, IndianRupee } from 'lucide-react';
import SummaryCard from '../components/shared/SummaryCard';
import { useGlobalFilter } from '../context/GlobalFilterContext';
import { api } from '../utils/api';

const itemV = { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 } };

const arCols = [
  { title: 'Customer', dataIndex: 'customer', key: 'customer', className: 'text-text-primary font-medium text-xs' },
  { title: 'Invoice', dataIndex: 'invoice', key: 'invoice', className: 'text-text-secondary text-xs' },
  { title: 'Due Date', dataIndex: 'dueDate', key: 'dueDate', className: 'text-text-secondary text-xs' },
  { title: 'Amount', dataIndex: 'amount', key: 'amount', render: (v) => <span className="font-bold text-text-primary">₹{(v/1000).toFixed(0)}K</span> },
  { title: 'Days Overdue', dataIndex: 'days', key: 'days', sorter: (a, b) => a.days - b.days, className: 'text-text-secondary text-xs' },
  { title: 'Aging', dataIndex: 'aging', key: 'aging',
    render: (a) => <span className={`badge ${a === '0-30' ? 'badge-info' : a === '31-60' ? 'badge-warning' : a === '61-90' ? 'badge-danger' : 'bg-red-100 text-red-800'}`}>
      {a} days
    </span> },
  { title: 'Interest', dataIndex: 'interest', key: 'interest',
    render: (v) => <span className="text-intent-danger-text font-medium text-xs">₹{(v/1000).toFixed(1)}K</span> },
];

const rawArData = [
  { key: '1', customer: 'Megha Compusoft', invoice: '#INV-234', dueDate: '01 Jun', amount: 450000, days: 17, aging: '0-30', interest: 3.8 },
  { key: '2', customer: 'Tata Consulting', invoice: '#INV-189', dueDate: '03 May', amount: 320000, days: 45, aging: '31-60', interest: 8.9 },
  { key: '3', customer: 'Adani Green', invoice: '#INV-156', dueDate: '18 Mar', amount: 850000, days: 92, aging: '61-90', interest: 38.6 },
  { key: '4', customer: 'Infosys Ltd', invoice: '#INV-145', dueDate: '01 Mar', amount: 220000, days: 109, aging: '90+', interest: 11.8 },
  { key: '5', customer: 'HDFC Bank', invoice: '#INV-201', dueDate: '28 May', amount: 650000, days: 21, aging: '0-30', interest: 6.7 },
];

const apCols = [
  { title: 'Vendor', dataIndex: 'vendor', key: 'vendor', className: 'text-text-primary font-medium text-xs' },
  { title: 'Bill', dataIndex: 'bill', key: 'bill', className: 'text-text-secondary text-xs' },
  { title: 'Due Date', dataIndex: 'dueDate', key: 'dueDate', className: 'text-text-secondary text-xs' },
  { title: 'Amount', dataIndex: 'amount', key: 'amount', render: (v) => <span className="font-bold text-text-primary">₹{(v/1000).toFixed(0)}K</span> },
  { title: 'Status', dataIndex: 'status', key: 'status',
    render: (s) => <span className={`badge ${s === 'Pending' ? 'badge-warning' : 'badge-danger'}`}>
      {s}
    </span> },
];

const rawApData = [
  { key: '1', vendor: 'Dell Computers', bill: '#BILL-882', dueDate: '10 Jun', amount: 120000, status: 'Pending' },
  { key: '2', vendor: 'Office Depot', bill: '#BILL-921', dueDate: '15 May', amount: 45000, status: 'Overdue' },
  { key: '3', vendor: 'AWS Cloud', bill: '#BILL-930', dueDate: '01 Jul', amount: 85000, status: 'Pending' },
];

export default function AccountsCockpit() {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [agingFilter, setAgingFilter] = React.useState('all');
  const [amountFilter, setAmountFilter] = React.useState('all');
  const { scaleFactor } = useGlobalFilter();

  const [liveData, setLiveData] = React.useState({ receivables: [], payables: [] });
  React.useEffect(() => {
    api.accounts.cockpitLive()
      .then(data => {
        if (data && (data.receivables?.length > 0 || data.payables?.length > 0)) {
          setLiveData(data);
        }
      })
      .catch(err => console.error('Failed to fetch cockpit live data', err));
  }, []);

  const activeArData = liveData.receivables.length > 0 ? liveData.receivables : rawArData;
  const activeApData = liveData.payables.length > 0 ? liveData.payables : rawApData;

  const arData = React.useMemo(() => activeArData.map(d => ({ ...d, amount: d.amount * scaleFactor, interest: (d.interest || 0) * scaleFactor })), [activeArData, scaleFactor]);
  const apData = React.useMemo(() => activeApData.map(d => ({ ...d, amount: d.amount * scaleFactor })), [activeApData, scaleFactor]);

  const filteredArData = React.useMemo(() => {
    return arData.filter(item => {
      const matchSearch = item.customer.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.invoice.toLowerCase().includes(searchQuery.toLowerCase());
      const matchAging = agingFilter === 'all' || item.aging === agingFilter;
      let matchAmount = true;
      if (amountFilter === 'high') matchAmount = item.amount > 500000;
      else if (amountFilter === 'medium') matchAmount = item.amount >= 100000 && item.amount <= 500000;
      else if (amountFilter === 'low') matchAmount = item.amount < 100000;

      return matchSearch && matchAging && matchAmount;
    });
  }, [arData, searchQuery, agingFilter, amountFilter]);

  const filteredApData = React.useMemo(() => {
    return apData.filter(item => {
      const matchSearch = item.vendor.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.bill.toLowerCase().includes(searchQuery.toLowerCase());
      let matchAmount = true;
      if (amountFilter === 'high') matchAmount = item.amount > 500000;
      else if (amountFilter === 'medium') matchAmount = item.amount >= 100000 && item.amount <= 500000;
      else if (amountFilter === 'low') matchAmount = item.amount < 100000;

      return matchSearch && matchAmount;
    });
  }, [apData, searchQuery, amountFilter]);

  const totalAr = arData.reduce((sum, item) => sum + item.amount, 0);
  const totalInterest = arData.reduce((sum, item) => sum + item.interest, 0);
  const atRiskAmount = arData.filter(item => item.aging === '61-90' || item.aging === '90+').reduce((sum, item) => sum + item.amount, 0);
  const avgOverdueDays = arData.length > 0 ? Math.round(arData.reduce((sum, item) => sum + (item.days || 0), 0) / arData.length) : 0;

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Accounts Cockpit</h1>
          <p className="text-xs text-text-tertiary">Receivables, payables & interest</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { icon: DollarSign, label: 'Total Receivables', value: `₹${(totalAr/100000).toFixed(1)}L`, color: 'brand' },
          { icon: IndianRupee, label: 'Interest Accrued', value: `₹${(totalInterest/1000).toFixed(1)}K`, color: 'amber' },
          { icon: Clock, label: 'Avg Overdue Days', value: avgOverdueDays.toString(), color: 'blue' },
          { icon: TrendingDown, label: 'At Risk Amount', value: `₹${(atRiskAmount/100000).toFixed(1)}L`, color: 'red' },
        ].map((kpi) => (
          <motion.div key={kpi.label} variants={itemV} initial="initial" animate="animate">
            <SummaryCard title={kpi.label} value={kpi.value} icon={kpi.icon} color={kpi.color} />
          </motion.div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row items-center gap-3 mb-6">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-4 w-4 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <input 
            type="text" 
            placeholder="Search invoices or customers..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-surface-border rounded-xl text-sm focus:ring-2 focus:ring-brand-200 focus:border-brand-300 outline-none transition-all"
          />
        </div>
        <select 
          value={agingFilter}
          onChange={(e) => setAgingFilter(e.target.value)}
          className="px-4 py-2 border border-surface-border rounded-xl text-sm font-medium text-text-secondary bg-white hover:border-brand-200 focus:ring-2 focus:ring-brand-200 outline-none transition-all cursor-pointer">
          <option value="all">All Aging</option>
          <option value="0-30">0-30 Days</option>
          <option value="31-60">31-60 Days</option>
          <option value="61-90">61-90 Days</option>
          <option value="90+">90+ Days</option>
        </select>
        <select 
          value={amountFilter}
          onChange={(e) => setAmountFilter(e.target.value)}
          className="px-4 py-2 border border-surface-border rounded-xl text-sm font-medium text-text-secondary bg-white hover:border-brand-200 focus:ring-2 focus:ring-brand-200 outline-none transition-all cursor-pointer">
          <option value="all">All Amounts</option>
          <option value="high">&gt; ₹5L</option>
          <option value="medium">₹1L - ₹5L</option>
          <option value="low">&lt; ₹1L</option>
        </select>
      </div>

      <motion.div variants={itemV} initial="initial" animate="animate" className="card p-5">
        <Tabs defaultActiveKey="ar" items={[
          { key: 'ar', label: 'Receivables Aging', children: (
            <div className="overflow-x-auto custom-scrollbar">
              <Table columns={arCols} dataSource={filteredArData} pagination={false} size="middle" className="text-sm" />
            </div>
          )},
          { key: 'ap', label: 'Payables', children: (
            <div className="overflow-x-auto custom-scrollbar">
              <Table columns={apCols} dataSource={filteredApData} pagination={false} size="middle" className="text-sm" />
            </div>
          )},
        ]} />
      </motion.div>
    </motion.div>
  );
}