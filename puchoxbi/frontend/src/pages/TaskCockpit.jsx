import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Table, Button, Select, Calendar, Radio, Input, Modal, Form, DatePicker } from 'antd';
import {
  CheckCircle, Clock, AlertTriangle, Users, Calendar as CalendarIcon,
  List as ListIcon, Search, X
} from 'lucide-react';
import dayjs from 'dayjs';
import { toast } from 'sonner';
import { cn } from '../utils/cn';
import { api } from '../utils/api';

const container = { animate: { transition: { staggerChildren: 0.06 } } };
const itemV = { initial: { opacity: 0, y: 16, scale: 0.96 }, animate: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 400, damping: 30 } } };

const today = dayjs();
const d = (day) => today.set('date', day).format('YYYY-MM-DD');

const typeColors = { Collection: '#E89D9D', Dispatch: '#A3C8E1', 'Follow Up': '#F5D78B', Sales: '#A0D296', Inventory: '#B0707C', Compliance: '#8BA8A4' };
const statusConfig = {
  Overdue:       { color: '#b91c1c', bg: '#fef2f2' },
  Open:          { color: '#1d4ed8', bg: '#eff6ff' },
  'In Progress': { color: '#b54708', bg: '#fffbeb' },
  Completed:     { color: '#0d7d4a', bg: '#ecfdf5' },
};

const seedTasks = [
  { key: '1', type: 'Collection', title: 'Follow up on overdue payment', customer: 'Megha Compusoft', assignee: 'Rajesh', priority: 1, status: 'Overdue', dueDate: d(15), carry: 2 },
  { key: '2', type: 'Dispatch', title: 'Ship order #INV-234', customer: 'Reliance Digital', assignee: 'Priya', priority: 2, status: 'Open', dueDate: d(18), carry: 0 },
  { key: '3', type: 'Follow Up', title: 'Payment reminder D+7', customer: 'Tata Consulting', assignee: 'Rajesh', priority: 3, status: 'In Progress', dueDate: d(19), carry: 1 },
  { key: '4', type: 'Collection', title: '₹5.5L overdue collection', customer: 'Adani Green', assignee: 'Amit', priority: 1, status: 'Overdue', dueDate: d(10), carry: 3 },
  { key: '5', type: 'Sales', title: 'Quarterly review prep', customer: 'HDFC Bank', assignee: 'Sneha', priority: 4, status: 'Open', dueDate: d(22), carry: 0 },
  { key: '6', type: 'Inventory', title: 'Dead stock clearance', customer: '-', assignee: 'Vikram', priority: 3, status: 'Open', dueDate: d(25), carry: 0 },
  { key: '7', type: 'Compliance', title: 'GSTR-1 data validation', customer: '-', assignee: 'Sneha', priority: 2, status: 'Completed', dueDate: d(14), carry: 0 },
  { key: '8', type: 'Collection', title: 'Collect pending ₹2L cheque', customer: 'Sun Pharma', assignee: 'Rajesh', priority: 2, status: 'Open', dueDate: d(20), carry: 0 },
  { key: '9', type: 'Dispatch', title: 'Urgent shipment to Bangalore', customer: 'Infosys Ltd', assignee: 'Priya', priority: 1, status: 'In Progress', dueDate: d(17), carry: 1 },
  { key: '10', type: 'Sales', title: 'New product demo', customer: 'Maruti Suzuki', assignee: 'Amit', priority: 3, status: 'Open', dueDate: d(28), carry: 0 },
];

export default function TaskCockpit() {
  const [viewMode, setViewMode] = useState('list');
  const [typeFilter, setTypeFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [assigneeFilter, setAssigneeFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTask, setSelectedTask] = useState(null);

  const [allTasks, setAllTasks] = useState(seedTasks);
  const [isNewTaskOpen, setIsNewTaskOpen] = useState(false);
  const [form] = Form.useForm();

  useEffect(() => {
    api.tasks.list({})
      .then(dbTasks => {
        if (dbTasks && dbTasks.length > 0) {
          setAllTasks(dbTasks.map(t => ({
            key: t.id,
            type: t.task_type || 'Follow Up',
            title: t.title,
            customer: t.customer_name || '-',
            assignee: t.assignee_name || '-',
            priority: t.priority,
            status: t.status === 'completed' ? 'Completed' : t.status === 'overdue' ? 'Overdue' : t.status === 'in_progress' ? 'In Progress' : 'Open',
            dueDate: t.due_date,
            carry: t.carried_forward || 0,
          })));
        }
      })
      .catch(err => console.error('Failed to fetch tasks:', err));
  }, []);

  const handleDone = async (e, record) => {
    e.stopPropagation();
    try {
      if (record.key.length > 10) { // If it's a real UUID from DB
        await api.tasks.update(record.key, { status: 'completed' });
      }
      setAllTasks(prev => prev.map(t => t.key === record.key ? { ...t, status: 'Completed' } : t));
      setSelectedTask(prev => prev?.key === record.key ? { ...prev, status: 'Completed' } : prev);
      toast.success(`Task "${record.title}" marked as Completed!`);
    } catch (err) {
      toast.error('Failed to update task on server');
    }
  };

  const cols = [
    { title: 'Type', dataIndex: 'type', key: 'type', width: 120,
      render: (t) => (
        <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-semibold"
          style={{ background: typeColors[t] + '15', color: typeColors[t] }}>
          <span className="w-1.5 h-1.5 rounded-full" style={{ background: typeColors[t] }} />
          {t}
        </span>
      )},
    { title: 'Task', dataIndex: 'title', key: 'title', ellipsis: true, className: 'text-text-primary font-medium text-xs' },
    { title: 'Customer', dataIndex: 'customer', key: 'customer', ellipsis: true, className: 'text-text-secondary text-xs' },
    { title: 'Assignee', dataIndex: 'assignee', key: 'assignee', width: 100, className: 'text-text-secondary text-xs' },
    { title: 'Priority', dataIndex: 'priority', key: 'priority', sorter: (a, b) => a.priority - b.priority, width: 80,
      render: (p) => {
        const c = p === 1 ? '#ef4444' : p === 2 ? '#f59e0b' : p === 3 ? '#3b82f6' : '#9ca3af';
        return <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg text-xs font-bold" style={{ background: c + '15', color: c }}>P{p}</span>;
      }},
    { title: 'Status', dataIndex: 'status', key: 'status', width: 120,
      render: (s) => (
        <span className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg text-xs font-semibold"
          style={{ background: statusConfig[s]?.bg, color: statusConfig[s]?.color }}>
          <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: statusConfig[s]?.color }} />
          {s}
        </span>
      )},
    { title: 'Due', dataIndex: 'dueDate', key: 'dueDate', width: 120,
      render: (date) => {
        const d = dayjs(date);
        const isOverdue = d.isBefore(today, 'day');
        return <span className={`text-xs font-medium ${isOverdue ? 'text-intent-danger-text' : 'text-text-secondary'}`}>{d.format('DD MMM')}</span>;
      }},
    { title: 'Carried', dataIndex: 'carry', key: 'carry', width: 80,
      render: (c) => c > 0
        ? <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-intent-warning-bg text-intent-warning-text text-xs font-bold">{c}×</span>
        : <span className="text-text-tertiary">—</span>
    },
    { title: '', key: 'action', width: 100,
      render: (_, record) => (
        <div className="flex gap-1">
          <Button size="small" type="primary" ghost disabled={record.status === 'Completed'} className="text-xs" onClick={(e) => handleDone(e, record)}>
            {record.status === 'Completed' ? '✓ Done' : 'Done'}
          </Button>
        </div>
      )},
  ];

  const handleCreateTask = async () => {
    try {
      const values = await form.validateFields();
      const taskTypeMap = { Collection: 'collection', Dispatch: 'dispatch', 'Follow Up': 'follow_up', Sales: 'sales', Inventory: 'inventory', Compliance: 'compliance' };
      const payload = {
        taskType: taskTypeMap[values.type] || values.type.toLowerCase(),
        title: values.title,
        priority: values.priority,
        dueDate: values.dueDate ? values.dueDate.format('YYYY-MM-DD') : today.format('YYYY-MM-DD'),
        assignee: values.assignee,
      };
      const res = await api.tasks.create(payload);
      
      const newTask = {
        key: res.id,
        type: res.task_type || values.type,
        title: res.title || values.title,
        customer: values.customer || '-',
        assignee: values.assignee || 'Unassigned',
        priority: res.priority || values.priority,
        status: 'Open',
        dueDate: res.due_date || payload.dueDate,
        carry: 0,
      };
      setAllTasks(prev => [newTask, ...prev]);
      form.resetFields();
      setIsNewTaskOpen(false);
      toast.success('New task created successfully!');
    } catch (err) {
      toast.error('Failed to create task');
    }
  };

  const uniqueAssignees = [...new Set(allTasks.map(t => t.assignee))];

  const filteredTasks = useMemo(() => {
    return allTasks.filter(t => {
      const matchType = typeFilter === 'all' || t.type.toLowerCase() === typeFilter;
      let matchStatus = true;
      if (statusFilter !== 'all') {
        if (statusFilter === 'carried') matchStatus = t.carry > 0;
        else if (statusFilter === 'open tasks') matchStatus = t.status === 'Open' || t.status === 'In Progress';
        else matchStatus = t.status.toLowerCase() === statusFilter;
      }
      const matchAssignee = assigneeFilter === 'all' || t.assignee.toLowerCase() === assigneeFilter;
      const matchSearch = searchQuery === '' ||
        t.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.customer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchType && matchStatus && matchAssignee && matchSearch;
    });
  }, [typeFilter, statusFilter, assigneeFilter, searchQuery]);

  // Computed KPIs
  const openCount = allTasks.filter(t => t.status === 'Open' || t.status === 'In Progress').length;
  const overdueCount = allTasks.filter(t => t.status === 'Overdue').length;
  const completedCount = allTasks.filter(t => t.status === 'Completed').length;
  const carriedCount = allTasks.filter(t => t.carry > 0).length;

  const cellRender = (value, info) => {
    if (info.type === 'date') {
      const dayTasks = filteredTasks.filter(t => dayjs(t.dueDate).isSame(value, 'day'));
      if (dayTasks.length === 0) return null;
      return (
        <div className="space-y-1 mt-1">
          {dayTasks.slice(0, 3).map((item) => (
            <div
              key={item.key}
              className="text-[10px] leading-tight truncate px-1.5 py-0.5 rounded cursor-pointer hover:opacity-80 transition-opacity"
              style={{ background: typeColors[item.type] + '15', color: typeColors[item.type], fontWeight: 600 }}
              onClick={(e) => { e.stopPropagation(); setSelectedTask(item); }}
              title={`${item.type}: ${item.title}`}
            >
              {item.title}
            </div>
          ))}
          {dayTasks.length > 3 && (
            <p className="text-[10px] text-text-tertiary font-medium px-1">+{dayTasks.length - 3} more</p>
          )}
        </div>
      );
    }
    return info.originNode;
  };

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-4">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Task Cockpit</h1>
          <p className="text-xs text-text-tertiary">Manage assignments and deadlines</p>
        </div>
        <button className="btn-primary" onClick={() => setIsNewTaskOpen(true)}>+ New Task</button>
      </div>

      {/* ── KPI Cards ── */}
      <motion.div className="grid grid-cols-2 lg:grid-cols-4 gap-4" variants={container} initial="initial" animate="animate">
        {[
          { icon: Clock, label: 'Open Tasks', value: openCount, iconBg: 'bg-brand-100', iconColor: 'text-brand-600', change: '+12', filterKey: 'open tasks' },
          { icon: AlertTriangle, label: 'Overdue', value: overdueCount, iconBg: 'bg-intent-danger-bg', iconColor: 'text-intent-danger-text', change: overdueCount > 0 ? `${overdueCount} critical` : 'None', filterKey: 'overdue' },
          { icon: CheckCircle, label: 'Completed', value: completedCount, iconBg: 'bg-intent-success-bg', iconColor: 'text-intent-success-text', change: '+3 today', filterKey: 'completed' },
          { icon: Users, label: 'Carried Forward', value: carriedCount, iconBg: 'bg-intent-warning-bg', iconColor: 'text-intent-warning-text', change: carriedCount > 0 ? 'Needs attention' : 'Clear', filterKey: 'carried' },
        ].map((kpi) => (
          <motion.div key={kpi.label} variants={itemV} whileHover={{ y: -4 }}
            onClick={() => setStatusFilter(statusFilter === kpi.filterKey ? 'all' : kpi.filterKey)}
            className={cn("card p-4 transition-all cursor-pointer", statusFilter === kpi.filterKey ? 'ring-2 ring-brand-500' : 'hover:shadow-md')}>
            <div className="flex items-start justify-between mb-3">
              <div className={`w-9 h-9 rounded-xl ${kpi.iconBg} flex items-center justify-center`}>
                <kpi.icon className={`w-4 h-4 ${kpi.iconColor}`} />
              </div>
              <span className="text-[10px] uppercase tracking-wider font-bold text-text-tertiary">{kpi.change}</span>
            </div>
            <h2 className="text-2xl font-bold text-text-primary leading-tight">{kpi.value}</h2>
            <p className="text-xs text-text-secondary mt-1">{kpi.label}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* ── Status Filter Pills ── */}
      <div className="flex flex-wrap gap-2">
        {[
          { key: 'all', label: 'All Tasks', count: allTasks.length, color: '#374151' },
          ...Object.entries(statusConfig).map(([k, v]) => ({
            key: k.toLowerCase(), label: k, count: allTasks.filter(t => t.status === k).length, color: v.color,
          })),
        ].map(pill => (
          <button
            key={pill.key}
            onClick={() => setStatusFilter(statusFilter === pill.key ? 'all' : pill.key)}
            className={cn("px-3 py-1.5 rounded-full text-xs font-semibold border transition-all flex items-center gap-1.5",
              statusFilter === pill.key ? 'text-white border-transparent shadow-md' : 'bg-white border-surface-border hover:border-text-tertiary'
            )}
            style={statusFilter === pill.key
              ? { background: pill.color, borderColor: pill.color }
              : { color: pill.color }
            }
          >
            <span className="w-2 h-2 rounded-full" style={{ background: pill.color }} />
            {pill.label} ({pill.count})
          </button>
        ))}
      </div>

      {/* ── Main Table / Calendar Panel ── */}
      <motion.div variants={itemV} initial="initial" animate="animate"
        className="card p-0 overflow-hidden flex flex-col">

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 p-4 border-b border-surface-border">
          <div className="flex items-center gap-3">
            <h3 className="text-base font-bold text-text-primary">All Tasks</h3>
            <span className="text-xs font-medium text-text-tertiary bg-surface-secondary px-2 py-0.5 rounded-full">
              {filteredTasks.length} of {allTasks.length}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Input
              placeholder="Search tasks..."
              prefix={<Search className="w-3.5 h-3.5 text-text-tertiary" />}
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              allowClear
              style={{ width: 180 }}
              size="middle"
            />
            <Select value={typeFilter} onChange={setTypeFilter} style={{ width: 130 }} size="middle" options={[
              { value: 'all', label: 'All Types' },
              ...Object.keys(typeColors).map(t => ({ value: t.toLowerCase(), label: t })),
            ]} />
            <Select value={assigneeFilter} onChange={setAssigneeFilter} style={{ width: 130 }} size="middle" options={[
              { value: 'all', label: 'All Assignees' },
              ...uniqueAssignees.map(a => ({ value: a.toLowerCase(), label: a })),
            ]} />
            <Radio.Group value={viewMode} onChange={(e) => setViewMode(e.target.value)} optionType="button" buttonStyle="solid" size="middle">
              <Radio.Button value="list"><ListIcon className="w-3.5 h-3.5 inline mr-1 mb-0.5" />List</Radio.Button>
              <Radio.Button value="calendar"><CalendarIcon className="w-3.5 h-3.5 inline mr-1 mb-0.5" />Calendar</Radio.Button>
            </Radio.Group>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            {viewMode === 'list' ? (
              <motion.div key="list" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="overflow-x-auto custom-scrollbar p-2">
                <Table
                  columns={cols}
                  dataSource={filteredTasks}
                  pagination={{ pageSize: 10, showSizeChanger: false, showTotal: (total) => `${total} tasks` }}
                  size="middle"
                  className="text-sm min-w-[900px]"
                  rowClassName={(record) =>
                    record.status === 'Overdue'
                      ? 'bg-intent-danger-bg hover:bg-red-100'
                      : record.status === 'Completed'
                        ? 'bg-intent-success-bg hover:bg-green-100'
                        : ''
                  }
                  onRow={(record) => ({ onClick: () => setSelectedTask(record), className: 'cursor-pointer' })}
                  locale={{ emptyText: <div className="py-10 text-text-tertiary text-center"><Search className="w-8 h-8 mx-auto mb-2 opacity-30" /><p>No tasks match your filters</p></div> }}
                />
              </motion.div>
            ) : (
              <motion.div key="calendar" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.2 }} className="p-4">
                <div className="border border-surface-border rounded-xl bg-white">
                  <Calendar cellRender={cellRender} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {/* ── Selected Task Detail Drawer ── */}
      <AnimatePresence>
        {selectedTask && (
            <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="card p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-sm"
                  style={{ background: typeColors[selectedTask.type] }}>
                  {selectedTask.type.charAt(0)}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-primary">{selectedTask.title}</h3>
                  <p className="text-sm text-text-secondary">{selectedTask.customer} · Assigned to {selectedTask.assignee}</p>
                </div>
              </div>
              <button onClick={() => setSelectedTask(null)}
                className="w-8 h-8 rounded-lg bg-surface-secondary hover:bg-surface-tertiary flex items-center justify-center transition-colors">
                <X className="w-4 h-4 text-text-tertiary" />
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {[
                { label: 'Type', value: selectedTask.type, bg: typeColors[selectedTask.type] + '15', color: typeColors[selectedTask.type] },
                { label: 'Priority', value: `P${selectedTask.priority}`,
                  bg: selectedTask.priority === 1 ? '#fef2f2' : selectedTask.priority === 2 ? '#fffbeb' : '#eff6ff',
                  color: selectedTask.priority === 1 ? '#ef4444' : selectedTask.priority === 2 ? '#f59e0b' : '#3b82f6' },
                { label: 'Status', value: selectedTask.status, bg: statusConfig[selectedTask.status]?.bg, color: statusConfig[selectedTask.status]?.color },
                { label: 'Due Date', value: dayjs(selectedTask.dueDate).format('DD MMM YYYY'), bg: '#f4f4f5', color: '#3f3f46' },
                { label: 'Carried', value: selectedTask.carry > 0 ? `${selectedTask.carry}× forward` : 'Fresh', bg: selectedTask.carry > 0 ? '#fffbeb' : '#ecfdf5', color: selectedTask.carry > 0 ? '#f59e0b' : '#10b981' },
              ].map(item => (
                <div key={item.label} className="p-3 rounded-xl" style={{ background: item.bg }}>
                  <p className="text-[10px] font-bold text-text-tertiary uppercase tracking-wider">{item.label}</p>
                  <p className="text-sm font-bold mt-1" style={{ color: item.color }}>{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── New Task Modal ── */}
      <Modal
        title={<span className="font-bold text-text-primary">Create New Task</span>}
        open={isNewTaskOpen}
        onCancel={() => { setIsNewTaskOpen(false); form.resetFields(); }}
        onOk={handleCreateTask}
        okText="Create Task"
        okButtonProps={{ className: 'bg-brand-600' }}
        cancelText="Cancel"
        width={520}
      >
        <Form form={form} layout="vertical" className="mt-4">
          <Form.Item name="title" label={<span className="text-text-secondary text-xs font-medium">Task Title</span>} rules={[{ required: true, message: 'Please enter a task title' }]}>
            <Input placeholder="e.g. Follow up on overdue payment" size="large" />
          </Form.Item>
          <div className="grid grid-cols-2 gap-3">
            <Form.Item name="type" label={<span className="text-text-secondary text-xs font-medium">Task Type</span>} rules={[{ required: true, message: 'Select a type' }]}>
              <Select size="large" placeholder="Select type" options={Object.keys(typeColors).map(t => ({ value: t, label: t }))} />
            </Form.Item>
            <Form.Item name="priority" label={<span className="text-text-secondary text-xs font-medium">Priority</span>} rules={[{ required: true, message: 'Select priority' }]}>
              <Select size="large" placeholder="Select priority" options={[
                { value: 1, label: 'P1 - Critical' },
                { value: 2, label: 'P2 - High' },
                { value: 3, label: 'P3 - Medium' },
                { value: 4, label: 'P4 - Low' },
              ]} />
            </Form.Item>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Form.Item name="assignee" label={<span className="text-text-secondary text-xs font-medium">Assignee</span>} rules={[{ required: true, message: 'Enter assignee name' }]}>
              <Select size="large" placeholder="Select assignee" options={uniqueAssignees.map(a => ({ value: a, label: a }))} />
            </Form.Item>
            <Form.Item name="dueDate" label={<span className="text-text-secondary text-xs font-medium">Due Date</span>} rules={[{ required: true, message: 'Select due date' }]}>
              <DatePicker size="large" style={{ width: '100%' }} format="DD MMM YYYY" />
            </Form.Item>
          </div>
          <Form.Item name="customer" label={<span className="text-text-secondary text-xs font-medium">Customer (optional)</span>}>
            <Input placeholder="e.g. Megha Compusoft" size="large" />
          </Form.Item>
        </Form>
      </Modal>
    </motion.div>
  );
}