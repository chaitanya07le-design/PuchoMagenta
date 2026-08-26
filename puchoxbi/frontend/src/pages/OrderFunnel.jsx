import React from 'react';
import { motion } from 'framer-motion';
import { Table, Tag, Progress, Card } from 'antd';

const orders = [
  { key: '1', order: '#SO-2026-0451', customer: 'Reliance Digital', type: 'Sales Order', amount: 1200000, stage: 'Approved', sla: '12h', progress: 80 },
  { key: '2', order: '#SO-2026-0452', customer: 'HDFC Bank', type: 'Sales Order', amount: 650000, stage: 'Picking', sla: '8h', progress: 60 },
  { key: '3', order: '#SO-2026-0453', customer: 'Tata Consulting', type: 'Sales Order', amount: 450000, stage: 'Packing', sla: '4h', progress: 90 },
  { key: '4', order: '#SO-2026-0448', customer: 'Adani Green', type: 'Sales Order', amount: 850000, stage: 'Dispatch', sla: 'Breached', progress: 100 },
  { key: '5', order: '#PO-2026-0120', customer: 'TechWholesale', type: 'Purchase Order', amount: 380000, stage: 'Approved', sla: '24h', progress: 70 },
  { key: '6', order: '#SO-2026-0450', customer: 'Infosys Ltd', type: 'Sales Order', amount: 320000, stage: 'Delivered', sla: 'On Time', progress: 100 },
];

const cols = [
  { title: 'Order #', dataIndex: 'order', key: 'order' },
  { title: 'Customer/Vendor', dataIndex: 'customer', key: 'customer' },
  { title: 'Type', dataIndex: 'type', key: 'type',
    render: (t) => <Tag color={t === 'Sales Order' ? 'blue' : 'purple'}>{t}</Tag> },
  { title: 'Amount', dataIndex: 'amount', key: 'amount',
    render: (v) => <span className="font-bold">₹{(v/1000).toFixed(0)}K</span> },
  { title: 'Stage', dataIndex: 'stage', key: 'stage',
    render: (s) => {
      const m = { Approved: 'blue', Picking: 'cyan', Packing: 'gold', Dispatch: 'orange', Delivered: 'green' };
      return <Tag color={m[s]}>{s}</Tag>;
    }},
  { title: 'SLA', dataIndex: 'sla', key: 'sla',
    render: (s) => <span className={s === 'Breached' ? 'text-red-500 font-bold' : ''}>{s}</span> },
  { title: 'Progress', dataIndex: 'progress', key: 'progress',
    render: (p) => <Progress percent={p} size="small" strokeColor={p === 100 ? '#10b981' : '#8b5cf6'} /> },
];

const stages = ['SO Created', 'Approved', 'Picking', 'Packing', 'Dispatch', 'Delivered'];

export default function OrderFunnel() {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <Card className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-2xl shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Order Stages</h3>
          <div className="space-y-2">
            {stages.map((s, i) => (
              <div key={s} className="flex items-center gap-3">
                <span className="text-xs font-medium text-gray-500 w-20">{s}</span>
                <div className="flex-1 h-7 bg-gray-50 rounded-lg overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-violet-500 to-purple-600 rounded-lg transition-all"
                    style={{ width: `${100 - i * 15}%` }} />
                </div>
                <span className="text-xs font-bold text-gray-700 w-8">{Math.round(45 - i * 7)}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-2xl shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-4">SLA Status</h3>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'On Track', value: 38, color: 'bg-emerald-500' },
              { label: 'At Risk', value: 8, color: 'bg-amber-500' },
              { label: 'Breached', value: 3, color: 'bg-red-500' },
              { label: 'Completed', value: 220, color: 'bg-blue-500' },
            ].map((s) => (
              <div key={s.label} className="p-4 rounded-xl bg-gray-50 text-center">
                <p className="text-2xl font-bold text-gray-900">{s.value}</p>
                <p className="text-xs text-gray-500">{s.label}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <motion.div className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-2xl p-5 shadow-sm"
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h3 className="text-lg font-bold text-gray-900 mb-4">All Orders</h3>
        <Table columns={cols} dataSource={orders} pagination={false} size="middle" scroll={{ x: 900 }} />
      </motion.div>
    </motion.div>
  );
}