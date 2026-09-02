import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ConfigProvider } from 'antd';
import { AuthProvider, useAuth } from './context/AuthContext';
import DashboardLayout from './layouts/DashboardLayout';
import Login from './pages/Login';
import MissionControl from './pages/MissionControl';
import SalesIntelligence from './pages/SalesIntelligence';
import TargetTracking from './pages/TargetTracking';
import GeoSpatial from './pages/GeoSpatial';
import CustomerHealth from './pages/CustomerHealth';
import AccountsCockpit from './pages/AccountsCockpit';
import Receivables from './pages/Receivables';
import InventoryIntelligence from './pages/InventoryIntelligence';
import CrossSell from './pages/CrossSell';
import TrendLab from './pages/TrendLab';
import TaskCockpit from './pages/TaskCockpit';
import AdminPanel from './pages/AdminPanel';
import CustomerReceipts from './pages/CustomerReceipts';
import './index.css';

const antTheme = {
  token: {
    colorPrimary: '#B0707C',
    borderRadius: 16,
    fontFamily: '"Inter", sans-serif',
    colorBgContainer: '#FFFFFF',
    colorBgLayout: '#FAFAFA',
    colorText: '#2A2B38',
    colorTextSecondary: '#888888',
    colorBorderSecondary: '#F0F0F0',
  },
  components: {
    Card: {
      boxShadowTertiary: '0 4px 20px rgba(0, 0, 0, 0.03)',
    },
  }
};

function ProtectedRoute({ children }) {
  const { isAuthenticated, loading } = useAuth();
  if (loading) return <div className="flex items-center justify-center h-screen"><div className="animate-spin w-8 h-8 border-2 border-violet-500 border-t-transparent rounded-full" /></div>;
  if (!isAuthenticated) return <Navigate to="/login" />;
  return children;
}

function App() {
  return (
    <ConfigProvider theme={antTheme}>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route element={<ProtectedRoute><DashboardLayout /></ProtectedRoute>}>
            <Route index element={<MissionControl />} />
            <Route path="sales" element={<SalesIntelligence />} />
            <Route path="targets" element={<TargetTracking />} />
            <Route path="geo" element={<GeoSpatial />} />
            <Route path="customers" element={<CustomerHealth />} />
            <Route path="accounts" element={<AccountsCockpit />} />
            <Route path="receivables" element={<Receivables />} />
            <Route path="inventory" element={<InventoryIntelligence />} />
            <Route path="cross-sell" element={<CrossSell />} />
            <Route path="trend-lab" element={<TrendLab />} />
            <Route path="tasks" element={<TaskCockpit />} />
            <Route path="admin" element={<AdminPanel />} />
            <Route path="customer/:name/receipts" element={<CustomerReceipts />} />
          </Route>
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    </ConfigProvider>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);