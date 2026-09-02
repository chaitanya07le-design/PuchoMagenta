import React, { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Table, Tabs, Spin } from 'antd';
import { TrendingUp, Users, MapPin, Building2 } from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import SummaryCard from '../components/shared/SummaryCard';
import { useGlobalFilter } from '../context/GlobalFilterContext';
import { api } from '../utils/api';

const container = { animate: { transition: { staggerChildren: 0.06 } } };
const itemV = { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 } };
const COLORS = ['#c74b63', '#e07a8e', '#edabb5', '#0d7d4a', '#3b82f6', '#8b5cf6'];

const rawSalespersonData = [
  { key: '1', name: 'Rajesh Sharma', revenue: 4800000, customers: 42, avgInvoice: 'Rs.1,14,286', growth: 18.5 },
  { key: '2', name: 'Priya Patel', revenue: 4200000, customers: 38, avgInvoice: 'Rs.1,10,526', growth: 12.3 },
  { key: '3', name: 'Amit Singh', revenue: 3500000, customers: 29, avgInvoice: 'Rs.1,20,690', growth: 8.7 },
  { key: '4', name: 'Sneha Reddy', revenue: 3100000, customers: 25, avgInvoice: 'Rs.1,24,000', growth: -2.1 },
];
const rawBrandTableData = [
  { key: '1', name: 'TechBrand', revenue: 8500000, units: 1420, avgPrice: 'Rs.5,985', growth: 22.4 },
  { key: '2', name: 'GadgetCorp', revenue: 4500000, units: 850, avgPrice: 'Rs.5,294', growth: 14.2 },
];

const GrowthTag = ({ value }) => value == null
  ? <span className="text-xs text-text-tertiary">-</span>
  : <span className={`badge ${value >= 0 ? 'badge-success' : 'badge-danger'}`}>{value >= 0 ? '+' : ''}{value}%</span>;

function formatCurrency(val) {
  if (!val && val !== 0) return '-';
  if (val >= 10000000) return `Rs.${(val / 10000000).toFixed(2)}Cr`;
  if (val >= 100000) return `Rs.${(val / 100000).toFixed(1)}L`;
  if (val >= 1000) return `Rs.${(val / 1000).toFixed(0)}K`;
  return `Rs.${val}`;
}

const salespersonCols = [
  { title: 'Salesperson', dataIndex: 'name', key: 'name' },
  { title: 'Revenue', dataIndex: 'revenue', key: 'revenue', sorter: (a, b) => a.revenue - b.revenue, render: (v) => <span className="font-bold">{formatCurrency(v)}</span> },
  { title: 'Customers', dataIndex: 'customers', key: 'customers' },
  { title: 'Avg Invoice', dataIndex: 'avgInvoice', key: 'avgInvoice' },
  { title: 'Growth', dataIndex: 'growth', key: 'growth', render: (v) => <GrowthTag value={v} /> },
];
const stateCols = [
  { title: 'State', dataIndex: 'name', key: 'name' },
  { title: 'Revenue', dataIndex: 'revenue', key: 'revenue', sorter: (a, b) => a.revenue - b.revenue, render: (v) => <span className="font-bold">{formatCurrency(v)}</span> },
  { title: 'Customers', dataIndex: 'customers', key: 'customers' },
  { title: 'Avg Invoice', dataIndex: 'avgInvoice', key: 'avgInvoice' },
  { title: 'Growth', dataIndex: 'growth', key: 'growth', render: (v) => <GrowthTag value={v} /> },
];
const brandCols = [
  { title: 'Brand', dataIndex: 'name', key: 'name' },
  { title: 'Revenue', dataIndex: 'revenue', key: 'revenue', render: (v) => <span className="font-bold">{formatCurrency(v)}</span> },
  { title: 'Units Sold', dataIndex: 'units', key: 'units' },
  { title: 'Growth', dataIndex: 'growth', key: 'growth', render: (v) => <GrowthTag value={v} /> },
];
const categoryCols = [
  { title: 'HSN Code', dataIndex: 'name', key: 'name' },
  { title: 'Revenue', dataIndex: 'revenue', key: 'revenue', sorter: (a, b) => a.revenue - b.revenue, render: (v) => <span className="font-bold">{formatCurrency(v)}</span> },
  { title: 'Growth', dataIndex: 'growth', key: 'growth', render: (v) => <GrowthTag value={v} /> },
];

export default function SalesIntelligence() {
  const [pivot, setPivot] = useState('state');
  const [liveData, setLiveData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { scaleFactor } = useGlobalFilter();

  useEffect(() => {
    setLoading(true);
    api.sales.intelligence()
      .then(data => setLiveData(data))
      .catch(err => { console.warn('[SalesIntelligence]', err.message); setLiveData(null); })
      .finally(() => setLoading(false));
  }, []);

  const isLive = liveData?.source === 'live';
  const sourceLabel = loading ? 'Loading Tally data...' : isLive ? 'Live Tally data' : 'Demo data';

  const kpiData = useMemo(() => {
    if (liveData?.kpis) {
      const k = liveData.kpis;
      return [
        { icon: TrendingUp, label: 'Total Revenue', value: formatCurrency(k.totalRevenue), color: 'brand' },
        { icon: Users, label: 'Total Customers', value: k.totalCustomers.toLocaleString(), color: 'blue' },
        { icon: MapPin, label: 'Avg Order Value', value: formatCurrency(k.avgOrderValue), color: 'indigo' },
        { icon: Building2, label: 'Net Margin', value: k.overallMarginPct != null ? k.overallMarginPct + '%' : '-', color: 'green' },
      ];
    }
    return [
      { icon: TrendingUp, label: 'Total Revenue', value: '-', color: 'brand' },
      { icon: Users, label: 'Total Customers', value: '-', color: 'blue' },
      { icon: MapPin, label: 'Avg Order Value', value: '-', color: 'indigo' },
      { icon: Building2, label: 'Net Margin', value: '-', color: 'green' },
    ];
  }, [liveData]);

  const trendData = useMemo(() => {
    if (liveData?.monthlyTrend?.length > 0) {
      return liveData.monthlyTrend.map(m => ({
        month: m.month, revenue: Math.round(m.revenue / 100000), expense: Math.round(m.expense / 100000),
      }));
    }
    return [
      { month: 'Apr', revenue: 38, expense: 22 }, { month: 'May', revenue: 45, expense: 27 },
      { month: 'Jun', revenue: 52, expense: 31 }, { month: 'Jul', revenue: 48, expense: 29 },
      { month: 'Aug', revenue: 61, expense: 36 }, { month: 'Sep', revenue: 55, expense: 34 },
      { month: 'Oct', revenue: 67, expense: 40 }, { month: 'Nov', revenue: 72, expense: 43 },
      { month: 'Dec', revenue: 58, expense: 35 }, { month: 'Jan', revenue: 64, expense: 38 },
      { month: 'Feb', revenue: 78, expense: 46 }, { month: 'Mar', revenue: 82, expense: 49 },
    ];
  }, [liveData]);

  const stateDistribution = useMemo(() => {
    if (liveData?.stateDistribution?.length > 0) return liveData.stateDistribution;
    return [
      { name: 'Maharashtra', value: 45 }, { name: 'Gujarat', value: 22 },
      { name: 'Karnataka', value: 15 }, { name: 'Delhi', value: 10 },
      { name: 'Tamil Nadu', value: 5 }, { name: 'Haryana', value: 3 },
    ];
  }, [liveData]);

  const stateTableData = useMemo(() => liveData?.stateTableData || [], [liveData]);
  const categoryTableData = useMemo(() => liveData?.categoryTableData || [], [liveData]);

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Sales Intelligence</h1>
          <p className="text-xs text-text-tertiary">{sourceLabel} · Multi-dimensional sales analytics</p>
        </div>
      </div>

      <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6" variants={container} initial="initial" animate="animate">
        {kpiData.map((kpi) => (
          <motion.div key={kpi.label} variants={itemV}>
            <SummaryCard title={kpi.label} value={loading ? '...' : kpi.value} icon={kpi.icon} color={kpi.color} />
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <div className="card lg:col-span-2 p-5 flex flex-col">
          <h3 className="text-[13px] font-bold uppercase tracking-wider text-text-secondary mb-4">
            Revenue Trend (Rs. Lakhs) {isLive ? '· Live Tally' : '· Demo'}
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={trendData}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c74b63" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#c74b63" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#eaecf0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8b8f97' }} axisLine={false} tickLine={false} dy={10} />
              <YAxis tick={{ fontSize: 11, fill: '#8b8f97' }} axisLine={false} tickLine={false} dx={-10} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Area type="monotone" dataKey="revenue" stroke="#c74b63" strokeWidth={2.5} fill="url(#revGrad)" name="Revenue (Rs.L)" activeDot={{ r: 6, strokeWidth: 2, fill: '#fff' }} />
              <Area type="monotone" dataKey="expense" stroke="#0d7d4a" strokeWidth={2} fill="none" name="Expense (Rs.L)" activeDot={{ r: 6, strokeWidth: 2, fill: '#fff' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5 flex flex-col">
          <h3 className="text-[13px] font-bold uppercase tracking-wider text-text-secondary mb-4">
            State Distribution {isLive ? '· Live' : '· Demo'}
          </h3>
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={stateDistribution} dataKey="value" cx="50%" cy="50%" outerRadius={80}
                  labelLine={false}
                  label={({ percent }) => percent > 0.05 ? (percent * 100).toFixed(0) + '%' : ''}>
                  {stateDistribution.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {stateDistribution.slice(0, 4).map((d, i) => (
              <div key={d.name} className="flex items-center gap-2 text-[11px] text-text-secondary">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: COLORS[i] }} />
                <span className="truncate">{d.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="card p-5">
        <Tabs activeKey={pivot} onChange={setPivot} className="mb-4" items={[
          { key: 'state', label: isLive ? 'State Wise (Live)' : 'State Wise' },
          { key: 'category', label: isLive ? 'HSN Wise (Live)' : 'HSN Wise' },
          { key: 'salesperson', label: isLive && liveData?.salesPersonTableData?.length > 0 ? 'Salesperson (Live)' : 'Salesperson (Demo)' },
          { key: 'brand', label: 'Brand (Demo)' },
        ]} />
        {loading ? (
          <div className="flex justify-center py-10"><Spin size="large" /></div>
        ) : (
          <div className="overflow-x-auto custom-scrollbar">
            <Table
              columns={pivot === 'state' ? stateCols : pivot === 'category' ? categoryCols : pivot === 'salesperson' ? salespersonCols : brandCols}
              dataSource={pivot === 'state' ? stateTableData : pivot === 'category' ? categoryTableData : pivot === 'salesperson' ? (liveData?.salesPersonTableData?.length > 0 ? liveData.salesPersonTableData : rawSalespersonData) : rawBrandTableData}
              pagination={{ pageSize: 10 }}
              size="middle"
              className="text-sm"
            />
          </div>
        )}
      </div>
    </motion.div>
  );
}
