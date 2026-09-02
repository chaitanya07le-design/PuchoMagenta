import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Table, Tabs, Button, message, Tag, Spin, Empty, Checkbox, Modal, Tooltip, Dropdown, Space } from 'antd';
import {
  Send, Mail, Phone, History, AlertCircle, CheckCircle, Clock, IndianRupee,
  FileText, User, AlertTriangle, Search, ChevronDown, MoreHorizontal,
  DollarSign, TrendingDown, FileClock, Percent, Ban
} from 'lucide-react';
import { api } from '../utils/api';

// --- Constants ---
const STATUS_LABELS = {
  PAID: 'Paid', INVOICE_NOT_SENT: 'Invoice Not Sent', DUE_SOON: 'Due Soon',
  DUE_TODAY: 'Due Today', OVERDUE: 'Overdue', PARTIALLY_PAID: 'Partially Paid',
  PAYMENT_PENDING: 'Payment Pending',
};
const STATUS_COLORS = {
  PAID: 'green', INVOICE_NOT_SENT: 'purple', DUE_SOON: 'cyan', DUE_TODAY: 'orange',
  OVERDUE: 'red', PARTIALLY_PAID: 'gold', PAYMENT_PENDING: 'blue',
};
const ACTION_LABELS = {
  SEND_INVOICE: 'Send Invoice', SEND_EMAIL: 'Send Email', SEND_WHATSAPP: 'Send WhatsApp',
  SEND_BOTH: 'Send Both', SEND_REMINDER: 'Send Reminder', NO_ACTION: 'No Action',
};
const ACTION_ICONS = {
  SEND_INVOICE: <FileText className="w-3.5 h-3.5" />, SEND_EMAIL: <Mail className="w-3.5 h-3.5" />,
  SEND_WHATSAPP: <Phone className="w-3.5 h-3.5" />, SEND_BOTH: <Send className="w-3.5 h-3.5" />,
  SEND_REMINDER: <Send className="w-3.5 h-3.5" />, NO_ACTION: <Ban className="w-3.5 h-3.5" />,
};
const CHANNEL_COLORS = { whatsapp: 'green', email: 'blue' };

// Pucho Webhook URLs for Magenta communication workflows
const WEBHOOK_URLS = {
  email: 'https://studio.pucho.ai/api/v1/webhooks/bSJwf33Bo7Bf8VCkKErlD',
  whatsapp: 'https://studio.pucho.ai/api/v1/webhooks/uZXQUZo2cgfg1n3TkMYpt',
  both: 'https://studio.pucho.ai/api/v1/webhooks/GS6ErfCRb52aLLIx5aJA1',
};

function statusIcon(s) {
  const cls = 'w-3.5 h-3.5';
  if (s === 'PAID') return <CheckCircle className={cls} />;
  if (s === 'OVERDUE') return <AlertCircle className={cls} />;
  if (s === 'INVOICE_NOT_SENT') return <FileClock className={cls} />;
  return <Clock className={cls} />;
}

export default function ReceivablesPage() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [commHistory, setCommHistory] = useState([]);
  const [commModal, setCommModal] = useState(null);
  const [dupModal, setDupModal] = useState(null);
  const [pendingAction, setPendingAction] = useState(null);

  useEffect(() => { fetchAll(); }, []);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [list, sum] = await Promise.all([api.reminders.list(), api.reminders.summary()]);
      setData(list.map(r => ({ ...r, key: r.id })));
      setSummary(sum);
    } catch (e) { message.error('Failed to load receivables'); }
    finally { setLoading(false); }
  };

  const [syncing, setSyncing] = React.useState(false);
  const syncFromTally = async () => {
    setSyncing(true);
    try {
      const result = await api.accounts.syncTally();
      message.success(`Synced ${result.synced} of ${result.total} invoices from Tally.`);
      fetchAll();
    } catch (e) {
      message.error('Tally sync failed: ' + e.message);
    } finally {
      setSyncing(false);
    }
  };

  // --- Compute summary cards ---
  const summaryCards = useMemo(() => {
    if (!summary) return [];
    const total = Number(summary.total_receivables || 0);
    const overdue = Number(summary.overdue || 0);
    const dueSoon = Number(summary.due_soon || 0);
    const notSent = Number(summary.invoice_not_sent || 0);
    const partial = Number(summary.partially_paid || 0);
    const paid = Number(summary.paid || 0);
    return [
      { icon: IndianRupee, label: 'Total Receivables', value: total, color: 'brand', fmt: true },
      { icon: AlertCircle, label: 'Overdue', value: overdue, color: 'red', fmt: true },
      { icon: Clock, label: 'Due Soon', value: dueSoon, color: 'amber', fmt: true },
      { icon: FileClock, label: 'Invoice Not Sent', value: summary.invoice_not_sent_count || 0, extra: notSent, color: 'purple', fmt: false },
      { icon: Percent, label: 'Partially Paid', value: partial, color: 'blue', fmt: true },
      { icon: CheckCircle, label: 'Paid', value: paid, color: 'green', fmt: true },
    ];
  }, [summary]);

  const fmt = (v) => v >= 100000 ? `₹${(v/100000).toFixed(1)}L` : `₹${v.toLocaleString('en-IN')}`;

  // --- Filtered data ---
  const filtered = useMemo(() => {
    let d = data;
    if (statusFilter !== 'ALL') d = d.filter(r => r.status === statusFilter);
    if (search) {
      const q = search.toLowerCase();
      d = d.filter(r => (r.customer_name || '').toLowerCase().includes(q) || (r.invoice_no || '').toLowerCase().includes(q));
    }
    return d;
  }, [data, statusFilter, search]);

  const totalSelectedAmount = filtered.filter(r => selectedIds.includes(r.id)).reduce((s, r) => s + Number(r.outstanding_amount || 0), 0);

  // --- Actions ---
  const actionSendInvoice = async (ids) => {
    setSending(true);
    try {
      const res = await api.reminders.sendInvoice(ids);
      const sent = res.results.filter(r => !r.skipped).length;
      const skipped = res.results.filter(r => r.skipped).length;
      message.success(`Invoice sent to ${sent} customer(s). ${skipped > 0 ? `(${skipped} skipped — already sent)` : ''}`);
      setSelectedIds([]); fetchAll();
    } catch (e) { message.error(e.message); }
    finally { setSending(false); }
  };

  const actionSendReminder = async (ids, channel) => {
    // Check duplicates first
    const eligible = ids.filter(id => {
      const r = data.find(d => d.id === id);
      return r && Number(r.outstanding_amount) > 0;
    });
    const ineligible = ids.filter(id => !eligible.includes(id));
    const ineligibleDetails = ineligible.map(id => {
      const r = data.find(d => d.id === id);
      return r ? `${r.invoice_no}: already paid` : 'unknown';
    });

    if (ineligible.length > 0) {
      setDupModal({
        message: `${ids.length} selected, ${eligible.length} eligible, ${ineligible.length} skipped.`,
        reasons: ineligibleDetails,
        eligibleIds: eligible,
        channel,
      });
      return;
    }

    await doSendReminder(eligible, channel, false);
  };

  const doSendReminder = async (ids, channel, force) => {
    setSending(true);
    setDupModal(null);
    try {
      // Try Pucho webhook first
      const webhookUrl = WEBHOOK_URLS[channel];
      let webhookOk = false;
      if (webhookUrl) {
        try {
          const rows = ids.map(id => data.find(d => d.id === id)).filter(Boolean);
          const payload = { channel, reminders: rows.map(r => ({
            customerName: r.customer_name || '',
            invoiceNo: r.invoice_no || '',
            amount: Number(r.outstanding_amount || r.invoice_amount || 0),
            dueDate: r.due_date || '',
            overdueDays: Number(r.overdue_days || 0),
            email: r.email || '',
            phone: r.phone || '',
          }))};
          await fetch(webhookUrl, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
          webhookOk = true;
        } catch (whErr) { console.warn('[Receivables] Webhook failed, falling back to backend:', whErr.message); }
      }

      if (webhookOk) {
        message.success(`Sent ${ids.length} reminder(s) via Magenta workflow.`);
        setSelectedIds([]); fetchAll();
        return;
      }

      // Fallback to backend API
      const res = await api.reminders.send(ids, channel, force);
      const dupCount = (res.duplicates || []).length;
      if (dupCount > 0 && !force) {
        setPendingAction({ ids, channel });
        setDupModal({
          message: `Some reminders were recently sent. ${dupCount} duplicate(s) detected.`,
          reasons: (res.duplicates || []).map(d => `${d.invoice_no}: already sent via ${d.channel} ${d.hoursAgo}h ago`),
          eligibleIds: ids,
          channel,
          hasDup: true,
        });
        return;
      }
      const sent = (res.results || []).filter(r => r.status === 'sent' || r.status === 'pending').length;
      const failed = (res.results || []).filter(r => r.status === 'failed').length;
      message.success(`Sent ${sent} reminder(s). ${failed > 0 ? `${failed} failed.` : ''}`);
      setSelectedIds([]); fetchAll();
    } catch (e) { message.error(e.message); }
    finally { setSending(false); }
  };

  const showComms = async (receivableId) => {
    try {
      const history = await api.reminders.communicationHistory(receivableId);
      setCommHistory(history);
      setCommModal(receivableId);
    } catch (e) { message.error('Failed to load communication history'); }
  };

  // --- Columns ---
  const columns = [
    {
      title: '', dataIndex: 'id', key: 'select', width: 40, fixed: 'left',
      render: (id) => <Checkbox checked={selectedIds.includes(id)} onChange={(e) => {
        setSelectedIds(e.target.checked ? [...selectedIds, id] : selectedIds.filter(i => i !== id));
      }} />
    },
    { title: 'Customer', dataIndex: 'customer_name', key: 'customer', fixed: 'left', width: 160,
      render: (v, r) => (
        <button onClick={() => navigate(`/customer/${encodeURIComponent(v)}/receipts`)} className="text-left hover:text-brand-600 transition-colors">
          <span className="font-medium text-text-primary text-xs">{v}</span>
          {r.health_status && (
            <Tag className="ml-1 scale-75 origin-left" color={r.health_status === 'active' ? 'green' : r.health_status === 'at_risk' ? 'orange' : 'red'}>
              {r.health_status.replace('_', ' ')}
            </Tag>
          )}
        </button>
      )
    },
    { title: 'Invoice', dataIndex: 'invoice_no', key: 'invoice', width: 120, render: v => <span className="text-text-secondary text-xs font-mono">{v}</span> },
    { title: 'Inv Date', dataIndex: 'invoice_date', key: 'invDate', width: 110, render: v => <span className="text-text-secondary text-xs">{v ? new Date(v).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }) : '—'}</span> },
    { title: 'Due Date', dataIndex: 'due_date', key: 'dueDate', width: 110, render: v => {
      if (!v) return '—';
      const d = new Date(v);
      const days = Math.round((d.getTime() - Date.now()) / 86400000);
      return <span className={`text-xs font-medium ${days < 0 ? 'text-red-600' : days === 0 ? 'text-amber-600' : 'text-text-secondary'}`}>
        {d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
        {days < 0 ? ` (${Math.abs(days)}d)` : days === 0 ? ' (today)' : ''}
      </span>;
    }},
    { title: 'Amount', dataIndex: 'invoice_amount', key: 'amount', width: 110,
      render: (v) => <span className="font-bold text-text-primary text-xs">₹{Number(v || 0).toLocaleString('en-IN')}</span> },
    { title: 'Paid', dataIndex: 'paid_amount', key: 'paid', width: 100,
      render: (v) => <span className="text-green-600 font-medium text-xs">{Number(v) > 0 ? `₹${Number(v).toLocaleString('en-IN')}` : '—'}</span> },
    { title: 'Outstanding', dataIndex: 'outstanding_amount', key: 'outstanding', width: 110,
      render: (v, r) => {
        const out = Number(v || 0);
        if (out <= 0) return <span className="text-green-600 font-bold text-xs">Paid</span>;
        return <span className={`font-bold text-xs ${r.overdue_days > 0 ? 'text-red-600' : 'text-text-primary'}`}>₹{out.toLocaleString('en-IN')}</span>;
      }},
    { title: 'Status', dataIndex: 'status', key: 'status', width: 140,
      render: (v) => <Tag color={STATUS_COLORS[v]} icon={statusIcon(v)} className="text-[11px]">{STATUS_LABELS[v] || v}</Tag> },
    { title: 'Sent', dataIndex: 'invoice_sent', key: 'sent', width: 60, align: 'center',
      render: (v) => v ? <CheckCircle className="w-4 h-4 text-green-500 mx-auto" /> : <AlertCircle className="w-4 h-4 text-red-400 mx-auto" /> },
    { title: 'Last Reminder', dataIndex: 'last_reminder_date', key: 'lastReminder', width: 120,
      render: (v, r) => {
        if (!v) return <span className="text-text-muted text-xs">—</span>;
        const d = new Date(v);
        return <span className="text-xs text-text-secondary">{d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })} ({r.reminder_count || 0})</span>;
      }},
    { title: 'Contact', key: 'contact', width: 90, align: 'center',
      render: (_, r) => (
        <div className="flex items-center justify-center gap-1.5">
          {r.has_email ? <Mail className="w-3.5 h-3.5 text-blue-500" /> : <Mail className="w-3.5 h-3.5 text-gray-300" />}
          {r.has_whatsapp ? <Phone className="w-3.5 h-3.5 text-green-500" /> : <Phone className="w-3.5 h-3.5 text-gray-300" />}
        </div>
      )
    },
    { title: 'AI Recommendation', dataIndex: 'recommendation', key: 'recommendation', width: 155,
      render: (v, r) => (
        <Tooltip title={r.recommendation_reason || ''}>
          <Tag color={v === 'SEND_BOTH' ? 'red' : v === 'SEND_INVOICE' ? 'purple' : v === 'NO_ACTION' ? 'default' : 'blue'}
            icon={ACTION_ICONS[v]} className="text-[11px] cursor-default">
            {ACTION_LABELS[v] || v}
          </Tag>
        </Tooltip>
      )
    },
    {
      title: '', key: 'actions', width: 50, fixed: 'right',
      render: (_, r) => {
        const items = [];
        if (!r.invoice_sent) items.push({ key: 'send-invoice', icon: <FileText className="w-3.5 h-3.5" />, label: 'Send Invoice' });
        if (r.outstanding_amount > 0 && r.invoice_sent) {
          if (r.has_email) items.push({ key: 'email', icon: <Mail className="w-3.5 h-3.5" />, label: 'Send Email' });
          if (r.has_whatsapp) items.push({ key: 'whatsapp', icon: <Phone className="w-3.5 h-3.5" />, label: 'Send WhatsApp' });
          if (r.has_email && r.has_whatsapp) items.push({ key: 'both', icon: <Send className="w-3.5 h-3.5" />, label: 'Send Both' });
        }
        items.push({ key: 'history', icon: <History className="w-3.5 h-3.5" />, label: 'History' });

        return (
          <Dropdown menu={{ items: items.map(i => ({ key: i.key, icon: i.icon, label: i.label, onClick: () => {
            if (i.key === 'send-invoice') actionSendInvoice([r.id]);
            else if (i.key === 'email') actionSendReminder([r.id], 'email');
            else if (i.key === 'whatsapp') actionSendReminder([r.id], 'whatsapp');
            else if (i.key === 'both') actionSendReminder([r.id], 'both');
            else if (i.key === 'history') showComms(r.id);
          }})) }} trigger={['click']}>
            <Button type="text" size="small" icon={<MoreHorizontal className="w-4 h-4" />} />
          </Dropdown>
        );
      }
    },
  ];

  // --- Status filter tabs ---
  const statusTabs = [
    { key: 'ALL', label: `All (${data.length})` },
    ...['INVOICE_NOT_SENT', 'DUE_SOON', 'DUE_TODAY', 'PAYMENT_PENDING', 'PARTIALLY_PAID', 'OVERDUE', 'PAID'].map(s => ({
      key: s, label: `${STATUS_LABELS[s]} (${data.filter(r => r.status === s).length})`
    }))
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Receivables</h1>
          <p className="text-xs text-text-tertiary">Invoice tracking, payment reminders & AI-powered collections</p>
        </div>
        <div className="flex items-center gap-2">
          <Button icon={<History className="w-4 h-4" />} onClick={fetchAll} loading={loading} className="rounded-xl">
            Refresh
          </Button>
          <Button icon={<Send className="w-4 h-4" />} onClick={syncFromTally} loading={syncing} className="rounded-xl">
            Sync from Tally
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
        {summaryCards.map((kpi) => {
          const colorMap = { brand: 'bg-brand-50 text-brand-600', red: 'bg-red-50 text-red-500', amber: 'bg-amber-50 text-amber-600', purple: 'bg-purple-50 text-purple-600', blue: 'bg-blue-50 text-blue-500', green: 'bg-green-50 text-green-600' };
          return (
            <div key={kpi.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${colorMap[kpi.color] || ''}`}>
                <kpi.icon className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-text-primary truncate">{kpi.fmt ? fmt(kpi.value) : kpi.value}</p>
                <p className="text-[11px] text-text-muted truncate">{kpi.label}</p>
                {kpi.extra > 0 && <p className="text-[10px] text-text-muted">{fmt(kpi.extra)} outstanding</p>}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bulk Action Bar */}
      {selectedIds.length > 0 && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-brand-50 border border-brand-200 rounded-2xl p-4 mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-sm font-semibold text-brand-700">{selectedIds.length} selected</span>
            <span className="text-sm text-brand-600">Outstanding: ₹{totalSelectedAmount.toLocaleString('en-IN')}</span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Button size="small" icon={<FileText className="w-3.5 h-3.5" />} onClick={() => actionSendInvoice(selectedIds)}
              className="rounded-lg bg-white border-brand-200 text-brand-700 hover:bg-brand-100">Send Invoice</Button>
            <Button size="small" icon={<Mail className="w-3.5 h-3.5" />} onClick={() => actionSendReminder(selectedIds, 'email')}
              className="rounded-lg bg-white border-brand-200 text-brand-700 hover:bg-brand-100">Email</Button>
            <Button size="small" icon={<Phone className="w-3.5 h-3.5" />} onClick={() => actionSendReminder(selectedIds, 'whatsapp')}
              className="rounded-lg bg-white border-brand-200 text-brand-700 hover:bg-brand-100">WhatsApp</Button>
            <Button size="small" icon={<Send className="w-3.5 h-3.5" />} onClick={() => actionSendReminder(selectedIds, 'both')}
              className="rounded-lg bg-white border-brand-200 text-brand-700 hover:bg-brand-100">Both</Button>
          </div>
        </motion.div>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input type="text" placeholder="Search customer or invoice..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-surface-border rounded-xl text-sm focus:ring-2 focus:ring-brand-200 focus:border-brand-300 outline-none" />
        </div>
      </div>

      {/* Table + status tabs */}
      <div className="card p-5">
        <Tabs activeKey={statusFilter} onChange={(k) => { setStatusFilter(k); setSelectedIds([]); }} items={statusTabs.map(t => ({
          key: t.key, label: <span className="text-xs font-medium">{t.label}</span>,
          children: (
            <div className="overflow-x-auto custom-scrollbar">
              {loading ? (
                <div className="flex items-center justify-center py-16"><Spin size="large" /></div>
              ) : filtered.length === 0 ? (
                <Empty description={`No ${statusFilter === 'ALL' ? '' : STATUS_LABELS[statusFilter].toLowerCase()} receivables found`} />
              ) : (
                <Table columns={columns} dataSource={filtered} pagination={{ pageSize: 20, size: 'small', showTotal: (t, r) => `${r[0]}-${r[1]} of ${t}` }}
                  size="small" className="text-sm" scroll={{ x: 1500 }} />
              )}
            </div>
          )
        }))} />
      </div>

      {/* Duplicate Warning Modal */}
      <Modal title={<span className="flex items-center gap-2"><AlertTriangle className="w-5 h-5 text-amber-500" />Duplicate Reminder Warning</span>}
        open={!!dupModal} onCancel={() => setDupModal(null)}
        footer={[
          <Button key="cancel" onClick={() => setDupModal(null)}>Cancel</Button>,
          dupModal?.hasDup && <Button key="force" type="primary" danger onClick={() => doSendReminder(dupModal.eligibleIds, dupModal.channel, true)}>Send Anyway</Button>,
          !dupModal?.hasDup && <Button key="send" type="primary" onClick={() => doSendReminder(dupModal?.eligibleIds, dupModal?.channel, false)}>Send ({dupModal?.eligibleIds?.length || 0})</Button>,
        ]}>
        <p className="text-sm text-text-secondary mb-3">{dupModal?.message}</p>
        {dupModal?.reasons?.length > 0 && (
          <ul className="text-xs text-text-muted space-y-1 mb-3">
            {dupModal.reasons.map((r, i) => <li key={i} className="flex items-center gap-2">• {r}</li>)}
          </ul>
        )}
      </Modal>

      {/* Communication History Modal */}
      <Modal title="Communication History" open={!!commModal} onCancel={() => setCommModal(null)} footer={null} width={640}>
        {commHistory.length === 0 ? (
          <Empty description="No communication history for this receivable" />
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {commHistory.map((entry, i) => (
              <div key={i} className="flex items-start gap-3 p-3 bg-gray-50 rounded-xl text-sm">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${entry.status === 'sent' ? 'bg-green-100 text-green-600' : entry.status === 'failed' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'}`}>
                  {entry.channel === 'email' ? <Mail className="w-4 h-4" /> : entry.channel === 'whatsapp' ? <Phone className="w-4 h-4" /> : <FileText className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-text-primary capitalize">{entry.action_type?.replace('_', ' ') || entry.message_type || 'Message'}</span>
                    <Tag color={entry.status === 'sent' ? 'green' : entry.status === 'failed' ? 'red' : 'orange'} className="text-[10px]">{entry.status}</Tag>
                  </div>
                  <p className="text-xs text-text-muted mt-0.5">
                    {entry.channel?.toUpperCase()} → {entry.recipient || '—'}
                  </p>
                  <p className="text-xs text-text-muted mt-0.5">
                    {new Date(entry.sent_at).toLocaleString('en-IN')}
                  </p>
                  {entry.error_message && <p className="text-xs text-red-500 mt-1">{entry.error_message}</p>}
                  {entry.message && (
                    <details className="mt-1">
                      <summary className="text-xs text-brand-600 cursor-pointer">View message</summary>
                      <pre className="text-xs text-text-secondary mt-1 whitespace-pre-wrap bg-white p-2 rounded-lg border">{entry.message}</pre>
                    </details>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Modal>
    </motion.div>
  );
}