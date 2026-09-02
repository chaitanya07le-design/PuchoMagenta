import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { DollarSign, CheckCircle, AlertCircle, Clock, Users, ChevronRight, Target } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { useGlobalFilter } from '../context/GlobalFilterContext';
import { api } from '../utils/api';
import SummaryCard from '../components/shared/SummaryCard';
import StatusBadge from '../components/shared/StatusBadge';

const container = { animate: { transition: { staggerChildren: 0.06 } } };
const itemV = { initial: { opacity: 0, y: 16, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 400, damping: 30 } } };

const MOCK_KPIS = [
  { icon: DollarSign, label: "Today's Sales", value: '₹12,45,000', change: 18.2, color: 'brand' },
  { icon: Target, label: 'Collection Target', value: '₹8,20,000', change: -2.4, color: 'blue' },
  { icon: CheckCircle, label: 'Collected Today', value: '₹5,68,000', change: 12.8, color: 'green' },
  { icon: AlertCircle, label: 'Pending Follow-ups', value: '47', color: 'amber' },
  { icon: Clock, label: 'Dispatch Due', value: '12', color: 'red' },
  { icon: Users, label: 'Open Tasks', value: '89', color: 'brand' },
];

const MOCK_TIMELINE = [
  { time: '08:00', tasks: 4, collections: 120000 },
  { time: '09:00', tasks: 8, collections: 350000 },
  { time: '10:00', tasks: 12, collections: 580000 },
  { time: '11:00', tasks: 9, collections: 450000 },
  { time: '12:00', tasks: 6, collections: 820000 },
  { time: '13:00', tasks: 3, collections: 280000 },
  { time: '14:00', tasks: 7, collections: 650000 },
  { time: '15:00', tasks: 11, collections: 920000 },
  { time: '16:00', tasks: 5, collections: 430000 },
];

const MOCK_FUNNEL = [
  { name: 'Due Today', value: 820000, fill: '#c74b63' },
  { name: 'Contacted', value: 650000, fill: '#e07a8e' },
  { name: 'Promised', value: 480000, fill: '#edabb5' },
  { name: 'Collected', value: 568000, fill: '#0d7d4a' },
];

const MOCK_TEAM = [
  { name: 'Rajesh', tasks: 18, completed: 14 },
  { name: 'Priya', tasks: 15, completed: 13 },
  { name: 'Amit', tasks: 22, completed: 16 },
  { name: 'Sneha', tasks: 12, completed: 11 },
  { name: 'Vikram', tasks: 20, completed: 15 },
];

const MOCK_EXPECTED = [
  { cust: 'Megha Compusoft', amount: '₹4,20,000', prob: 'High', days: 'Due Today' },
  { cust: 'Tata Consulting', amount: '₹1,80,000', prob: 'Medium', days: '3 days overdue' },
  { cust: 'Infosys Ltd', amount: '₹95,000', prob: 'Low', days: '15 days overdue' },
  { cust: 'HDFC Bank', amount: '₹6,50,000', prob: 'High', days: 'Due Today' },
  { cust: 'Sun Pharma', amount: '₹1,20,000', prob: 'Low', days: '45 days overdue' },
];

const COLORS = ['#c74b63', '#e07a8e', '#edabb5', '#0d7d4a'];

function formatCurrency(val) {
  if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)}Cr`;
  if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
  if (val >= 1000) return `₹${(val / 1000).toFixed(0)}K`;
  return `₹${val}`;
}

export default function MissionControl() {
  const [loading, setLoading] = useState(true);
  const [liveData, setLiveData] = useState(null);
  const [syncStatus, setSyncStatus] = useState(null);
  const navigate = useNavigate();
  const { scaleFactor, selectedDays } = useGlobalFilter();

  // Fetch live Tally data first, fall back to database
  useEffect(() => {
    setLoading(true);
    api.dashboard.overviewLive()
      .then(data => {
        setLiveData(data);
        setSyncStatus(data.syncStatus);
      })
      .catch(() => {
        console.warn('[MissionControl] Live Tally unavailable, falling back to database');
        return api.dashboard.overview().then(data => {
          setLiveData(data);
          setSyncStatus(data.syncStatus);
        });
      })
      .catch(err => {
        console.warn('[MissionControl] All APIs unavailable, using mock data:', err.message);
        setLiveData(null);
        setSyncStatus(null);
      })
      .finally(() => setLoading(false));
  }, []);

  // Build KPIs from live data or fall back to mocks
  const kpis = useMemo(() => {
    if (!liveData || !liveData.kpis) return MOCK_KPIS;

    const k = liveData.kpis;
    const hasData = k.todaySales > 0 || k.isTotalSales || k.collectedToday > 0 || k.isTotalCollected || k.pendingFollowups > 0 || k.dispatchDue > 0 || k.openTasks > 0;

    if (!hasData) return MOCK_KPIS;

    return [
      { icon: DollarSign, label: k.isTotalSales ? 'Total Sales' : "Today's Sales", value: formatCurrency(k.todaySales), change: null, color: 'brand', live: true, isTotal: k.isTotalSales },
      { icon: Target, label: 'Collection Target', value: formatCurrency(k.collectionTarget), change: null, color: 'blue', live: true },
      { icon: CheckCircle, label: k.isTotalCollected ? 'Total Collected' : 'Collected Today', value: formatCurrency(k.collectedToday), change: null, color: 'green', live: true, isTotal: k.isTotalCollected },
      { icon: AlertCircle, label: 'Pending Follow-ups', value: k.pendingFollowups.toString(), color: 'amber', live: true },
      { icon: Clock, label: 'Dispatch Due', value: k.dispatchDue.toString(), color: 'red', live: true },
      { icon: Users, label: 'Open Tasks', value: k.openTasks.toString(), color: 'brand', live: true },
    ];
  }, [liveData]);

  const scaledKpis = useMemo(() => {
    return kpis.map(k => {
      if (k.live) {
        let label = k.label;
        if (selectedDays > 1) {
          label = label.replace("Today's", "Period").replace("Today", "This Period");
        }
        const suffix = k.isTotal ? ' (Total)' : '';
        return { ...k, value: k.value, label: label + suffix };
      }
      let scaledValue = k.value;
      if (k.value.includes('₹')) {
        const num = parseInt(k.value.replace(/[^0-9]/g, ''), 10);
        scaledValue = '₹' + Math.round(num * scaleFactor).toLocaleString('en-IN');
      } else {
        const num = parseInt(k.value.replace(/[^0-9]/g, ''), 10);
        scaledValue = Math.round(num * scaleFactor).toString();
      }
      let label = k.label;
      if (selectedDays > 1) {
        label = label.replace("Today's", "Period").replace("Today", "This Period");
      }
      const suffix = k.isTotal ? ' (Total)' : '';
      return { ...k, value: scaledValue, label: label + suffix };
    });
  }, [kpis, scaleFactor, selectedDays]);

  const timelineData = MOCK_TIMELINE;
  const teamPerf = MOCK_TEAM;

  // Use live funnel data from Tally if available, else fall back to mock
  const funnelData = useMemo(() => {
    if (liveData?.funnel && liveData.funnel.length > 0) return liveData.funnel;
    return MOCK_FUNNEL;
  }, [liveData]);

  const scaledTimeline = useMemo(() => timelineData.map(t => ({
    ...t,
    tasks: Math.round(t.tasks * scaleFactor),
    collections: Math.round(t.collections * scaleFactor)
  })), [scaleFactor]);

  const scaledFunnel = useMemo(() => funnelData.map(f => ({
    ...f,
    value: Math.round(f.value * scaleFactor)
  })), [scaleFactor]);

  const scaledTeamPerf = useMemo(() => teamPerf.map(t => ({
    ...t,
    tasks: Math.max(1, Math.round(t.tasks * scaleFactor)),
    completed: Math.max(0, Math.round(t.completed * scaleFactor))
  })), [scaleFactor]);

  const expectedCollections = useMemo(() => {
    if (liveData && liveData.expectedCollections && liveData.expectedCollections.length > 0) {
      return liveData.expectedCollections.map(ec => {
        const prob = ec.overdueDays > 15 ? 'Low' : ec.overdueDays > 0 ? 'Medium' : 'High';
        const days = ec.overdueDays > 0 ? `${ec.overdueDays} days overdue` : 'Due Today';
        return { cust: ec.customer, amount: formatCurrency(ec.amount), prob, days };
      });
    }
    return MOCK_EXPECTED;
  }, [liveData]);

  const source = liveData?.source;
  const hasLiveKpis = liveData && liveData.kpis && (
    liveData.kpis.todaySales > 0 || liveData.kpis.isTotalSales ||
    liveData.kpis.collectedToday > 0 || liveData.kpis.pendingFollowups > 0 || liveData.kpis.openTasks > 0
  );
  const sourceLabel = !hasLiveKpis ? 'Demo data' : source === 'live' ? 'Live Tally data' : 'Database data';

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Dashboard</h1>
          <p className="text-xs text-text-tertiary">
            {sourceLabel}
            {syncStatus && (
              <span className="ml-2 inline-flex items-center gap-1">
                <span className={`w-1.5 h-1.5 rounded-full ${syncStatus.status === 'completed' ? 'bg-green-500' : 'bg-red-500'}`} />
                <span className="text-intent-success-text">Last sync: {syncStatus.completed_at ? new Date(syncStatus.completed_at).toLocaleTimeString() : 'pending'}</span>
              </span>
            )}
          </p>
        </div>
      </div>

      <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 mb-6" variants={container} initial="initial" animate="animate">
        {scaledKpis.map((kpi, idx) => (
          <motion.div key={kpi.label} variants={itemV} className="h-full">
            <SummaryCard 
              title={kpi.label} 
              value={loading ? '...' : kpi.value} 
              trend={kpi.change} 
              icon={kpi.icon} 
              color={kpi.color} 
            />
          </motion.div>
        ))}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        <motion.div variants={itemV} initial="initial" animate="animate" className="card lg:col-span-2 p-5 flex flex-col">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-[13px] font-bold uppercase tracking-wider text-text-secondary">Daily Activity Timeline</h3>
            </div>
            <button 
              onClick={() => navigate('/sales')}
              className="text-xs font-semibold text-brand-600 hover:text-brand-700 flex items-center gap-1 transition-colors"
            >
              Full Report <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="flex-1 min-h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={scaledTimeline}>
                <defs>
                  <linearGradient id="tasksGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#c74b63" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#c74b63" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="collGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0d7d4a" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#0d7d4a" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#eaecf0" vertical={false} />
                <XAxis dataKey="time" tick={{ fontSize: 11, fill: '#8b8f97' }} axisLine={false} tickLine={false} dy={10} />
                <YAxis tick={{ fontSize: 11, fill: '#8b8f97' }} axisLine={false} tickLine={false} dx={-10} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 500 }}
                />
                <Area type="monotone" dataKey="tasks" stroke="#c74b63" strokeWidth={2} fill="url(#tasksGrad)" activeDot={{ r: 6, strokeWidth: 2, fill: '#fff' }} />
                <Area type="monotone" dataKey="collections" stroke="#0d7d4a" strokeWidth={2} fill="url(#collGrad)" activeDot={{ r: 6, strokeWidth: 2, fill: '#fff' }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        <motion.div variants={itemV} initial="initial" animate="animate" className="card p-5 flex flex-col">
          <h3 className="text-[13px] font-bold uppercase tracking-wider text-text-secondary mb-4">Collection Funnel</h3>
          <div className="flex-1 flex flex-col justify-center">
            <div className="flex items-center justify-center">
              <PieChart width={180} height={180}>
                <Pie data={scaledFunnel} innerRadius={60} outerRadius={80} paddingAngle={4} dataKey="value" stroke="none">
                  {scaledFunnel.map((_, idx) => <Cell key={idx} fill={COLORS[idx]} />)}
                </Pie>
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  itemStyle={{ fontSize: '12px', fontWeight: 500 }}
                />
              </PieChart>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4">
              {scaledFunnel.map((d, i) => (
                <div key={d.name} className="flex items-center gap-2 text-xs">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: COLORS[i] }} />
                  <span className="text-text-secondary truncate">{d.name}: <strong className="text-text-primary">₹{(d.value/1000).toFixed(0)}K</strong></span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
        <motion.div variants={itemV} initial="initial" animate="animate" className="card p-5">
          <h3 className="text-[13px] font-bold uppercase tracking-wider text-text-secondary mb-4">Team Performance</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={scaledTeamPerf}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eaecf0" vertical={false} />
              <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#8b8f97' }} axisLine={false} tickLine={false} dy={10} />
              <YAxis tick={{ fontSize: 11, fill: '#8b8f97' }} axisLine={false} tickLine={false} dx={-10} />
              <Tooltip cursor={{ fill: '#f8f9fb' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="completed" fill="#c74b63" radius={[4, 4, 0, 0]} name="Completed" barSize={20} />
              <Bar dataKey="tasks" fill="#f5d0d6" radius={[4, 4, 0, 0]} name="Total" barSize={20} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div variants={itemV} initial="initial" animate="animate" className="card p-5">
          <h3 className="text-[13px] font-bold uppercase tracking-wider text-text-secondary mb-4">Expected Collections Today</h3>
          <div className="space-y-1">
            {expectedCollections.map((ec) => (
              <div key={ec.cust} className="flex items-center justify-between p-3 rounded-xl hover:bg-surface-secondary transition-colors cursor-pointer group">
                <div>
                  <p className="text-sm font-semibold text-text-primary group-hover:text-brand-600 transition-colors">{ec.cust}</p>
                  <p className="text-[11px] text-text-tertiary mt-0.5">{ec.days}</p>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <p className="text-sm font-bold text-text-primary">{ec.amount}</p>
                  <StatusBadge status={ec.prob === 'High' ? 'Due Today' : ec.prob === 'Medium' ? 'Pending' : 'Overdue'} />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}