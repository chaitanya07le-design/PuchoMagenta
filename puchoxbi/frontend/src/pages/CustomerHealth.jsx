import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Table, Tabs, Progress } from 'antd';
import { Users, AlertTriangle, UserX, CheckCircle, TrendingDown, Activity } from 'lucide-react';
import StatusBadge from '../components/shared/StatusBadge';
import { cn } from '../utils/cn';
import { useGlobalFilter } from '../context/GlobalFilterContext';

const itemV = { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 } };

const rawHealthData = [
  { key: '1', name: 'Megha Compusoft', city: 'Pune', state: 'Maharashtra', health: 'Active', score: 98, daysSinceBill: 2, outstanding: 500000, revenue: 5000000, lastBill: '14 Jun 2026' },
  { key: '2', name: 'Reliance Digital', city: 'Mumbai', state: 'Maharashtra', health: 'Active', score: 92, daysSinceBill: 5, outstanding: 1200000, revenue: 8500000, lastBill: '11 Jun 2026' },
  { key: '3', name: 'Tata Consulting', city: 'Ahmedabad', state: 'Gujarat', health: 'Active', score: 85, daysSinceBill: 7, outstanding: 850000, revenue: 6200000, lastBill: '09 Jun 2026' },
  { key: '4', name: 'Infosys Ltd', city: 'Bengaluru', state: 'Karnataka', health: 'At Risk', score: 45, daysSinceBill: 42, outstanding: 320000, revenue: 2800000, lastBill: '05 May 2026' },
  { key: '5', name: 'Wipro Tech', city: 'Pune', state: 'Maharashtra', health: 'Active', score: 88, daysSinceBill: 10, outstanding: 678000, revenue: 4800000, lastBill: '06 Jun 2026' },
  { key: '6', name: 'Adani Green', city: 'Ahmedabad', state: 'Gujarat', health: 'At Risk', score: 40, daysSinceBill: 55, outstanding: 950000, revenue: 7200000, lastBill: '22 Apr 2026' },
  { key: '7', name: 'Sun Pharma', city: 'Vadodara', state: 'Gujarat', health: 'Inactive', score: 25, daysSinceBill: 95, outstanding: 150000, revenue: 1100000, lastBill: '13 Mar 2026' },
  { key: '8', name: 'Maruti Suzuki', city: 'Gurgaon', state: 'Haryana', health: 'Lost', score: 10, daysSinceBill: 185, outstanding: 50000, revenue: 400000, lastBill: '13 Dec 2025' },
];

const cols = [
  { title: 'Customer', dataIndex: 'name', key: 'name', className: 'text-text-primary font-medium text-xs' },
  { title: 'City', dataIndex: 'city', key: 'city', responsive: ['md'], className: 'text-text-secondary text-xs' },
  { title: 'Health', dataIndex: 'health', key: 'health',
    render: (h) => <StatusBadge status={h === 'At Risk' ? 'Pending' : h === 'Inactive' ? 'Inactive' : h === 'Lost' ? 'Critical' : 'Active'} />
  },
  { title: 'Score', dataIndex: 'score', key: 'score', sorter: (a, b) => a.score - b.score,
    render: (s) => <Progress percent={s} size="small" strokeColor={s >= 80 ? '#0d7d4a' : s >= 40 ? '#b54708' : '#b91c1c'} format={() => s} /> },
  { title: 'Days Since Bill', dataIndex: 'daysSinceBill', key: 'daysSinceBill', sorter: (a, b) => a.daysSinceBill - b.daysSinceBill, className: 'text-text-secondary text-xs' },
  { title: 'Outstanding', dataIndex: 'outstanding', key: 'outstanding',
    render: (v) => <span className="font-bold text-text-primary">₹{(v/100000).toFixed(1)}L</span> },
  { title: 'Revenue (12M)', dataIndex: 'revenue', key: 'revenue',
    render: (v) => <span className="text-text-secondary">₹{(v/100000).toFixed(1)}L</span> },
];

export default function CustomerHealth() {
  const [activeFilter, setActiveFilter] = useState('all');
  const { scaleFactor } = useGlobalFilter();

  const healthData = useMemo(() => rawHealthData.map(d => ({ ...d, outstanding: d.outstanding * scaleFactor, revenue: d.revenue * scaleFactor })), [scaleFactor]);

  const filteredData = useMemo(() => {
    if (activeFilter === 'all') return healthData;
    return healthData.filter(d => d.health.toLowerCase().replace(' ', '_') === activeFilter);
  }, [healthData, activeFilter]);

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Customer Health</h1>
          <p className="text-xs text-text-tertiary">Customer classification & insights</p>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
        {[
          { icon: Users, label: 'Total', value: 120, iconBg: 'bg-brand-100', iconColor: 'text-brand-600', filterKey: 'all' },
          { icon: CheckCircle, label: 'Active', value: 78, iconBg: 'bg-intent-success-bg', iconColor: 'text-intent-success-text', filterKey: 'active' },
          { icon: AlertTriangle, label: 'At Risk', value: 22, iconBg: 'bg-intent-warning-bg', iconColor: 'text-intent-warning-text', filterKey: 'at_risk' },
          { icon: TrendingDown, label: 'Inactive', value: 12, iconBg: 'bg-surface-secondary', iconColor: 'text-text-tertiary', filterKey: 'inactive' },
          { icon: UserX, label: 'Lost', value: 8, iconBg: 'bg-intent-danger-bg', iconColor: 'text-intent-danger-text', filterKey: 'lost' },
          { icon: Activity, label: 'Avg Health Score', value: '72', iconBg: 'bg-intent-info-bg', iconColor: 'text-intent-info-text', filterKey: null },
        ].map((kpi) => (
          <motion.div key={kpi.label} variants={itemV} initial="initial" animate="animate"
            onClick={() => kpi.filterKey && setActiveFilter(kpi.filterKey)}
            className={cn(
              "card p-4 flex flex-col items-center justify-center text-center transition-all",
              kpi.filterKey && "cursor-pointer hover:-translate-y-1 hover:shadow-md",
              activeFilter === kpi.filterKey && "ring-2 ring-brand-500"
            )}>
            <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center mb-2", kpi.iconBg)}>
              <kpi.icon className={cn("w-4 h-4", kpi.iconColor)} />
            </div>
            <h3 className="text-xl font-bold text-text-primary leading-tight">{kpi.value}</h3>
            <p className="text-[10px] uppercase font-bold tracking-wider text-text-tertiary mt-1">{kpi.label}</p>
          </motion.div>
        ))}
      </div>

      <motion.div variants={itemV} initial="initial" animate="animate" className="card p-5">
        <Tabs activeKey={activeFilter} onChange={setActiveFilter} items={[
          { key: 'all', label: 'All' }, { key: 'active', label: 'Active' }, { key: 'at_risk', label: 'At Risk' },
          { key: 'inactive', label: 'Inactive' }, { key: 'lost', label: 'Lost' },
        ]} />
        <div className="overflow-x-auto custom-scrollbar">
          <Table columns={cols} dataSource={filteredData} pagination={{ pageSize: 10 }} size="middle" className="text-sm" />
        </div>
      </motion.div>
    </motion.div>
  );
}