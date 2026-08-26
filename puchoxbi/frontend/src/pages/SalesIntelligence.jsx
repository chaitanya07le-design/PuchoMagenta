import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Table, Tabs, Select } from 'antd';
import { TrendingUp, Users, MapPin, Building2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import SummaryCard from '../components/shared/SummaryCard';
import { useGlobalFilter } from '../context/GlobalFilterContext';

const container = { animate: { transition: { staggerChildren: 0.06 } } };
const itemV = { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 } };

const rawMonthlyTrend = [
  { month: 'Jan', revenue: 45, margin: 28 }, { month: 'Feb', revenue: 52, margin: 32 },
  { month: 'Mar', revenue: 48, margin: 30 }, { month: 'Apr', revenue: 61, margin: 38 },
  { month: 'May', revenue: 55, margin: 35 }, { month: 'Jun', revenue: 67, margin: 42 },
  { month: 'Jul', revenue: 72, margin: 45 }, { month: 'Aug', revenue: 58, margin: 36 },
  { month: 'Sep', revenue: 64, margin: 40 }, { month: 'Oct', revenue: 78, margin: 48 },
  { month: 'Nov', revenue: 82, margin: 51 }, { month: 'Dec', revenue: 95, margin: 59 },
];

const rawQuarterlyTrend = [
  { month: 'Q1', revenue: 145, margin: 90 }, { month: 'Q2', revenue: 183, margin: 115 },
  { month: 'Q3', revenue: 194, margin: 121 }, { month: 'Q4', revenue: 255, margin: 158 },
];

const stateData = [
  { name: 'Maharashtra', value: 45 }, { name: 'Gujarat', value: 22 },
  { name: 'Karnataka', value: 15 }, { name: 'Delhi', value: 10 },
  { name: 'Tamil Nadu', value: 5 }, { name: 'Haryana', value: 3 },
];

const brandData = [
  { name: 'TechBrand', value: 48 }, { name: 'GadgetCorp', value: 25 },
  { name: 'FurniPro', value: 15 }, { name: 'NetBrand', value: 12 },
];

const COLORS = ['#c74b63', '#e07a8e', '#edabb5', '#0d7d4a', '#3b82f6', '#8b5cf6'];

const GrowthTag = ({ value }) => (
  <span className={`badge ${value >= 0 ? 'badge-success' : 'badge-danger'}`}>
    {value >= 0 ? '+' : ''}{value}%
  </span>
);

const salespersonCols = [
  { title: 'Salesperson', dataIndex: 'name', key: 'name', className: 'text-text-primary font-medium text-xs' },
  { title: 'Revenue', dataIndex: 'revenue', key: 'revenue', sorter: (a, b) => parseFloat(a.revenue) - parseFloat(b.revenue),
    render: (v) => <span className="font-bold text-text-primary">₹{(v/1000).toFixed(0)}K</span> },
  { title: 'Customers', dataIndex: 'customers', key: 'customers', className: 'text-text-secondary text-xs' },
  { title: 'Avg Invoice', dataIndex: 'avgInvoice', key: 'avgInvoice', className: 'text-text-secondary text-xs' },
  { title: 'Growth', dataIndex: 'growth', key: 'growth', render: (v) => <GrowthTag value={v} /> },
];

const rawSalespersonData = [
  { key: '1', name: 'Rajesh Sharma', revenue: 4800000, customers: 42, avgInvoice: '₹1,14,286', growth: 18.5 },
  { key: '2', name: 'Priya Patel', revenue: 4200000, customers: 38, avgInvoice: '₹1,10,526', growth: 12.3 },
  { key: '3', name: 'Amit Singh', revenue: 3500000, customers: 29, avgInvoice: '₹1,20,690', growth: 8.7 },
  { key: '4', name: 'Sneha Reddy', revenue: 3100000, customers: 25, avgInvoice: '₹1,24,000', growth: -2.1 },
  { key: '5', name: 'Vikram Malhotra', revenue: 2900000, customers: 22, avgInvoice: '₹1,31,818', growth: 5.4 },
];

const stateCols = [
  { title: 'State', dataIndex: 'name', key: 'name', className: 'text-text-primary font-medium text-xs' },
  { title: 'Revenue', dataIndex: 'revenue', key: 'revenue', sorter: (a, b) => parseFloat(a.revenue) - parseFloat(b.revenue), render: (v) => <span className="font-bold text-text-primary">₹{(v/1000).toFixed(0)}K</span> },
  { title: 'Customers', dataIndex: 'customers', key: 'customers', className: 'text-text-secondary text-xs' },
  { title: 'Avg Invoice', dataIndex: 'avgInvoice', key: 'avgInvoice', className: 'text-text-secondary text-xs' },
  { title: 'Growth', dataIndex: 'growth', key: 'growth', render: (v) => <GrowthTag value={v} /> },
];

const rawStateTableData = [
  { key: '1', name: 'Maharashtra', revenue: 5500000, customers: 120, avgInvoice: '₹45,833', growth: 12.5 },
  { key: '2', name: 'Gujarat', revenue: 4200000, customers: 85, avgInvoice: '₹49,411', growth: 8.2 },
  { key: '3', name: 'Karnataka', revenue: 3100000, customers: 60, avgInvoice: '₹51,666', growth: 15.4 },
  { key: '4', name: 'Delhi', revenue: 2800000, customers: 45, avgInvoice: '₹62,222', growth: -3.1 },
  { key: '5', name: 'Tamil Nadu', revenue: 1900000, customers: 30, avgInvoice: '₹63,333', growth: 5.8 },
];

const brandCols = [
  { title: 'Brand', dataIndex: 'name', key: 'name', className: 'text-text-primary font-medium text-xs' },
  { title: 'Revenue', dataIndex: 'revenue', key: 'revenue', sorter: (a, b) => parseFloat(a.revenue) - parseFloat(b.revenue), render: (v) => <span className="font-bold text-text-primary">₹{(v/1000).toFixed(0)}K</span> },
  { title: 'Units Sold', dataIndex: 'units', key: 'units', className: 'text-text-secondary text-xs' },
  { title: 'Avg Price', dataIndex: 'avgPrice', key: 'avgPrice', className: 'text-text-secondary text-xs' },
  { title: 'Growth', dataIndex: 'growth', key: 'growth', render: (v) => <GrowthTag value={v} /> },
];

const rawBrandTableData = [
  { key: '1', name: 'TechBrand', revenue: 8500000, units: 1420, avgPrice: '₹5,985', growth: 22.4 },
  { key: '2', name: 'GadgetCorp', revenue: 4500000, units: 850, avgPrice: '₹5,294', growth: 14.2 },
  { key: '3', name: 'FurniPro', revenue: 3200000, units: 420, avgPrice: '₹7,619', growth: 5.6 },
  { key: '4', name: 'NetBrand', revenue: 2300000, units: 310, avgPrice: '₹7,419', growth: -1.2 },
];

const categoryCols = [
  { title: 'Category', dataIndex: 'name', key: 'name', className: 'text-text-primary font-medium text-xs' },
  { title: 'Revenue', dataIndex: 'revenue', key: 'revenue', sorter: (a, b) => parseFloat(a.revenue) - parseFloat(b.revenue), render: (v) => <span className="font-bold text-text-primary">₹{(v/1000).toFixed(0)}K</span> },
  { title: 'SKUs', dataIndex: 'skus', key: 'skus', className: 'text-text-secondary text-xs' },
  { title: 'Margin', dataIndex: 'margin', key: 'margin', render: (v) => <span className="text-intent-success-text font-medium text-xs">{v}%</span> },
  { title: 'Growth', dataIndex: 'growth', key: 'growth', render: (v) => <GrowthTag value={v} /> },
];

const rawCategoryTableData = [
  { key: '1', name: 'Electronics', revenue: 9200000, skus: 145, margin: 28, growth: 18.5 },
  { key: '2', name: 'Accessories', revenue: 3800000, skus: 320, margin: 42, growth: 12.1 },
  { key: '3', name: 'Furniture', revenue: 3200000, skus: 85, margin: 35, growth: 6.4 },
  { key: '4', name: 'Networking', revenue: 2300000, skus: 42, margin: 22, growth: -2.5 },
];

export default function SalesIntelligence() {
  const [pivot, setPivot] = useState('salesperson');
  const [chartPeriod, setChartPeriod] = useState('monthly');
  const [tablePeriod, setTablePeriod] = useState('all');
  const { scaleFactor } = useGlobalFilter();

  const applyTablePeriod = (val) => {
    if (tablePeriod === 'all') return val;
    if (tablePeriod === 'mt') return val * 0.3; // mock filtering for this month
    if (tablePeriod === 'q') return val * 0.6; // mock filtering for this quarter
    return val;
  };

  const salespersonData = useMemo(() => rawSalespersonData.map(d => ({ ...d, revenue: applyTablePeriod(d.revenue * scaleFactor), customers: Math.round(applyTablePeriod(d.customers)) })), [scaleFactor, tablePeriod]);
  const stateTableData = useMemo(() => rawStateTableData.map(d => ({ ...d, revenue: applyTablePeriod(d.revenue * scaleFactor), customers: Math.round(applyTablePeriod(d.customers)) })), [scaleFactor, tablePeriod]);
  const brandTableData = useMemo(() => rawBrandTableData.map(d => ({ ...d, revenue: applyTablePeriod(d.revenue * scaleFactor), units: Math.round(applyTablePeriod(d.units)) })), [scaleFactor, tablePeriod]);
  const categoryTableData = useMemo(() => rawCategoryTableData.map(d => ({ ...d, revenue: applyTablePeriod(d.revenue * scaleFactor), skus: Math.round(applyTablePeriod(d.skus)) })), [scaleFactor, tablePeriod]);
  const monthlyTrend = useMemo(() => rawMonthlyTrend.map(d => ({ ...d, revenue: d.revenue * scaleFactor, margin: d.margin * scaleFactor })), [scaleFactor]);
  const quarterlyTrend = useMemo(() => rawQuarterlyTrend.map(d => ({ ...d, revenue: d.revenue * scaleFactor, margin: d.margin * scaleFactor })), [scaleFactor]);

  // KPIs
  const totalRevenue = salespersonData.reduce((sum, item) => sum + item.revenue, 0);
  const totalCustomers = salespersonData.reduce((sum, item) => sum + item.customers, 0);
  const avgOrderValue = totalCustomers > 0 ? totalRevenue / totalCustomers : 0;

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Sales Intelligence</h1>
          <p className="text-xs text-text-tertiary">Multi-dimensional sales analytics</p>
        </div>
      </div>

      <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6" variants={container} initial="initial" animate="animate">
        {[
          { icon: TrendingUp, label: 'Total Revenue', value: `₹${(totalRevenue/10000000).toFixed(2)}Cr`, change: 22.5, color: 'brand' },
          { icon: Users, label: 'Total Customers', value: totalCustomers.toLocaleString(), change: 8.3, color: 'blue' },
          { icon: MapPin, label: 'Avg Order Value', value: `₹${Math.round(avgOrderValue).toLocaleString()}`, change: 5.1, color: 'indigo' },
          { icon: Building2, label: 'Growth Rate', value: '18.5%', change: 3.2, color: 'green' },
        ].map((kpi) => (
          <motion.div key={kpi.label} variants={itemV}>
            <SummaryCard title={kpi.label} value={kpi.value} trend={kpi.change} icon={kpi.icon} color={kpi.color} />
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <div className="card lg:col-span-2 p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-[13px] font-bold uppercase tracking-wider text-text-secondary">Revenue Trend (12M)</h3>
            <Select value={chartPeriod} onChange={setChartPeriod} size="small" style={{ width: 100 }}
              options={[{ value: 'monthly', label: 'Monthly' }, { value: 'quarterly', label: 'Quarterly' }]} />
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={chartPeriod === 'quarterly' ? quarterlyTrend : monthlyTrend}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c74b63" stopOpacity={0.15} />
                  <stop offset="100%" stopColor="#c74b63" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#eaecf0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#8b8f97' }} axisLine={false} tickLine={false} dy={10} />
              <YAxis tick={{ fontSize: 11, fill: '#8b8f97' }} axisLine={false} tickLine={false} dx={-10} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#c74b63" strokeWidth={2.5} fill="url(#revGrad)" name="Revenue (₹L)" activeDot={{ r: 6, strokeWidth: 2, fill: '#fff' }} />
              <Area type="monotone" dataKey="margin" stroke="#0d7d4a" strokeWidth={2} fill="none" name="Margin (₹L)" activeDot={{ r: 6, strokeWidth: 2, fill: '#fff' }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="card p-5 flex flex-col">
          <h3 className="text-[13px] font-bold uppercase tracking-wider text-text-secondary mb-4">State Distribution</h3>
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={stateData} dataKey="value" cx="50%" cy="50%" outerRadius={80} 
                  labelLine={false}
                  label={({ name, percent }) => percent > 0.05 ? `${(percent*100).toFixed(0)}%` : ''}>
                  {stateData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="grid grid-cols-2 gap-2 mt-2">
            {stateData.slice(0, 4).map((d, i) => (
              <div key={d.name} className="flex items-center gap-2 text-[11px] text-text-secondary">
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: COLORS[i] }} />
                <span className="truncate">{d.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-5 mb-6">
        <div className="card lg:col-span-3 p-5">
          <div className="flex items-center justify-between mb-4">
            <Tabs activeKey={pivot} onChange={setPivot} items={[
              { key: 'salesperson', label: 'Salesperson Wise' },
              { key: 'state', label: 'State Wise' },
              { key: 'brand', label: 'Brand Wise' },
              { key: 'category', label: 'Category Wise' },
            ]} />
            <Select value={tablePeriod} onChange={setTablePeriod} size="small" style={{ width: 140 }}
              options={[{ value: 'all', label: 'All Periods' }, { value: 'mt', label: 'This Month' }, { value: 'q', label: 'This Quarter' }]} />
          </div>
          <div className="overflow-x-auto custom-scrollbar">
            <Table 
              columns={pivot === 'salesperson' ? salespersonCols : pivot === 'state' ? stateCols : pivot === 'brand' ? brandCols : categoryCols} 
              dataSource={pivot === 'salesperson' ? salespersonData : pivot === 'state' ? stateTableData : pivot === 'brand' ? brandTableData : categoryTableData} 
              pagination={false} 
              size="middle"
              className="text-sm"
            />
          </div>
        </div>

        <div className="card p-5">
          <h3 className="text-[13px] font-bold uppercase tracking-wider text-text-secondary mb-4">Brand Split</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={brandData} dataKey="value" cx="50%" cy="50%" innerRadius={45} outerRadius={75} stroke="none">
                {brandData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {brandData.map((d, i) => (
              <div key={d.name} className="flex items-center justify-between text-xs text-text-secondary">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: COLORS[i] }} />
                  {d.name}
                </span>
                <strong className="text-text-primary">{d.value}%</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}