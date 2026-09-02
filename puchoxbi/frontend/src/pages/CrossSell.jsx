import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Table, Button, Modal, Form, Select, InputNumber, Input } from 'antd';
import { ShoppingCart, TrendingUp, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import SummaryCard from '../components/shared/SummaryCard';
import { useGlobalFilter } from '../context/GlobalFilterContext';
import { api } from '../utils/api';

const QUOTE_WEBHOOK_URL = 'https://studio.pucho.ai/api/v1/webhooks/SmEn7tm8ISoI5FYQq5dUx';

const itemV = { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 } };

export default function CrossSell() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [quoteItem, setQuoteItem] = useState(null);
  const [sending, setSending] = useState(false);
  const formRef = useRef(null);
  const { scaleFactor } = useGlobalFilter();
  
  const [rawPairs, setRawPairs] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [summary, setSummary] = useState({ totalAnalyzed: 0, strongAssociations: 0, avgLift: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCrossSell = async () => {
      try {
        const res = await api.sales.crossSellLive();
        if (res && res.pairs) {
          setRawPairs(res.pairs);
          if (res.customers) setCustomers(res.customers);
          if (res.summary) setSummary(res.summary);
        }
      } catch (err) {
        console.error('Failed to fetch cross sell data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCrossSell();
  }, []);

  const pairs = useMemo(() => rawPairs, [rawPairs]);

  const totalAnalyzed = Math.round(summary.totalAnalyzed * scaleFactor);

  const handleSendQuote = async () => {
    if (!quoteItem) return;
    try {
      const values = await formRef.current?.validateFields();
      if (!values.customer) { toast.error('Please select a customer'); return; }
      if (!values.email && !values.mobile) { toast.error('Please enter an email or mobile number'); return; }

      setSending(true);
      const payload = {
        sourceProduct: quoteItem.source,
        recProduct: quoteItem.rec,
        affinity: quoteItem.affinity,
        customerName: values.customer,
        email: values.email || '',
        phone: values.mobile || '',
        discountPct: values.discount ?? 10,
        validityDays: values.validity ?? 15,
        notes: values.notes || '',
      };

      await fetch(QUOTE_WEBHOOK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      toast.success('Quote successfully generated and sent to customer!');
      setIsModalOpen(false);
    } catch (err) {
      if (err?.errorFields) return; // form validation error — Ant Design handles inline
      toast.error(err?.message || 'Failed to send quote');
    } finally {
      setSending(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-brand-500" />
      </div>
    );
  }

  const cols = [
    { title: 'Source Product', dataIndex: 'source', key: 'source', className: 'text-text-primary font-medium text-xs' },
    { title: 'Recommended', dataIndex: 'rec', key: 'rec', className: 'text-text-secondary text-xs' },
    { title: 'Affinity', dataIndex: 'affinity', key: 'affinity', sorter: (a, b) => a.affinity - b.affinity,
      render: (v) => <span className="font-bold text-brand-600 text-xs">{v}%</span> },
    { title: 'Confidence', dataIndex: 'confidence', key: 'confidence',
      render: (v) => <span className="font-bold text-intent-success-text text-xs">{v}%</span> },
    { title: 'Lift', dataIndex: 'lift', key: 'lift', render: (v) => <span className={`badge ${v >= 3 ? 'badge-success' : 'badge-info'}`}>{v}x</span> },
    { title: 'Combo Count', dataIndex: 'comboCount', key: 'comboCount', className: 'text-text-secondary text-xs' },
    { title: 'Action', key: 'action',
      render: (_, record) => <Button type="link" size="small" onClick={() => { setQuoteItem(record); setIsModalOpen(true); }} className="text-brand-600 font-semibold">Generate Quote</Button> },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Cross Sell Engine</h1>
          <p className="text-xs text-text-tertiary">AI-powered product recommendations</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {[
          { icon: ShoppingCart, label: 'Total Pairs Analyzed', value: totalAnalyzed.toLocaleString(), color: 'brand' },
          { icon: TrendingUp, label: 'Strong Associations', value: summary.strongAssociations.toLocaleString(), color: 'green' },
          { icon: TrendingUp, label: 'Avg Lift Score', value: `${summary.avgLift}x`, color: 'blue' },
        ].map((kpi) => (
          <motion.div key={kpi.label} variants={itemV} initial="initial" animate="animate">
            <SummaryCard title={kpi.label} value={kpi.value} icon={kpi.icon} color={kpi.color} />
          </motion.div>
        ))}
      </div>

      <motion.div className="card p-5"
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <h3 className="text-base font-bold text-text-primary mb-4">Top Cross-Sell Pairs</h3>
        <div className="overflow-x-auto custom-scrollbar">
          <Table columns={cols} dataSource={pairs} pagination={{ pageSize: 20 }} size="middle" className="text-sm" />
        </div>
      </motion.div>

      <Modal
        title={<span className="font-bold text-text-primary">Generate Cross-Sell Quote</span>}
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={[
          <Button key="back" onClick={() => setIsModalOpen(false)} className="rounded-xl">Cancel</Button>,
          <Button key="submit" type="primary" loading={sending} className="bg-brand-600 rounded-xl" onClick={handleSendQuote}>Send Quote</Button>,
        ]}
      >
        {quoteItem && (
          <div className="mt-4 space-y-4">
            <div className="bg-brand-50 p-4 rounded-xl border border-brand-200">
              <h4 className="font-semibold text-brand-700 mb-2">Bundle Summary</h4>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-text-secondary">Primary Product:</span>
                <span className="font-medium text-text-primary">{quoteItem.source}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Add-on Item:</span>
                <span className="font-medium text-text-primary">{quoteItem.rec}</span>
              </div>
            </div>
            
            <Form layout="vertical" ref={formRef}>
              <Form.Item label={<span className="text-text-secondary text-xs">Select Customer</span>} required name="customer" rules={[{ required: true, message: 'Please select a customer' }]}>
                <Select placeholder="Search customer..." className="rounded-xl" showSearch>
                  {customers.map((c, i) => (
                    <Select.Option key={i} value={c}>{c}</Select.Option>
                  ))}
                </Select>
              </Form.Item>
              <div className="grid grid-cols-2 gap-4">
                <Form.Item label={<span className="text-text-secondary text-xs">Contact Email</span>} name="email">
                  <Input placeholder="Enter email address..." className="rounded-xl" />
                </Form.Item>
                <Form.Item label={<span className="text-text-secondary text-xs">Mobile Number</span>} name="mobile">
                  <Input placeholder="+91 9876543210" className="rounded-xl" />
                </Form.Item>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Form.Item label={<span className="text-text-secondary text-xs">Bundle Discount (%)</span>} name="discount">
                  <InputNumber min={0} max={100} defaultValue={10} style={{ width: '100%' }} className="rounded-xl" />
                </Form.Item>
                <Form.Item label={<span className="text-text-secondary text-xs">Validity (Days)</span>} name="validity">
                  <InputNumber min={1} defaultValue={15} style={{ width: '100%' }} className="rounded-xl" />
                </Form.Item>
              </div>
              <Form.Item label={<span className="text-text-secondary text-xs">Additional Notes</span>} name="notes">
                <Input.TextArea rows={2} placeholder="Optional notes for the customer..." className="rounded-xl" />
              </Form.Item>
            </Form>
          </div>
        )}
      </Modal>
    </motion.div>
  );
}