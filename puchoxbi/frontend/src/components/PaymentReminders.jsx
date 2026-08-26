import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Table, Tabs, Button, Modal, message, Tag, Spin, Empty, Checkbox, Space } from 'antd';
import { Send, Mail, Phone, History, AlertCircle, CheckCircle, Clock, IndianRupee } from 'lucide-react';
import { api } from '../utils/api';

const CHANNEL_ICONS = { whatsapp: <Phone className="w-3.5 h-3.5" />, email: <Mail className="w-3.5 h-3.5" /> };
const CHANNEL_COLORS = { whatsapp: 'green', email: 'blue' };
const STATUS_COLORS = { sent: 'green', failed: 'red', pending: 'orange' };
const STATUS_ICONS = { sent: <CheckCircle className="w-3.5 h-3.5" />, failed: <AlertCircle className="w-3.5 h-3.5" />, pending: <Clock className="w-3.5 h-3.5" /> };

export default function PaymentReminders() {
  const [overdue, setOverdue] = useState([]);
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [channel, setChannel] = useState('email');
  const [activeTab, setActiveTab] = useState('overdue');

  useEffect(() => {
    fetchOverdue();
    fetchHistory();
  }, []);

  const fetchOverdue = async () => {
    try { setLoading(true); const data = await api.reminders.overdue(); setOverdue(data); }
    catch (e) { message.error('Failed to load overdue receivables'); }
    finally { setLoading(false); }
  };

  const fetchHistory = async () => {
    try { const data = await api.reminders.history(); setHistory(data); }
    catch (e) { /* silent */ }
  };

  const handleSend = async () => {
    if (selectedIds.length === 0) { message.warning('Select at least one receivable'); return; }
    setSending(true);
    try {
      const res = await api.reminders.send(selectedIds, channel);
      message.success(`Sent ${res.sent} reminder(s)`);
      setSelectedIds([]);
      fetchOverdue();
      fetchHistory();
      setActiveTab('history');
    } catch (e) {
      message.error(e.message || 'Failed to send reminders');
    } finally {
      setSending(false);
    }
  };

  const totalSelected = overdue.filter(r => selectedIds.includes(r.id)).reduce((s, r) => s + Number(r.outstanding_amount), 0);

  const overdueCols = [
    {
      title: '', dataIndex: 'id', key: 'select', width: 40,
      render: (id) => <Checkbox checked={selectedIds.includes(id)} onChange={(e) => {
        setSelectedIds(e.target.checked ? [...selectedIds, id] : selectedIds.filter(i => i !== id));
      }} />
    },
    { title: 'Customer', dataIndex: 'customer_name', key: 'customer', className: 'text-text-primary font-medium text-xs' },
    { title: 'Invoice', dataIndex: 'invoice_no', key: 'invoice', className: 'text-text-secondary text-xs' },
    { title: 'Due Date', dataIndex: 'due_date', key: 'dueDate', className: 'text-text-secondary text-xs',
      render: (v) => v ? new Date(v).toLocaleDateString('en-IN') : '—' },
    { title: 'Amount', dataIndex: 'outstanding_amount', key: 'amount',
      render: (v) => <span className="font-bold text-text-primary">₹{Number(v).toLocaleString('en-IN')}</span> },
    { title: 'Overdue', dataIndex: 'overdue_days', key: 'days', sorter: (a, b) => a.overdue_days - b.overdue_days,
      render: (v) => <span className={v > 60 ? 'text-red-600 font-semibold' : v > 30 ? 'text-amber-600 font-semibold' : 'text-text-secondary'}>{v} days</span> },
    { title: 'Contact', key: 'contact', width: 180,
      render: (_, r) => (
        <div className="flex items-center gap-2 text-xs text-text-muted">
          {r.email && <Mail className="w-3 h-3" />}
          {r.phone && <Phone className="w-3 h-3" />}
          {!r.email && !r.phone && <span className="text-red-400">No contact</span>}
        </div>
      )
    },
    { title: 'Health', dataIndex: 'health_status', key: 'health',
      render: (v) => {
        const colors = { active: 'green', at_risk: 'orange', inactive: 'red', lost: 'red' };
        return <Tag color={colors[v] || 'default'}>{v?.replace('_', ' ')}</Tag>;
      }
    },
    { title: 'Follow-ups', dataIndex: 'follow_up_count', key: 'followUps', width: 90,
      render: (v) => <span className="text-xs text-text-muted">{v || 0}</span> },
  ];

  const historyCols = [
    { title: 'Customer', dataIndex: 'customer_name', key: 'customer', className: 'text-text-primary font-medium text-xs' },
    { title: 'Invoice', dataIndex: 'invoice_no', key: 'invoice', className: 'text-text-secondary text-xs' },
    { title: 'Amount', dataIndex: 'amount', key: 'amount',
      render: (v) => <span className="font-bold text-xs">₹{Number(v).toLocaleString('en-IN')}</span> },
    { title: 'Channel', dataIndex: 'channel', key: 'channel', width: 100,
      render: (v) => <Tag color={CHANNEL_COLORS[v] || 'default'} icon={CHANNEL_ICONS[v]}>{v}</Tag> },
    { title: 'Status', dataIndex: 'status', key: 'status', width: 100,
      render: (v) => <Tag color={STATUS_COLORS[v] || 'default'} icon={STATUS_ICONS[v]}>{v}</Tag> },
    { title: 'Sent At', dataIndex: 'sent_at', key: 'sentAt',
      render: (v) => v ? new Date(v).toLocaleString('en-IN') : '—' },
    { title: 'Error', dataIndex: 'error_message', key: 'error',
      render: (v) => v ? <span className="text-xs text-red-500">{v}</span> : '—' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-5">
        {[
          { icon: AlertCircle, label: 'Overdue Accounts', value: overdue.length, color: 'red' },
          { icon: IndianRupee, label: 'Total Outstanding', value: `₹${overdue.reduce((s, r) => s + Number(r.outstanding_amount), 0).toLocaleString('en-IN')}`, color: 'brand' },
          { icon: History, label: 'Reminders Sent', value: history.length, color: 'blue' },
        ].map(kpi => (
          <div key={kpi.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex items-center gap-4">
            <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${kpi.color === 'red' ? 'bg-red-50 text-red-500' : kpi.color === 'blue' ? 'bg-blue-50 text-blue-500' : 'bg-brand-50 text-brand-600'}`}>
              <kpi.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-text-primary">{kpi.value}</p>
              <p className="text-xs text-text-muted">{kpi.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Send bar */}
      {activeTab === 'overdue' && selectedIds.length > 0 && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-brand-50 border border-brand-200 rounded-2xl p-4 mb-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-brand-700">{selectedIds.length} selected</span>
            <span className="text-sm text-brand-600">Total: ₹{totalSelected.toLocaleString('en-IN')}</span>
            <select value={channel} onChange={(e) => setChannel(e.target.value)}
              className="bg-white border border-brand-200 rounded-xl px-3 py-1.5 text-sm font-medium text-brand-700 outline-none">
              <option value="email">Send via Email</option>
              <option value="whatsapp">Send via WhatsApp</option>
              <option value="both">Send via Both</option>
            </select>
          </div>
          <Button type="primary" icon={<Send className="w-4 h-4" />} onClick={handleSend} loading={sending}
            className="bg-brand-600 hover:bg-brand-700 border-none rounded-xl h-10 px-5">
            Send Reminders
          </Button>
        </motion.div>
      )}

      {/* Tabs */}
      <div className="card p-5">
        <Tabs activeKey={activeTab} onChange={setActiveTab} items={[
          {
            key: 'overdue', label: 'Overdue Receivables', children: (
              <div className="overflow-x-auto custom-scrollbar">
                {loading ? (
                  <div className="flex items-center justify-center py-12"><Spin size="large" /></div>
                ) : overdue.length === 0 ? (
                  <Empty description="No overdue receivables found" />
                ) : (
                  <Table columns={overdueCols} dataSource={overdue.map(r => ({ ...r, key: r.id }))}
                    pagination={{ pageSize: 15, size: 'small' }} size="middle" className="text-sm" />
                )}
              </div>
            )
          },
          {
            key: 'history', label: 'Reminder History', children: (
              <div className="overflow-x-auto custom-scrollbar">
                {history.length === 0 ? (
                  <Empty description="No reminders sent yet" />
                ) : (
                  <Table columns={historyCols} dataSource={history.map(r => ({ ...r, key: r.id }))}
                    pagination={{ pageSize: 15, size: 'small' }} size="middle" className="text-sm" />
                )}
              </div>
            )
          },
        ]} />
      </div>
    </motion.div>
  );
}