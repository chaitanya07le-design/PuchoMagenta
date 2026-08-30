import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Tabs, Table, Progress, Modal, Select, InputNumber, DatePicker, Button, message } from 'antd';
import { TrendingUp, DollarSign, Target, Clock, Plus, Edit3 } from 'lucide-react';
import SummaryCard from '../components/shared/SummaryCard';
import StatusBadge from '../components/shared/StatusBadge';
import { useGlobalFilter } from '../context/GlobalFilterContext';
import { api } from '../utils/api';
import dayjs from 'dayjs';

const { Option } = Select;

const itemV = { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 } };

const TARGET_TYPES = [
  { value: 'salesperson', label: 'Salesperson' },
  { value: 'customer', label: 'Customer' },
  { value: 'area', label: 'Area' },
  { value: 'product', label: 'Product' },
];

const PERIOD_TYPES = [
  { value: 'monthly', label: 'Monthly' },
  { value: 'quarterly', label: 'Quarterly' },
  { value: 'yearly', label: 'Yearly' },
];

const targetCols = (onEdit) => [
  { title: 'Entity', dataIndex: 'entity', key: 'entity', className: 'text-text-primary font-medium text-xs' },
  {
    title: 'Target',
    dataIndex: 'target',
    key: 'target',
    sorter: (a, b) => a.target - b.target,
    render: (v) => <span className="font-bold text-text-primary">&#8377;{(v / 100000).toFixed(1)}L</span>,
  },
  {
    title: 'Achieved',
    dataIndex: 'achieved',
    key: 'achieved',
    render: (v) => <span className="text-text-secondary">&#8377;{(v / 100000).toFixed(3)}L</span>,
  },
  {
    title: 'Achievement',
    dataIndex: 'pct',
    key: 'pct',
    sorter: (a, b) => a.pct - b.pct,
    render: (v) => (
      <Progress percent={v} size="small" strokeColor={v >= 90 ? '#0d7d4a' : v >= 50 ? '#b54708' : '#b91c1c'} />
    ),
  },
  {
    title: 'Status',
    dataIndex: 'status',
    key: 'status',
    render: (s) => <StatusBadge status={s === 'green' ? 'On Track' : s === 'yellow' ? 'At Risk' : 'Behind'} />,
  },
  {
    title: 'Variance',
    dataIndex: 'variance',
    key: 'variance',
    sorter: (a, b) => a.variance - b.variance,
    render: (v) => (
      <span className={`text-xs font-semibold ${v >= 0 ? 'text-intent-success-text' : 'text-intent-danger-text'}`}>
        &#8377;{((v) / 100000).toFixed(1)}L
      </span>
    ),
  },
  {
    title: 'Period',
    dataIndex: 'period',
    key: 'period',
    render: (v) => <span className="text-xs text-text-tertiary">{v}</span>,
  },
  {
    title: '',
    key: 'actions',
    width: 48,
    render: (_, record) => (
      <button
        onClick={(e) => { e.stopPropagation(); onEdit(record); }}
        className="p-1.5 rounded-lg hover:bg-surface-secondary text-text-tertiary hover:text-brand-600 transition-colors"
        title="Edit target"
      >
        <Edit3 className="w-3.5 h-3.5" />
      </button>
    ),
  },
];

// Fallback demo data in case the API is unavailable
const DEMO_DATA = {
  salesperson: [
    { key: 'sp-1', entity: 'Rajesh Sharma', target: 5200000, achieved: 4800000, id: null },
    { key: 'sp-2', entity: 'Priya Patel', target: 4800000, achieved: 4200000, id: null },
    { key: 'sp-3', entity: 'Amit Singh', target: 4200000, achieved: 3500000, id: null },
  ],
  customer: [
    { key: 'c-1', entity: 'Reliance Digital', target: 1500000, achieved: 1200000, id: null },
    { key: 'c-2', entity: 'HDFC Bank', target: 2200000, achieved: 2000000, id: null },
    { key: 'c-3', entity: 'Tata Consulting', target: 1000000, achieved: 850000, id: null },
  ],
  area: [
    { key: 'a-1', entity: 'Maharashtra Region', target: 8500000, achieved: 7800000, id: null },
    { key: 'a-2', entity: 'Delhi NCR', target: 6000000, achieved: 4500000, id: null },
    { key: 'a-3', entity: 'Karnataka Hub', target: 5000000, achieved: 5200000, id: null },
  ],
  product: [
    { key: 'p-1', entity: 'Enterprise Servers', target: 12000000, achieved: 9500000, id: null },
    { key: 'p-2', entity: 'Network Switches', target: 8000000, achieved: 8500000, id: null },
    { key: 'p-3', entity: 'Cloud Subscriptions', target: 15000000, achieved: 14200000, id: null },
  ],
};

export default function TargetTracking() {
  const [tab, setTab] = useState('salesperson');
  const [targets, setTargets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingTarget, setEditingTarget] = useState(null);
  const { scaleFactor } = useGlobalFilter();

  // Form state
  const [formType, setFormType] = useState('salesperson');
  const [formPeriod, setFormPeriod] = useState('monthly');
  const [formAmount, setFormAmount] = useState(null);
  const [formStart, setFormStart] = useState(null);
  const [formEnd, setFormEnd] = useState(null);
  const [formEntity, setFormEntity] = useState('');

  const fetchTargets = useCallback(async () => {
    setLoading(true);
    try {
      const data = await api.sales.targets({ type: tab });
      const mapped = data.map((t) => ({
        key: t.id,
        id: t.id,
        entity: t.target_entity_type || `Target #${t.id.slice(0, 6)}`,
        target: parseFloat(t.target_amount),
        achieved: parseFloat(t.achieved_amount),
        period: `${t.period_type}: ${dayjs(t.period_start).format('DD MMM')} - ${dayjs(t.period_end).format('DD MMM YY')}`,
        targetType: t.target_type,
        periodType: t.period_type,
        periodStart: t.period_start,
        periodEnd: t.period_end,
      }));
      setTargets(mapped.length > 0 ? mapped : DEMO_DATA[tab] || []);
    } catch {
      setTargets(DEMO_DATA[tab] || []);
    } finally {
      setLoading(false);
    }
  }, [tab]);

  useEffect(() => {
    fetchTargets();
  }, [fetchTargets]);

  const scaleData = (data) =>
    data.map((item) => {
      const target = item.target * scaleFactor;
      const achieved = item.achieved * scaleFactor;
      const pct = target > 0 ? Math.round((achieved / target) * 100) : 0;
      const variance = achieved - target;
      const status = pct >= 90 ? 'green' : pct >= 50 ? 'yellow' : 'red';
      return { ...item, target, achieved, pct, variance, status };
    });

  const scaledData = useMemo(() => scaleData(targets), [targets, scaleFactor]);

  // KPIs
  const totalTarget = scaledData.reduce((acc, curr) => acc + curr.target, 0);
  const totalAchieved = scaledData.reduce((acc, curr) => acc + curr.achieved, 0);
  const overallPct = totalTarget > 0 ? ((totalAchieved / totalTarget) * 100).toFixed(4) : 0;
  const onTrack = scaledData.filter((d) => d.status === 'green').length;
  const atRisk = scaledData.filter((d) => d.status === 'yellow' || d.status === 'red').length;
  const totalGap = totalTarget - totalAchieved;
  const gapValue = totalGap > 0 ? `₹${(totalGap / 100000).toFixed(1)}L` : '₹0';

  const openCreateModal = () => {
    setEditingTarget(null);
    setFormType(tab);
    setFormPeriod('monthly');
    setFormAmount(null);
    setFormStart(null);
    setFormEnd(null);
    setFormEntity('');
    setModalOpen(true);
  };

  const openEditModal = (record) => {
    if (!record.id) return message.info('Demo targets cannot be edited. Create a live target first.');
    setEditingTarget(record);
    setFormType(record.targetType || tab);
    setFormPeriod(record.periodType || 'monthly');
    setFormAmount(record.target);
    setFormStart(record.periodStart ? dayjs(record.periodStart) : null);
    setFormEnd(record.periodEnd ? dayjs(record.periodEnd) : null);
    setFormEntity(record.entity);
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!formAmount || formAmount <= 0) return message.error('Please enter a valid target amount');
    if (!formStart || !formEnd) return message.error('Please select the period start and end dates');

    const payload = {
      targetType: formType,
      periodType: formPeriod,
      periodStart: formStart.format('YYYY-MM-DD'),
      periodEnd: formEnd.format('YYYY-MM-DD'),
      targetAmount: formAmount,
      entityName: formEntity || `${formType} target`,
    };

    setSaving(true);
    try {
      if (editingTarget?.id) {
        await api.sales.updateTarget(editingTarget.id, {
          targetAmount: formAmount,
          periodStart: payload.periodStart,
          periodEnd: payload.periodEnd,
          periodType: payload.periodType,
        });
        message.success('Target updated');
      } else {
        await api.sales.createTarget(payload);
        message.success('Target created');
      }
      setModalOpen(false);
      fetchTargets();
    } catch (err) {
      message.error(err.message || 'Failed to save target');
    } finally {
      setSaving(false);
    }
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Target Tracking</h1>
          <p className="text-xs text-text-tertiary">Achievement vs target comparison</p>
        </div>
        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold transition-colors"
        >
          <Plus className="w-4 h-4" />
          Set Target
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { icon: Target, label: 'Overall Achievement', value: `${overallPct}%`, color: 'brand' },
          { icon: TrendingUp, label: 'On Track Entities', value: onTrack, color: 'green' },
          { icon: Clock, label: 'At Risk Entities', value: atRisk, color: 'amber' },
          { icon: DollarSign, label: 'Total Gap', value: gapValue, color: 'red' },
        ].map((kpi) => (
          <motion.div key={kpi.label} variants={itemV} initial="initial" animate="animate">
            <SummaryCard title={kpi.label} value={kpi.value} icon={kpi.icon} color={kpi.color} />
          </motion.div>
        ))}
      </div>

      <motion.div variants={itemV} initial="initial" animate="animate" className="card p-5">
        <Tabs
          activeKey={tab}
          onChange={(k) => {
            setTab(k);
            setFormType(k);
          }}
          items={[
            { key: 'salesperson', label: 'Salesperson Targets' },
            { key: 'customer', label: 'Customer Targets' },
            { key: 'area', label: 'Area Targets' },
            { key: 'product', label: 'Product Targets' },
          ]}
        />
        <div className="overflow-x-auto custom-scrollbar">
          <Table
            columns={targetCols(openEditModal)}
            dataSource={scaledData}
            loading={loading}
            pagination={false}
            size="middle"
            className="text-sm"
            rowClassName={(record) =>
              record.status === 'red'
                ? 'bg-intent-danger-bg'
                : record.status === 'yellow'
                ? 'bg-intent-warning-bg'
                : ''
            }
          />
        </div>
      </motion.div>

      {/* Set Target Modal */}
      <Modal
        title={editingTarget ? 'Edit Target' : 'Set New Target'}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={handleSave}
        confirmLoading={saving}
        okText={editingTarget ? 'Update' : 'Create'}
        okButtonProps={{ className: 'bg-brand-600 hover:bg-brand-700 border-brand-600' }}
        width={480}
      >
        <div className="space-y-4 pt-2">
          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5">Target Type</label>
            <Select value={formType} onChange={setFormType} className="w-full" size="large">
              {TARGET_TYPES.map((t) => (
                <Option key={t.value} value={t.value}>{t.label}</Option>
              ))}
            </Select>
          </div>

          <div>
            <label className="block text-xs font-medium text-text-secondary mb-1.5">Entity Name</label>
            <input
              type="text"
              value={formEntity}
              onChange={(e) => setFormEntity(e.target.value)}
              placeholder="e.g. Rajesh Sharma, Reliance Digital"
              className="w-full h-10 px-3 rounded-lg border border-surface-border text-sm focus:outline-none focus:border-brand-500 transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1.5">Period Type</label>
              <Select value={formPeriod} onChange={setFormPeriod} className="w-full" size="large">
                {PERIOD_TYPES.map((p) => (
                  <Option key={p.value} value={p.value}>{p.label}</Option>
                ))}
              </Select>
            </div>
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1.5">Target Amount (₹)</label>
              <InputNumber
                value={formAmount}
                onChange={setFormAmount}
                placeholder="Enter amount"
                className="w-full"
                size="large"
                min={0}
                step={100000}
                formatter={(value) => `${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                parser={(value) => value.replace(/,/g, '')}
                style={{ width: '100%' }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1.5">Period Start</label>
              <DatePicker
                value={formStart}
                onChange={setFormStart}
                className="w-full"
                size="large"
                style={{ width: '100%' }}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-text-secondary mb-1.5">Period End</label>
              <DatePicker
                value={formEnd}
                onChange={setFormEnd}
                className="w-full"
                size="large"
                style={{ width: '100%' }}
              />
            </div>
          </div>
        </div>
      </Modal>
    </motion.div>
  );
}