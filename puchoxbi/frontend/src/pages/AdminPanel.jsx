import React from 'react';
import { motion } from 'framer-motion';
import { Table, Tabs } from 'antd';
import { Users, Shield, History, Activity } from 'lucide-react';
import SummaryCard from '../components/shared/SummaryCard';

const users = [
  { key: '1', name: 'Administrator', email: 'admin@puchoxbi.com', role: 'Super Admin', branch: 'Mumbai HO', lastLogin: '2 mins ago', active: true },
];

const auditLogs = [
  { key: '1', user: 'admin@puchoxbi.com', action: 'login', entity: 'user', time: '2 mins ago' },
  { key: '2', user: 'admin@puchoxbi.com', action: 'view_invoice', entity: 'invoice', time: '12 mins ago' },
  { key: '3', user: 'admin@puchoxbi.com', action: 'update_task', entity: 'task', time: '25 mins ago' },
];

export default function AdminPanel() {
  const isSuperAdmin = true;

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <div className="flex items-center justify-between mb-5">
        <div>
          <h1 className="text-xl font-bold text-text-primary tracking-tight">Admin Panel</h1>
          <p className="text-xs text-text-tertiary">User management and audit logs</p>
        </div>
        <button className="btn-primary">Add New User</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 mb-6">
        {[
          { icon: Users, label: 'Total Users', value: 1, color: 'brand' },
          { icon: Shield, label: 'Roles', value: 1, color: 'blue' },
          { icon: Activity, label: 'Active Sessions', value: 1, color: 'green' },
          { icon: History, label: 'Audit Logs', value: '1,247', color: 'amber' },
        ].map((kpi) => (
          <motion.div key={kpi.label} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <SummaryCard title={kpi.label} value={kpi.value} icon={kpi.icon} color={kpi.color} />
          </motion.div>
        ))}
      </div>

      <motion.div className="card p-5"
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <Tabs defaultActiveKey="users" items={[
          { key: 'users', label: 'User Management', children: (
            <div className="overflow-x-auto custom-scrollbar">
              <Table dataSource={users} columns={[
                { title: 'Name', dataIndex: 'name', key: 'name', className: 'text-text-primary font-medium text-xs' },
                { title: 'Email', dataIndex: 'email', key: 'email', className: 'text-text-secondary text-xs' },
                { title: 'Role', dataIndex: 'role', key: 'role',
                  render: (r) => <span className={`badge ${r === 'Super Admin' ? 'bg-brand-600 text-white border-transparent' : r === 'Admin' ? 'badge-info' : 'badge-default'}`}>{r}</span> },
                { title: 'Branch', dataIndex: 'branch', key: 'branch', className: 'text-text-secondary text-xs' },
                { title: 'Last Login', dataIndex: 'lastLogin', key: 'lastLogin', className: 'text-text-secondary text-xs' },
                { title: 'Status', dataIndex: 'active', key: 'active',
                  render: (a) => <span className={`badge ${a ? 'badge-success' : 'badge-danger'}`}>{a ? 'Active' : 'Inactive'}</span> },
              ]} pagination={false} className="text-sm" />
            </div>
          )},
          { key: 'audit', label: 'Audit Logs', children: (
            <div className="overflow-x-auto custom-scrollbar">
              <Table dataSource={auditLogs} columns={[
                { title: 'User', dataIndex: 'user', key: 'user', className: 'text-text-primary font-medium text-xs' },
                { title: 'Action', dataIndex: 'action', key: 'action',
                  render: (a) => <span className="badge badge-default uppercase tracking-wider">{a.replace('_', ' ')}</span> },
                { title: 'Entity', dataIndex: 'entity', key: 'entity', className: 'text-text-secondary text-xs capitalize' },
                { title: 'Time', dataIndex: 'time', key: 'time', className: 'text-text-secondary text-xs' },
              ]} pagination={false} className="text-sm" />
            </div>
          )},
        ]} />
      </motion.div>
    </motion.div>
  );
}