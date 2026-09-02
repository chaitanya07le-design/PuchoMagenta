import React, { useState, useEffect, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Table, Breadcrumb } from 'antd';
import { ArrowLeft, Receipt, TrendingUp, IndianRupee, Clock, Loader2 } from 'lucide-react';
import SummaryCard from '../components/shared/SummaryCard';
import { useGlobalFilter } from '../context/GlobalFilterContext';
import { api } from '../utils/api';

function formatCurrency(val) {
  if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)}Cr`;
  if (val >= 100000) return `₹${(val / 100000).toFixed(1)}L`;
  if (val >= 1000) return `₹${(val / 1000).toFixed(0)}K`;
  return `₹${val}`;
}

const container = { animate: { transition: { staggerChildren: 0.06 } } };
const itemV = { initial: { opacity: 0, y: 16, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 400, damping: 30 } } };

const cols = [
  { title: 'Date', dataIndex: 'date', key: 'date', width: 120, render: v => v ? new Date(v).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—' },
  { title: 'Voucher No', dataIndex: 'voucherNo', key: 'voucherNo', width: 140, render: v => <span className="font-mono text-xs">{v}</span> },
  { title: 'Type', dataIndex: 'voucherType', key: 'type', width: 100 },
  { title: 'Debit', dataIndex: 'debit', key: 'debit', width: 110, render: v => <span className="text-red-600 font-medium">{v > 0 ? formatCurrency(v) : '—'}</span> },
  { title: 'Credit', dataIndex: 'credit', key: 'credit', width: 110, render: v => <span className="text-green-600 font-medium">{v > 0 ? formatCurrency(v) : '—'}</span> },
];

export default function CustomerReceipts() {
  const { name } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { scaleFactor } = useGlobalFilter();

  useEffect(() => {
    setLoading(true);
    api.customers.customerReceipts(name)
      .then(d => setData(d))
      .catch(err => { console.error('[CustomerReceipts]', err.message); setData(null); })
      .finally(() => setLoading(false));
  }, [name]);

  const sourceLabel = loading ? 'Loading...' : data?.source === 'live' ? 'Live Tally data' : 'Database data';

  const transactions = useMemo(() => {
    if (!data?.transactions) return [];
    return data.transactions.map(t => ({ ...t, debit: t.debit * scaleFactor, credit: t.credit * scaleFactor }));
  }, [data, scaleFactor]);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
      </div>
    );
  }

  if (!data || data.source === 'error') {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] gap-4">
        <p className="text-text-secondary">No receipt data available for this customer.</p>
        <button onClick={() => navigate('/receivables')} className="text-brand-600 hover:text-brand-700 text-sm font-medium">
          ← Back to Receivables
        </button>
      </div>
    );
  }

  const k = data.kpis || {};

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <Breadcrumb
            items={[
              { title: <button onClick={() => navigate('/receivables')} className="hover:text-brand-600 text-text-secondary text-xs">Receivables</button> },
              { title: <span className="text-text-primary text-xs font-medium">{decodeURIComponent(name)}</span> },
            ]}
          />
          <h1 className="text-xl font-bold text-text-primary tracking-tight mt-1">{decodeURIComponent(name)}</h1>
          <p className="text-xs text-text-tertiary">{sourceLabel} · Customer receipts & transactions</p>
        </div>
        <button onClick={() => navigate('/receivables')}
          className="flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-brand-600 transition-colors">
          <ArrowLeft className="w-3.5 h-3.5" /> Back
        </button>
      </div>

      <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6" variants={container} initial="initial" animate="animate">
        <motion.div variants={itemV} className="h-full">
          <SummaryCard title="Total Sales (Debit)" value={formatCurrency(k.totalSales)} icon={TrendingUp} color="brand" />
        </motion.div>
        <motion.div variants={itemV} className="h-full">
          <SummaryCard title="Total Receipts (Credit)" value={formatCurrency(k.totalReceipts)} icon={Receipt} color="green" />
        </motion.div>
        <motion.div variants={itemV} className="h-full">
          <SummaryCard title="Outstanding" value={formatCurrency(k.outstanding)} icon={IndianRupee} color="amber" />
        </motion.div>
        <motion.div variants={itemV} className="h-full">
          <SummaryCard title="Last Transaction" value={data.lastBillDate ? new Date(data.lastBillDate).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'} icon={Clock} color="blue" />
        </motion.div>
      </motion.div>

      <motion.div variants={itemV} initial="initial" animate="animate" className="card p-5">
        <h3 className="text-[13px] font-bold uppercase tracking-wider text-text-secondary mb-4">
          Transaction History {data.source === 'live' && <span className="text-intent-success-text font-normal normal-case text-xs ml-1">· Live Tally</span>}
        </h3>
        <Table
          columns={cols}
          dataSource={transactions}
          pagination={{ pageSize: 20, showSizeChanger: true, pageSizeOptions: ['10', '20', '50'] }}
          scroll={{ x: 600 }}
          size="middle"
          className="ant-table-sm"
          locale={{ emptyText: 'No transactions found for this customer.' }}
        />
      </motion.div>
    </motion.div>
  );
}