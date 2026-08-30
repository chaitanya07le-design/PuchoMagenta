import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Tabs, Table } from 'antd';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, DollarSign, Loader2 } from 'lucide-react';
import SummaryCard from '../components/shared/SummaryCard';
import { useGlobalFilter } from '../context/GlobalFilterContext';
import { api } from '../utils/api';

export default function TrendLab() {
  const [period, setPeriod] = useState('monthly');
  const { scaleFactor } = useGlobalFilter();

  const [rawMonthly, setRawMonthly] = useState([]);
  const [rawQuarterly, setRawQuarterly] = useState([]);
  const [rawYearly, setRawYearly] = useState([]);
  const [summary, setSummary] = useState({ yoy: '0%', cagr: '0%', customerGrowth: '0%' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTrends = async () => {
      try {
        const res = await api.sales.trendLabLive();
        if (res) {
          if (res.monthly) setRawMonthly(res.monthly);
          if (res.quarterly) setRawQuarterly(res.quarterly);
          if (res.yearly) setRawYearly(res.yearly);
          if (res.summary) setSummary(res.summary);
        }
      } catch (err) {
        console.error('Failed to fetch trend lab data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchTrends();
  }, []);

  const monthly = useMemo(() => rawMonthly.map((d, i) => ({ ...d, key: i, revenue: d.revenue * scaleFactor, customers: Math.round(d.customers * scaleFactor) })), [rawMonthly, scaleFactor]);
  const quarterly = useMemo(() => rawQuarterly.map((d, i) => ({ ...d, key: i, revenue: d.revenue * scaleFactor, customers: Math.round(d.customers * scaleFactor) })), [rawQuarterly, scaleFactor]);
  const yearly = useMemo(() => rawYearly.map((d, i) => ({ ...d, key: i, revenue: d.revenue * scaleFactor, customers: Math.round(d.customers * scaleFactor) })), [rawYearly, scaleFactor]);

  const activeData = period === 'yearly' ? yearly : period === 'quarterly' ? quarterly : monthly;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
      </div>
    );
  }

  const tableCols = [
    { title: period === 'yearly' ? 'Year' : period === 'quarterly' ? 'Quarter' : 'Month', dataIndex: period === 'yearly' ? 'year' : period === 'quarterly' ? 'q' : 'month', key: 'period', className: 'text-text-primary font-medium text-xs' },
    { title: 'Revenue', dataIndex: 'revenue', key: 'revenue', render: (v) => <span className="font-bold text-text-primary">₹{(v).toFixed(1)}L</span> },
    { title: 'Customers', dataIndex: 'customers', key: 'customers', className: 'text-text-secondary text-xs' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Trend Lab</h1>
          <p className="text-xs text-text-tertiary">Monthly, quarterly & yearly trends</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {[
          { icon: TrendingUp, label: 'YoY Growth', value: summary.yoy, color: 'green' },
          { icon: DollarSign, label: 'CAGR (3Y)', value: summary.cagr, color: 'brand' },
          { icon: Users, label: 'Customer Growth', value: summary.customerGrowth, color: 'blue' },
        ].map((k) => (
          <motion.div key={k.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <SummaryCard title={k.label} value={k.value} icon={k.icon} color={k.color} />
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-6">
        <motion.div className="card p-5 lg:col-span-2"
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3">
            <h3 className="text-base font-bold text-text-primary">Revenue Trends</h3>
            <Tabs size="small" activeKey={period} onChange={setPeriod} items={[
              { key: 'monthly', label: 'Monthly' },
              { key: 'quarterly', label: 'Quarterly' },
              { key: 'yearly', label: 'Yearly' },
            ]} />
          </div>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={activeData}>
              <defs>
                <linearGradient id="trendGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#B0707C" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#B0707C" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f1f4" vertical={false} />
              {period === 'yearly' ? (
                <XAxis dataKey="year" tick={{ fontSize: 11, fill: '#888888' }} tickLine={false} axisLine={false} />
              ) : period === 'quarterly' ? (
                <XAxis dataKey="q" tick={{ fontSize: 11, fill: '#888888' }} tickLine={false} axisLine={false} />
              ) : (
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#888888' }} tickLine={false} axisLine={false} />
              )}
              <YAxis tick={{ fontSize: 11, fill: '#888888' }} tickLine={false} axisLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} />
              <Area type="monotone" dataKey="revenue" stroke="#B0707C" strokeWidth={3} fill="url(#trendGrad)" name="Revenue (₹L)" activeDot={{ r: 6, strokeWidth: 2, fill: '#fff' }} />
              {period === 'monthly' && <Area type="monotone" dataKey="customers" stroke="#3b82f6" strokeWidth={2} fill="none" name="New Customers" activeDot={{ r: 6, strokeWidth: 2, fill: '#fff' }} />}
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div className="card p-5 flex flex-col"
          initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <h3 className="text-base font-bold text-text-primary mb-4">Data View</h3>
          <div className="flex-1 overflow-x-auto custom-scrollbar">
            <Table 
              columns={tableCols} 
              dataSource={activeData} 
              pagination={false} 
              size="small" 
              className="text-sm" 
              scroll={{ y: 320 }}
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}