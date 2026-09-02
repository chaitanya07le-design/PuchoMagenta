const BASE_URL = '/api';

async function request(endpoint, options = {}) {
  const token = localStorage.getItem('accessToken');
  const headers = { 'Content-Type': 'application/json', ...options.headers };
  if (token) headers['Authorization'] = `Bearer ${token}`;

  const res = await fetch(`${BASE_URL}${endpoint}`, { ...options, headers });

  if (res.status === 401) {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    window.location.href = '/login';
    throw new Error('Session expired');
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Request failed' }));
    throw new Error(err.error || err.message || 'Request failed');
  }

  return res.json();
}

export const api = {
  auth: {
    login: (data) => request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
    refresh: (refreshToken) => request('/auth/refresh', { method: 'POST', body: JSON.stringify({ refreshToken }) }),
    me: () => request('/auth/me'),
    logout: () => request('/auth/logout', { method: 'POST' }),
    forgotPassword: (email) => request('/auth/forgot-password', { method: 'POST', body: JSON.stringify({ email }) }),
    resetPassword: (token, newPassword) => request('/auth/reset-password', { method: 'POST', body: JSON.stringify({ token, newPassword }) }),
  },
  sales: {
    dashboard: (params) => request(`/sales/dashboard?${new URLSearchParams(params)}`),
    intelligence: () => request('/sales/intelligence'),
    geo: {
      states: () => request('/sales/geo/states'),
      pincodes: () => request('/sales/geo/pincodes'),
      customers: () => request('/sales/customers-geo'),
      customersLive: () => request('/sales/geo/customers-live'),
    },
    invoice: (id) => request(`/sales/invoices/${id}`),
    crossSellLive: () => request('/sales/cross-sell/live'),
    trendLabLive: () => request('/sales/trend-lab/live'),
    targets: (params) => request(`/sales/targets?${new URLSearchParams(params)}`),
    createTarget: (data) => request('/sales/targets', { method: 'POST', body: JSON.stringify(data) }),
    updateTarget: (id, data) => request(`/sales/targets/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  },
  accounts: {
    dashboard: () => request('/accounts/dashboard'),
    receivables: () => request('/accounts/receivables/aging'),
    payables: () => request('/accounts/payables'),
    interest: () => request('/accounts/interest-summary'),
    cockpitLive: () => request('/accounts/cockpit-live'),
    receivablesLive: () => request('/accounts/receivables/live'),
    syncTally: () => request('/accounts/receivables/sync-tally', { method: 'POST' }),
  },
  inventory: {
    dashboard: () => request('/inventory/dashboard'),
    stockMovement: () => request('/inventory/stock-movement'),
    product360: (params) => request(`/inventory/product-360?${new URLSearchParams(params)}`),
    inventoryLive: () => request('/inventory/live'),
  },
  tasks: {
    dashboard: () => request('/tasks/dashboard'),
    list: (params) => request(`/tasks?${new URLSearchParams(params)}`),
    create: (data) => request('/tasks', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => request(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(data) }),
  },
  customers: {
    dashboard: () => request('/customers/dashboard'),
    list: (params) => request(`/customers?${new URLSearchParams(params)}`),
    get360: (id) => request(`/customers/${id}/360`),
    healthLive: () => request('/customers/health-live'),
    customerReceipts: (name) => request(`/accounts/customer/${encodeURIComponent(name)}/receipts`),
  },
  reminders: {
    list: () => request('/reminders'),
    summary: () => request('/reminders/summary'),
    overdue: () => request('/reminders/overdue'),
    send: (receivableIds, channel, force) => request('/reminders/send', { method: 'POST', body: JSON.stringify({ receivableIds, channel, force }) }),
    sendInvoice: (receivableIds) => request('/reminders/send-invoice', { method: 'POST', body: JSON.stringify({ receivableIds }) }),
    history: () => request('/reminders/history'),
    communicationHistory: (id) => request(`/reminders/${id}/history`),
  },
  admin: {
    users: () => request('/admin/users'),
    auditLogs: (params) => request(`/admin/audit-logs?${new URLSearchParams(params)}`),
    syncLogs: () => request('/admin/sync-logs'),
    crossSell: () => request('/admin/cross-sell'),
  },
  dashboard: {
    overview: () => request('/dashboard'),
    overviewLive: () => request('/dashboard/live'),
  },
};