import React, { useMemo, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Table, Tabs } from 'antd';
import { Package, TrendingDown, Clock, Activity, Loader2 } from 'lucide-react';
import SummaryCard from '../components/shared/SummaryCard';
import { useGlobalFilter } from '../context/GlobalFilterContext';
import { api } from '../utils/api';

const itemV = { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 } };

const cols = [
  { title: 'Item', dataIndex: 'item', key: 'item', className: 'text-text-primary font-medium text-xs' },
  { title: 'Brand', dataIndex: 'brand', key: 'brand', className: 'text-text-secondary text-xs' },
  { title: 'Category', dataIndex: 'cat', key: 'cat', className: 'text-text-secondary text-xs' },
  { title: 'Stock', dataIndex: 'stock', key: 'stock', className: 'text-text-primary text-xs' },
  { title: 'Value', dataIndex: 'value', key: 'value', render: (v) => <span className="font-bold text-text-primary text-xs">₹{(v/100000).toFixed(1)}L</span> },
  { title: 'Days On Hand', dataIndex: 'doh', key: 'doh', sorter: (a, b) => a.doh - b.doh, className: 'text-text-secondary text-xs' },
  { title: 'Daily Move', dataIndex: 'movement', key: 'movement', render: (v) => <span className="text-xs text-text-secondary">{v} units</span> },
  { title: 'Status', dataIndex: 'status', key: 'status',
    render: (s) => <span className={`badge ${s === 'Fast' ? 'badge-success' : s === 'Normal' ? 'badge-info' : s === 'Slow' ? 'badge-warning' : 'badge-danger'}`}>
      {s}
    </span> },
];

export default function InventoryIntelligence() {
  const [activeFilter, setActiveFilter] = useState('Total Stock Value');
  const { scaleFactor } = useGlobalFilter();
  const [rawInvData, setRawInvData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.inventory.inventoryLive();
        if (res && res.rows) {
          // Map backend status to UI status for compatibility
          const mappedRows = res.rows.map((r, i) => {
            let status = 'Normal';
            if (r.status === 'Overstocked') status = 'Slow';
            if (r.status === 'Critical') status = 'Fast';
            if (r.status === 'Out of Stock') status = 'Dead';
            if (r.doh > 90) status = 'Dead';
            else if (r.doh > 45) status = 'Slow';
            else if (r.doh < 15) status = 'Fast';
            
            return {
              key: String(i),
              item: r.item,
              brand: r.brand,
              cat: r.cat,
              stock: r.stock,
              value: r.value,
              doh: r.doh,
              movement: r.movement,
              status: status,
            };
          });
          setRawInvData(mappedRows);
        }
      } catch (err) {
        console.error('Failed to fetch inventory:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const invData = useMemo(() => rawInvData.map(d => ({ ...d, value: d.value * scaleFactor })), [rawInvData, scaleFactor]);

  const filteredData = useMemo(() => {
    if (activeFilter === 'Fast Moving') return invData.filter(d => d.status === 'Fast' || d.movement > 10);
    if (activeFilter === 'Dead Stock') return invData.filter(d => d.status === 'Dead');
    if (activeFilter === 'Interest Cost') return invData.filter(d => d.status === 'Slow' || d.status === 'Dead');
    return invData;
  }, [invData, activeFilter]);

  const totalValue = invData.reduce((acc, item) => acc + item.value, 0);
  const deadStockValue = invData.filter(d => d.status === 'Dead').reduce((acc, item) => acc + item.value, 0);
  const interestCost = invData.filter(d => d.status === 'Slow' || d.status === 'Dead').reduce((acc, item) => acc + (item.value * 0.05), 0);
  const fastMovingCount = invData.filter(d => d.status === 'Fast' || d.movement > 10).length;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
      </div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Inventory Intelligence</h1>
          <p className="text-xs text-text-tertiary">Stock movement & health analysis</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { icon: Package, label: 'Total Stock Value', value: `₹${(totalValue/10000000).toFixed(2)}Cr`, color: 'brand' },
          { icon: Activity, label: 'Fast Moving', value: `${fastMovingCount} items`, color: 'green' },
          { icon: Clock, label: 'Dead Stock', value: `₹${(deadStockValue/100000).toFixed(1)}L`, color: 'red' },
          { icon: TrendingDown, label: 'Interest Cost', value: `₹${Math.round(interestCost).toLocaleString()}`, color: 'amber' },
        ].map((kpi) => (
          <motion.div 
            key={kpi.label} 
            variants={itemV} 
            initial="initial" 
            animate="animate"
            onClick={() => setActiveFilter(kpi.label)}
            className={`cursor-pointer transition-all duration-200 rounded-2xl ${activeFilter === kpi.label ? 'ring-2 ring-brand-500 shadow-md scale-[1.02]' : 'hover:scale-[1.01] opacity-90 hover:opacity-100'}`}
          >
            <SummaryCard title={kpi.label} value={kpi.value} icon={kpi.icon} color={kpi.color} />
          </motion.div>
        ))}
      </div>

      <motion.div variants={itemV} initial="initial" animate="animate" className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-text-primary">
            {activeFilter === 'Total Stock Value' ? 'All Inventory Items' : `${activeFilter} Items`}
          </h3>
        </div>
        <div className="overflow-x-auto custom-scrollbar">
          <Table columns={cols} dataSource={filteredData} pagination={{ pageSize: 20 }} size="middle" className="text-sm" />
        </div>
      </motion.div>
    </motion.div>
  );
}