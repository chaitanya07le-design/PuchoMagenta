import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useMappls } from '../hooks/useMappls';
import { motion, AnimatePresence } from 'framer-motion';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Radio, Select, Input, Breadcrumb, Slider, Table, Tag } from 'antd';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { MapPin, DollarSign, Users, TrendingUp, Globe, Search, X, ArrowUpRight, ArrowDownRight, Filter, BarChart3, ChevronRight, FileText, CreditCard, Clock, Building2 } from 'lucide-react';
import SummaryCard from '../components/shared/SummaryCard';
import { useGlobalFilter } from '../context/GlobalFilterContext';
import { api } from '../utils/api';

/* ═══════════════════════════════════════════════════════════════════════
   DATA
   ═══════════════════════════════════════════════════════════════════════ */

const indiaCustomers = [
  { id: 1, name: 'Megha Compusoft', lat: 18.5289, lng: 73.8744, city: 'Pune', region: 'Maharashtra', revenue: 5000000, outstanding: 120000, health: 'active', orders: 47, daysSinceBill: 2, creditLimit: 1000000, invoices: [{ id: 'INV-1001', date: '14 Jun 2026', amount: 250000, status: 'Paid' }, { id: 'INV-998', date: '08 Jun 2026', amount: 180000, status: 'Pending' }, { id: 'INV-992', date: '01 Jun 2026', amount: 320000, status: 'Paid' }] },
  { id: 2, name: 'Reliance Digital', lat: 19.0760, lng: 72.8777, city: 'Mumbai', region: 'Maharashtra', revenue: 8500000, outstanding: 850000, health: 'active', orders: 112, daysSinceBill: 5, creditLimit: 2000000, invoices: [{ id: 'INV-1003', date: '12 Jun 2026', amount: 450000, status: 'Paid' }, { id: 'INV-997', date: '06 Jun 2026', amount: 380000, status: 'Overdue' }] },
  { id: 3, name: 'Tata Consulting', lat: 23.0225, lng: 72.5714, city: 'Ahmedabad', region: 'Gujarat', revenue: 6200000, outstanding: 340000, health: 'active', orders: 68, daysSinceBill: 7, creditLimit: 1500000, invoices: [{ id: 'INV-999', date: '09 Jun 2026', amount: 280000, status: 'Pending' }] },
  { id: 4, name: 'Infosys Ltd', lat: 12.9716, lng: 77.5946, city: 'Bengaluru', region: 'Karnataka', revenue: 2800000, outstanding: 950000, health: 'at_risk', orders: 23, daysSinceBill: 42, creditLimit: 800000, invoices: [{ id: 'INV-985', date: '05 May 2026', amount: 120000, status: 'Overdue' }] },
  { id: 5, name: 'HDFC Bank', lat: 19.0176, lng: 72.8562, city: 'Mumbai', region: 'Maharashtra', revenue: 12000000, outstanding: 0, health: 'active', orders: 156, daysSinceBill: 1, creditLimit: 5000000, invoices: [{ id: 'INV-1005', date: '15 Jun 2026', amount: 680000, status: 'Paid' }] },
  { id: 6, name: 'Sun Pharma', lat: 22.3072, lng: 73.1812, city: 'Vadodara', region: 'Gujarat', revenue: 1100000, outstanding: 150000, health: 'inactive', orders: 5, daysSinceBill: 95, creditLimit: 500000, invoices: [{ id: 'INV-920', date: '13 Mar 2026', amount: 95000, status: 'Overdue' }] },
  { id: 7, name: 'Maruti Suzuki', lat: 28.4595, lng: 77.0266, city: 'Gurgaon', region: 'Haryana', revenue: 400000, outstanding: 50000, health: 'lost', orders: 2, daysSinceBill: 185, creditLimit: 200000, invoices: [{ id: 'INV-812', date: '13 Dec 2025', amount: 50000, status: 'Overdue' }] },
  { id: 8, name: 'Adani Green', lat: 23.0300, lng: 72.5800, city: 'Ahmedabad', region: 'Gujarat', revenue: 7200000, outstanding: 280000, health: 'at_risk', orders: 34, daysSinceBill: 55, creditLimit: 1200000, invoices: [{ id: 'INV-960', date: '22 Apr 2026', amount: 340000, status: 'Pending' }] },
  { id: 9, name: 'Wipro Tech', lat: 18.5400, lng: 73.8800, city: 'Pune', region: 'Maharashtra', revenue: 4800000, outstanding: 678000, health: 'active', orders: 89, daysSinceBill: 10, creditLimit: 1500000, invoices: [{ id: 'INV-995', date: '06 Jun 2026', amount: 220000, status: 'Paid' }] },
  { id: 10, name: 'Bajaj Auto', lat: 18.5100, lng: 73.8500, city: 'Pune', region: 'Maharashtra', revenue: 3200000, outstanding: 420000, health: 'active', orders: 45, daysSinceBill: 8, creditLimit: 900000, invoices: [{ id: 'INV-1000', date: '10 Jun 2026', amount: 180000, status: 'Pending' }] },
];

const globalCustomers = [
  { id: 101, name: 'Tech Solutions LLC', lat: 40.7128, lng: -74.0060, city: 'New York', region: 'USA', revenue: 25000000, outstanding: 0, health: 'active', orders: 89, daysSinceBill: 3, creditLimit: 5000000, invoices: [{ id: 'INV-G101', date: '13 Jun 2026', amount: 1200000, status: 'Paid' }] },
  { id: 102, name: 'Global Finance Inc', lat: 51.5074, lng: -0.1278, city: 'London', region: 'UK', revenue: 18000000, outstanding: 1200000, health: 'active', orders: 64, daysSinceBill: 7, creditLimit: 3000000, invoices: [{ id: 'INV-G102', date: '09 Jun 2026', amount: 800000, status: 'Pending' }] },
  { id: 103, name: 'Desert Retail Co', lat: 25.2048, lng: 55.2708, city: 'Dubai', region: 'UAE', revenue: 9500000, outstanding: 3500000, health: 'at_risk', orders: 31, daysSinceBill: 35, creditLimit: 2000000, invoices: [{ id: 'INV-G103', date: '12 May 2026', amount: 650000, status: 'Overdue' }] },
  { id: 104, name: 'Asia Logistics Hub', lat: 1.3521, lng: 103.8198, city: 'Singapore', region: 'Singapore', revenue: 32000000, outstanding: 0, health: 'active', orders: 142, daysSinceBill: 1, creditLimit: 8000000, invoices: [{ id: 'INV-G104', date: '15 Jun 2026', amount: 2100000, status: 'Paid' }] },
  { id: 105, name: 'Sydney Traders', lat: -33.8688, lng: 151.2093, city: 'Sydney', region: 'Australia', revenue: 4500000, outstanding: 4500000, health: 'inactive', orders: 8, daysSinceBill: 120, creditLimit: 1000000, invoices: [{ id: 'INV-G105', date: '15 Feb 2026', amount: 320000, status: 'Overdue' }] },
  { id: 106, name: 'Euro Manufacturing', lat: 48.8566, lng: 2.3522, city: 'Paris', region: 'France', revenue: 12000000, outstanding: 12000000, health: 'lost', orders: 3, daysSinceBill: 200, creditLimit: 2000000, invoices: [{ id: 'INV-G106', date: '28 Nov 2025', amount: 180000, status: 'Overdue' }] },
];

/* ═══════════════════════════════════════════════════════════════════════
   CONFIG & HELPERS
   ═══════════════════════════════════════════════════════════════════════ */

const healthConfig = {
  active:   { color: '#10b981', bg: '#ecfdf5', label: 'Active' },
  at_risk:  { color: '#f59e0b', bg: '#fffbeb', label: 'At Risk' },
  inactive: { color: '#6b7280', bg: '#f3f4f6', label: 'Inactive' },
  lost:     { color: '#ef4444', bg: '#fef2f2', label: 'Lost' },
};

const CHART_COLORS = ['#B0707C', '#E8D1D5', '#A0D296', '#5A7C60', '#A3C8E1', '#4A6F8F'];

const formatVal = (v, currency) => {
  if (currency === '$') {
    if (v >= 1000000) return `$${(v / 1000000).toFixed(1)}M`;
    if (v >= 1000) return `$${(v / 1000).toFixed(0)}K`;
    return `$${v}`;
  }
  if (v >= 10000000) return `₹${(v / 10000000).toFixed(2)}Cr`;
  if (v >= 100000) return `₹${(v / 100000).toFixed(1)}L`;
  if (v >= 1000) return `₹${(v / 1000).toFixed(0)}K`;
  return `₹${v}`;
};

const regionCenters = {
  Maharashtra: { lat: 19.0, lng: 73.5, zoom: 7 },
  Gujarat:     { lat: 22.6, lng: 72.8, zoom: 7 },
  Karnataka:   { lat: 14.5, lng: 75.7, zoom: 7 },
  Haryana:     { lat: 29.0, lng: 76.5, zoom: 7 },
  USA:         { lat: 39.8, lng: -98.6, zoom: 4 },
  UK:          { lat: 51.5, lng: -0.13, zoom: 6 },
  UAE:         { lat: 25.2, lng: 55.3, zoom: 8 },
  Singapore:   { lat: 1.35, lng: 103.82, zoom: 11 },
  Australia:   { lat: -25.3, lng: 134.8, zoom: 4 },
  France:      { lat: 46.6, lng: 2.35, zoom: 6 },
};

function getCustomerIcon(health, isSelected) {
  const size = isSelected ? 20 : 14;
  const border = isSelected ? '3px solid #B0707C' : '2px solid white';
  return L.divIcon({
    html: `<div style="width:${size}px;height:${size}px;background:${healthConfig[health].color};border-radius:50%;border:${border};box-shadow:0 2px 8px rgba(0,0,0,0.35);transition:all 0.3s"></div>`,
    className: '',
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

/* ── Map helper to fly to new coords ── */
function MapUpdater({ center, zoom }) {
  const map = useMap();
  useEffect(() => { map.flyTo(center, zoom, { duration: 1.2 }); }, [center, zoom, map]);
  return null;
}

/* ═══════════════════════════════════════════════════════════════════════
   ANIMATION VARIANTS
   ═══════════════════════════════════════════════════════════════════════ */

const container = { animate: { transition: { staggerChildren: 0.06 } } };
const itemV = {
  initial: { opacity: 0, y: 16, scale: 0.96 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 400, damping: 30 } },
};

/* ═══════════════════════════════════════════════════════════════════════
   COMPONENT
   ═══════════════════════════════════════════════════════════════════════ */

export default function GeoSpatial() {
  /* ── Core state ── */
  const [viewMode, setViewMode] = useState('india');
  const [drillLevel, setDrillLevel] = useState(0);
  const [drillPath, setDrillPath] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [healthFilter, setHealthFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [revenueRange, setRevenueRange] = useState([0, 100]);
  const [sortBy, setSortBy] = useState('revenue_desc');
  const [mapCenter, setMapCenter] = useState([22.5, 78.5]);
  const [mapZoom, setMapZoom] = useState(5);

  /* ── Mappls Integration ── */
  const MAP_TOKEN = import.meta.env.VITE_MAPPLS_TOKEN;
  const { isLoaded, error } = useMappls(MAP_TOKEN);
  const { scaleFactor } = useGlobalFilter();

  /* ── Live Tally data ── */
  const [liveCustomers, setLiveCustomers] = useState([]);
  useEffect(() => {
    api.sales.geo.customersLive()
      .then(data => setLiveCustomers(Array.isArray(data) ? data : []))
      .catch(() => setLiveCustomers([]));
  }, []);

  /* ── Merge live Tally data into static customers (India view only) ── */
  const rawCurrentCustomers = useMemo(() => {
    const base = viewMode === 'india' ? indiaCustomers : globalCustomers;
    if (viewMode !== 'india' || liveCustomers.length === 0) return base;
    // Build a lookup by lowercase name from live data
    const liveMap = {};
    liveCustomers.forEach(lc => { liveMap[lc.name.toLowerCase()] = lc; });
    return base.map(c => {
      const live = liveMap[c.name.toLowerCase()];
      if (!live) return c;
      return {
        ...c,
        revenue:       live.revenue       ?? c.revenue,
        outstanding:   live.outstanding   ?? c.outstanding,
        orders:        live.orders        ?? c.orders,
        daysSinceBill: live.daysSinceBill ?? c.daysSinceBill,
        health:        live.health        ?? c.health,
        city:          live.city          ?? c.city,
        region:        live.region        ?? c.region,
        invoices:      live.invoices && live.invoices.length > 0 ? live.invoices : c.invoices,
        // creditLimit and lat/lng kept from static data
      };
    });
  }, [viewMode, liveCustomers]);

  const currentCustomers = useMemo(() =>
    rawCurrentCustomers.map(c => ({
      ...c,
      revenue: c.revenue * scaleFactor,
      outstanding: c.outstanding * scaleFactor,
      creditLimit: c.creditLimit * scaleFactor
    })),
    [rawCurrentCustomers, scaleFactor]
  );
  const currency = viewMode === 'india' ? '₹' : '$';

  /* ── Revenue range limits (for slider) ── */
  const maxRevenue = useMemo(() => Math.max(...currentCustomers.map(c => c.revenue)), [currentCustomers]);
  const sliderMax = useMemo(() => Math.ceil(maxRevenue / 1000000) * 1000000, [maxRevenue]);

  /* ── Whenever view mode changes, reset everything ── */
  useEffect(() => {
    setDrillLevel(0);
    setDrillPath([]);
    setSelectedCustomer(null);
    setHealthFilter('all');
    setSearchQuery('');
    setRevenueRange([0, sliderMax]);
    setSortBy('revenue_desc');
    if (viewMode === 'india') {
      setMapCenter([22.5, 78.5]);
      setMapZoom(5);
    } else {
      setMapCenter([20, 0]);
      setMapZoom(2);
    }
  }, [viewMode, sliderMax]);

  /* ── Sync revenue slider max when data changes ── */
  useEffect(() => {
    setRevenueRange(prev => [prev[0], Math.min(prev[1], sliderMax) || sliderMax]);
  }, [sliderMax]);

  /* ── Filtered + sorted customers ── */
  const filteredCustomers = useMemo(() => {
    let result = currentCustomers.filter(c => {
      const matchHealth = healthFilter === 'all' || c.health === healthFilter;
      const matchSearch = searchQuery === '' ||
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.region.toLowerCase().includes(searchQuery.toLowerCase());
      const matchRevenue = c.revenue >= revenueRange[0] && c.revenue <= revenueRange[1];
      // Drill-based region/city filtering
      const matchDrill =
        drillLevel === 0 ? true :
        drillLevel >= 1 && drillPath[1] ? c.region === drillPath[1] :
        true;
      const matchCity =
        drillLevel >= 2 && drillPath[2] ? c.city === drillPath[2] : true;
      return matchHealth && matchSearch && matchRevenue && matchDrill && matchCity;
    });

    // Sort
    result = [...result].sort((a, b) => {
      if (sortBy === 'revenue_desc') return b.revenue - a.revenue;
      if (sortBy === 'revenue_asc') return a.revenue - b.revenue;
      if (sortBy === 'orders_desc') return b.orders - a.orders;
      if (sortBy === 'outstanding_desc') return b.outstanding - a.outstanding;
      return 0;
    });

    return result;
  }, [currentCustomers, healthFilter, searchQuery, revenueRange, sortBy, drillLevel, drillPath]);

  /* ── Computed KPIs from filtered data ── */
  const totalRevenue = filteredCustomers.reduce((s, c) => s + c.revenue, 0);
  const totalOutstanding = filteredCustomers.reduce((s, c) => s + c.outstanding, 0);
  const totalOrders = filteredCustomers.reduce((s, c) => s + c.orders, 0);
  const healthCounts = Object.keys(healthConfig).reduce((acc, h) => {
    acc[h] = filteredCustomers.filter(c => c.health === h).length;
    return acc;
  }, {});

  /* ── Chart data: revenue by region ── */
  const regionRevenue = useMemo(() => {
    const map = {};
    filteredCustomers.forEach(c => { map[c.region] = (map[c.region] || 0) + c.revenue; });
    return Object.entries(map)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [filteredCustomers]);

  /* ── Chart data: health pie ── */
  const healthPieData = Object.entries(healthCounts)
    .filter(([, v]) => v > 0)
    .map(([key, value]) => ({ name: healthConfig[key].label, value, fill: healthConfig[key].color }));

  /* ── Unique regions from filtered dataset ── */
  const regions = useMemo(() => {
    const map = {};
    filteredCustomers.forEach(c => {
      if (!map[c.region]) map[c.region] = { name: c.region, revenue: 0, customers: 0, outstanding: 0 };
      map[c.region].revenue += c.revenue;
      map[c.region].customers += 1;
      map[c.region].outstanding += c.outstanding;
    });
    return Object.values(map).sort((a, b) => b.revenue - a.revenue);
  }, [filteredCustomers]);

  /* ── Cities in selected region ── */
  const citiesInRegion = useMemo(() => {
    if (drillLevel < 1 || !drillPath[1]) return [];
    const regionCustomers = filteredCustomers.filter(c => c.region === drillPath[1]);
    const map = {};
    regionCustomers.forEach(c => {
      if (!map[c.city]) map[c.city] = { name: c.city, revenue: 0, customers: 0, outstanding: 0 };
      map[c.city].revenue += c.revenue;
      map[c.city].customers += 1;
      map[c.city].outstanding += c.outstanding;
    });
    return Object.values(map).sort((a, b) => b.revenue - a.revenue);
  }, [filteredCustomers, drillLevel, drillPath]);

  /* ═════════════ Drill-down handlers ═════════════ */

  const handleDrillRegion = (regionName) => {
    const overview = viewMode === 'india' ? 'India' : 'Global';
    setDrillLevel(1);
    setDrillPath([overview, regionName]);
    setSelectedCustomer(null);
    const rc = regionCenters[regionName];
    if (rc) {
      setMapCenter([rc.lat, rc.lng]);
      setMapZoom(rc.zoom);
    }
  };

  const handleDrillCity = (cityName) => {
    setDrillLevel(2);
    setDrillPath(prev => [prev[0], prev[1], cityName]);
    setSelectedCustomer(null);
    const cityCustomer = currentCustomers.find(c => c.city === cityName && c.region === drillPath[1]);
    if (cityCustomer) {
      setMapCenter([cityCustomer.lat, cityCustomer.lng]);
      setMapZoom(viewMode === 'india' ? 11 : 9);
    }
  };

  const handleDrillCustomer = (customer) => {
    setDrillLevel(3);
    setDrillPath(prev => [prev[0] || (viewMode === 'india' ? 'India' : 'Global'), prev[1] || customer.region, prev[2] || customer.city, customer.name]);
    setSelectedCustomer(customer);
    setMapCenter([customer.lat, customer.lng]);
    setMapZoom(viewMode === 'india' ? 13 : 10);
  };

  const handleMarkerClick = (c) => {
    if (drillLevel === 0) {
      // From overview, drill into the region
      handleDrillRegion(c.region);
    } else if (drillLevel === 1) {
      // From region, drill into the city
      handleDrillCity(c.city);
    } else {
      // From city view (level 2) or any deeper, go to customer 360
      handleDrillCustomer(c);
    }
  };

  const handleBreadcrumbClick = (level) => {
    if (level === 0) {
      setDrillLevel(0);
      setDrillPath([]);
      setSelectedCustomer(null);
      if (viewMode === 'india') { setMapCenter([22.5, 78.5]); setMapZoom(5); }
      else { setMapCenter([20, 0]); setMapZoom(2); }
    } else if (level === 1) {
      setDrillLevel(1);
      setDrillPath(prev => [prev[0], prev[1]]);
      setSelectedCustomer(null);
      const rc = regionCenters[drillPath[1]];
      if (rc) { setMapCenter([rc.lat, rc.lng]); setMapZoom(rc.zoom); }
    } else if (level === 2) {
      setDrillLevel(2);
      setDrillPath(prev => [prev[0], prev[1], prev[2]]);
      setSelectedCustomer(null);
      const cityCustomer = currentCustomers.find(c => c.city === drillPath[2] && c.region === drillPath[1]);
      if (cityCustomer) {
        setMapCenter([cityCustomer.lat, cityCustomer.lng]);
        setMapZoom(viewMode === 'india' ? 11 : 9);
      }
    }
  };

  /* ── Breadcrumb items ── */
  const breadcrumbItems = useMemo(() => {
    const items = [{ title: <span className="cursor-pointer font-semibold text-violet-600 hover:text-violet-700" onClick={() => handleBreadcrumbClick(0)}>{viewMode === 'india' ? '🇮🇳 India' : '🌍 Global'}</span> }];
    if (drillLevel >= 1 && drillPath[1]) {
      items.push({
        title: drillLevel > 1
          ? <span className="cursor-pointer text-violet-600 hover:text-violet-700 font-medium" onClick={() => handleBreadcrumbClick(1)}>{drillPath[1]}</span>
          : <span className="font-medium text-gray-800">{drillPath[1]}</span>
      });
    }
    if (drillLevel >= 2 && drillPath[2]) {
      items.push({
        title: drillLevel > 2
          ? <span className="cursor-pointer text-violet-600 hover:text-violet-700 font-medium" onClick={() => handleBreadcrumbClick(2)}>{drillPath[2]}</span>
          : <span className="font-medium text-gray-800">{drillPath[2]}</span>
      });
    }
    if (drillLevel >= 3 && drillPath[3]) {
      items.push({ title: <span className="font-medium text-gray-800">{drillPath[3]}</span> });
    }
    return items;
  }, [drillLevel, drillPath, viewMode]);

  /* ── Invoice table columns ── */
  const invoiceColumns = [
    { title: 'Invoice', dataIndex: 'id', key: 'id', render: v => <span className="font-semibold text-gray-800">{v}</span> },
    { title: 'Date', dataIndex: 'date', key: 'date', render: v => <span className="text-gray-600 text-xs">{v}</span> },
    { title: 'Amount', dataIndex: 'amount', key: 'amount', render: v => <span className="font-bold text-gray-900">{formatVal(v, currency)}</span> },
    {
      title: 'Status', dataIndex: 'status', key: 'status',
      render: v => <Tag color={v === 'Paid' ? 'success' : v === 'Pending' ? 'warning' : 'error'}>{v}</Tag>
    },
  ];

  /* ═════════════ RENDER ═════════════ */

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="flex flex-col gap-4">

      {/* ──────── Header Bar ──────── */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 card p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-100 flex items-center justify-center">
            {viewMode === 'india' ? <MapPin className="w-5 h-5 text-brand-600" /> : <Globe className="w-5 h-5 text-brand-600" />}
          </div>
          <div>
            <h2 className="text-xl font-bold text-text-primary">Geo-Spatial Intelligence</h2>
            <p className="text-xs text-text-tertiary">{viewMode === 'india' ? 'India regional analytics' : 'International footprint overview'}</p>
          </div>
        </div>
        <Radio.Group
          value={viewMode}
          onChange={e => setViewMode(e.target.value)}
          optionType="button"
          buttonStyle="solid"
        >
          <Radio.Button value="india"><MapPin className="w-3.5 h-3.5 inline mr-1 mb-0.5" />India</Radio.Button>
          <Radio.Button value="global"><Globe className="w-3.5 h-3.5 inline mr-1 mb-0.5" />Global</Radio.Button>
        </Radio.Group>
      </div>

      {/* ──────── Breadcrumb ──────── */}
      <div className="card px-4 py-2.5">
        <Breadcrumb items={breadcrumbItems} separator={<ChevronRight className="w-3.5 h-3.5 text-text-tertiary mt-0.5" />} />
      </div>

      {/* ──────── KPI Strip ──────── */}
      <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-4" variants={container} initial="initial" animate="animate">
        {[
          { icon: DollarSign, label: 'Total Revenue', value: formatVal(totalRevenue, currency), color: 'brand', change: 18.2 },
          { icon: Users, label: 'Customers', value: filteredCustomers.length, color: 'blue', change: 4.1 },
          { icon: BarChart3, label: 'Total Orders', value: totalOrders.toLocaleString(), color: 'green', change: 12.5 },
          { icon: TrendingUp, label: 'Outstanding', value: formatVal(totalOutstanding, currency), color: 'amber', change: -5.3 },
        ].map(kpi => (
          <motion.div key={kpi.label} variants={itemV}>
            <SummaryCard title={kpi.label} value={kpi.value} trend={kpi.change} icon={kpi.icon} color={kpi.color} />
          </motion.div>
        ))}
      </motion.div>

      {/* ──────── Filter Controls ──────── */}
      <div className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-2xl shadow-sm p-4 space-y-3">
        {/* Health filter pills */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setHealthFilter('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              healthFilter === 'all' ? 'bg-gray-900 text-white border-gray-900' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
            }`}
          >
            All ({currentCustomers.length})
          </button>
          {Object.entries(healthConfig).map(([key, cfg]) => {
            const count = currentCustomers.filter(c => c.health === key).length;
            return (
              <button
                key={key}
                onClick={() => setHealthFilter(healthFilter === key ? 'all' : key)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all flex items-center gap-1.5 ${
                  healthFilter === key ? 'text-white border-transparent' : 'bg-white border-gray-200 hover:border-gray-400'
                }`}
                style={healthFilter === key ? { background: cfg.color, borderColor: cfg.color } : { color: cfg.color }}
              >
                <span className="w-2 h-2 rounded-full" style={{ background: cfg.color }} />
                {cfg.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Search + Revenue Range + Sort */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
          <Input
            placeholder="Search customer, city, region..."
            prefix={<Search className="w-4 h-4 text-gray-400" />}
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            allowClear
            style={{ width: 240 }}
          />
          <div className="flex items-center gap-2 flex-1 min-w-[200px] max-w-[360px]">
            <span className="text-xs text-gray-500 whitespace-nowrap">Revenue:</span>
            <Slider
              range
              min={0}
              max={sliderMax}
              step={sliderMax > 10000000 ? 1000000 : 100000}
              value={revenueRange}
              onChange={setRevenueRange}
              tooltip={{ formatter: v => formatVal(v, currency) }}
              className="flex-1"
            />
          </div>
          <Select
            value={sortBy}
            onChange={setSortBy}
            style={{ width: 180 }}
            options={[
              { value: 'revenue_desc', label: 'Revenue High→Low' },
              { value: 'revenue_asc', label: 'Revenue Low→High' },
              { value: 'orders_desc', label: 'Orders High→Low' },
              { value: 'outstanding_desc', label: 'Outstanding High→Low' },
            ]}
          />
        </div>
      </div>

      {/* ──────── Main Grid: Map + Sidebar ──────── */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-4" style={{ minHeight: '50vh' }}>

        {/* Map Panel */}
        <div className="card lg:col-span-3 overflow-hidden relative" style={{ minHeight: 440 }}>


          {isLoaded && !error && MAP_TOKEN ? (
            <div id="mappls-map-container" className="w-full h-full absolute inset-0 z-0 bg-gray-50 flex flex-col items-center justify-center">
              <Globe className="w-8 h-8 text-violet-500 mb-3 animate-pulse" />
              <p className="text-gray-800 font-semibold text-sm">Mappls Vector SDK Loaded Successfully</p>
              <p className="text-gray-500 text-xs mt-1">Native map rendering goes here.</p>
            </div>
          ) : (
            <MapContainer center={mapCenter} zoom={mapZoom} className="h-full w-full z-0" scrollWheelZoom minZoom={2} style={{ minHeight: 440 }}>
              <MapUpdater center={mapCenter} zoom={mapZoom} />
            <TileLayer
              url="https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}&gl=IN"
              attribution="Google Maps"
            />
            {filteredCustomers.map(c => (
              <Marker
                key={`${viewMode}-${c.id}`}
                position={[c.lat, c.lng]}
                icon={getCustomerIcon(c.health, selectedCustomer?.id === c.id)}
                eventHandlers={{ click: () => handleMarkerClick(c) }}
              >
                <Popup>
                  <div className="text-sm min-w-[200px]">
                    <p className="font-bold text-base mb-0.5">{c.name}</p>
                    <p className="text-gray-500 mb-2">{c.city}, {c.region}</p>
                    <div className="grid grid-cols-2 gap-2 mb-2">
                      <div className="bg-gray-50 p-2 rounded-lg">
                        <p className="text-[10px] text-gray-400">Revenue</p>
                        <p className="font-bold text-violet-600">{formatVal(c.revenue, currency)}</p>
                      </div>
                      <div className="bg-gray-50 p-2 rounded-lg">
                        <p className="text-[10px] text-gray-400">Outstanding</p>
                        <p className="font-bold text-amber-600">{formatVal(c.outstanding, currency)}</p>
                      </div>
                      <div className="bg-gray-50 p-2 rounded-lg">
                        <p className="text-[10px] text-gray-400">Orders</p>
                        <p className="font-bold text-blue-600">{c.orders}</p>
                      </div>
                      <div className="bg-gray-50 p-2 rounded-lg">
                        <p className="text-[10px] text-gray-400">Health</p>
                        <span className="text-xs px-2 py-0.5 rounded-full font-medium"
                          style={{ background: healthConfig[c.health].bg, color: healthConfig[c.health].color }}>
                          {healthConfig[c.health].label}
                        </span>
                      </div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
          )}

          {/* Legend overlay */}
          <div className="absolute top-3 right-3 z-[1000] bg-white/90 backdrop-blur-sm rounded-xl p-3 shadow-lg border border-gray-100">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-1.5">Health</p>
            <div className="text-xs space-y-1.5">
              {Object.entries(healthConfig).map(([key, cfg]) => (
                <div key={key} className="flex items-center gap-2 cursor-pointer hover:opacity-70 transition"
                  onClick={() => setHealthFilter(healthFilter === key ? 'all' : key)}>
                  <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: cfg.color }} />
                  <span className="text-gray-700">{cfg.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Customer count badge */}
          <div className="absolute bottom-3 left-3 z-[1000] bg-white/90 backdrop-blur-sm rounded-lg px-3 py-1.5 shadow border border-gray-100">
            <span className="text-xs font-medium text-gray-600">
              Showing <strong className="text-violet-600">{filteredCustomers.length}</strong> of {currentCustomers.length} accounts
            </span>
          </div>
        </div>

        {/* ─── Right Sidebar ─── */}
        <div className="card flex flex-col overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="text-base font-bold text-gray-900 flex items-center gap-2">
              {drillLevel === 0 && (
                <>{viewMode === 'india' ? <MapPin className="w-4 h-4 text-violet-600" /> : <Globe className="w-4 h-4 text-violet-600" />} Top Regions</>
              )}
              {drillLevel === 1 && (
                <><Building2 className="w-4 h-4 text-violet-600" /> Cities in {drillPath[1]}</>
              )}
              {drillLevel === 2 && (
                <><Users className="w-4 h-4 text-violet-600" /> Customers in {drillPath[2]}</>
              )}
              {drillLevel === 3 && (
                <><CreditCard className="w-4 h-4 text-violet-600" /> Customer 360</>
              )}
            </h3>
            {drillLevel > 0 && (
              <button 
                onClick={() => handleBreadcrumbClick(drillLevel - 1)}
                className="text-xs font-semibold text-violet-600 hover:text-violet-700 hover:bg-violet-50 px-2.5 py-1 rounded-md transition-colors border border-violet-200"
              >
                ← Back
              </button>
            )}
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
            <AnimatePresence mode="popLayout">

              {/* Level 0: Region list */}
              {drillLevel === 0 && regions.map((r, idx) => {
                const maxRegRev = regions[0]?.revenue || 1;
                const pct = ((r.revenue / maxRegRev) * 100).toFixed(0);
                return (
                  <motion.div
                    key={r.name}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0, transition: { delay: idx * 0.04 } }}
                    exit={{ opacity: 0, x: -20 }}
                    onClick={() => handleDrillRegion(r.name)}
                    className="p-3 rounded-xl cursor-pointer transition-all border border-transparent hover:bg-violet-50 hover:border-violet-200 group"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-semibold text-gray-900 group-hover:text-violet-700 truncate">{r.name}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-violet-500 transition-colors" />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-gray-500 mb-1">
                      <span>{r.customers} customers</span>
                      <span className="font-bold text-gray-800">{formatVal(r.revenue, currency)}</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-violet-500 to-purple-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.6, ease: 'easeOut', delay: idx * 0.05 }}
                      />
                    </div>
                  </motion.div>
                );
              })}

              {/* Level 1: City list */}
              {drillLevel === 1 && citiesInRegion.map((city, idx) => {
                const maxCityRev = citiesInRegion[0]?.revenue || 1;
                const pct = ((city.revenue / maxCityRev) * 100).toFixed(0);
                return (
                  <motion.div
                    key={city.name}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0, transition: { delay: idx * 0.04 } }}
                    exit={{ opacity: 0, x: -20 }}
                    onClick={() => handleDrillCity(city.name)}
                    className="p-3 rounded-xl cursor-pointer transition-all border border-transparent hover:bg-violet-50 hover:border-violet-200 group"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-semibold text-gray-900 group-hover:text-violet-700 truncate">{city.name}</span>
                      <ChevronRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-violet-500 transition-colors" />
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-gray-500 mb-1">
                      <span>{city.customers} customers</span>
                      <span className="font-bold text-gray-800">{formatVal(city.revenue, currency)}</span>
                    </div>
                    <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.6, ease: 'easeOut', delay: idx * 0.05 }}
                      />
                    </div>
                  </motion.div>
                );
              })}

              {/* Level 2: Customer list in that city */}
              {drillLevel === 2 && filteredCustomers.map((c, idx) => (
                <motion.div
                  key={c.id}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0, transition: { delay: idx * 0.04 } }}
                  exit={{ opacity: 0, x: -20 }}
                  onClick={() => handleDrillCustomer(c)}
                  className={`flex items-center justify-between p-3 rounded-xl cursor-pointer transition-all border ${
                    selectedCustomer?.id === c.id
                      ? 'bg-violet-50 border-violet-200 shadow-sm'
                      : 'border-transparent hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: healthConfig[c.health].color }} />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">{c.name}</p>
                      <p className="text-[11px] text-gray-500 truncate">{c.city}</p>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0 ml-2">
                    <p className="text-sm font-bold text-gray-900">{formatVal(c.revenue, currency)}</p>
                    <p className="text-[10px] text-gray-400">{c.orders} orders</p>
                  </div>
                </motion.div>
              ))}

              {/* Level 3: Customer 360 mini-card in sidebar */}
              {drillLevel === 3 && selectedCustomer && (
                <motion.div
                  key={`detail-${selectedCustomer.id}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="space-y-3"
                >
                  <div className="flex items-center gap-3 p-3">
                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-bold text-base shadow-lg flex-shrink-0">
                      {selectedCustomer.name.charAt(0)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-gray-900 truncate">{selectedCustomer.name}</p>
                      <p className="text-[11px] text-gray-500">{selectedCustomer.city}, {selectedCustomer.region}</p>
                    </div>
                  </div>
                  {[
                    { label: 'Revenue', value: formatVal(selectedCustomer.revenue, currency), color: 'text-violet-600' },
                    { label: 'Outstanding', value: formatVal(selectedCustomer.outstanding, currency), color: 'text-amber-600' },
                    { label: 'Orders', value: selectedCustomer.orders, color: 'text-blue-600' },
                    { label: 'Health', value: healthConfig[selectedCustomer.health].label, color: `text-[${healthConfig[selectedCustomer.health].color}]` },
                    { label: 'Days Since Bill', value: selectedCustomer.daysSinceBill, color: 'text-gray-800' },
                    { label: 'Credit Limit', value: formatVal(selectedCustomer.creditLimit, currency), color: 'text-emerald-600' },
                  ].map(item => (
                    <div key={item.label} className="flex items-center justify-between px-3 py-2 rounded-lg bg-gray-50">
                      <span className="text-xs text-gray-500">{item.label}</span>
                      <span className={`text-sm font-bold ${item.color}`}>{item.value}</span>
                    </div>
                  ))}
                </motion.div>
              )}

              {/* Empty state */}
              {drillLevel === 2 && filteredCustomers.length === 0 && (
                <div className="text-center py-10 text-gray-400">
                  <Filter className="w-8 h-8 mx-auto mb-2 opacity-40" />
                  <p className="text-sm">No accounts match your filters</p>
                </div>
              )}

            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ──────── Bottom Charts ──────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Revenue by Region */}
        <motion.div variants={itemV} initial="initial" animate="animate"
          className="card p-5">
          <h3 className="text-base font-bold text-text-primary mb-1">Revenue by Region</h3>
          <p className="text-xs text-gray-500 mb-4">Based on current filters</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={regionRevenue}>
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 10 }} tickFormatter={v => formatVal(v, currency)} />
              <Tooltip formatter={v => formatVal(v, currency)} />
              <Bar dataKey="value" name="Revenue" radius={[8, 8, 0, 0]}>
                {regionRevenue.map((_, i) => <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Health Distribution */}
        <motion.div variants={itemV} initial="initial" animate="animate"
          className="card p-5">
          <h3 className="text-base font-bold text-text-primary mb-1">Customer Health Distribution</h3>
          <p className="text-xs text-gray-500 mb-4">{filteredCustomers.length} accounts</p>
          <div className="flex items-center gap-6">
            <PieChart width={160} height={160}>
              <Pie data={healthPieData} innerRadius={45} outerRadius={72} paddingAngle={4}
                dataKey="value" stroke="none">
                {healthPieData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
              </Pie>
              <Tooltip />
            </PieChart>
            <div className="space-y-3 flex-1">
              {Object.entries(healthConfig).map(([key, cfg]) => {
                const count = healthCounts[key] || 0;
                const pct = filteredCustomers.length > 0 ? ((count / filteredCustomers.length) * 100).toFixed(0) : 0;
                return (
                  <div key={key} className="flex items-center gap-3">
                    <span className="w-3 h-3 rounded-full flex-shrink-0" style={{ background: cfg.color }} />
                    <div className="flex-1">
                      <div className="flex justify-between text-xs mb-0.5">
                        <span className="font-medium text-gray-700">{cfg.label}</span>
                        <span className="text-gray-500">{count} ({pct}%)</span>
                      </div>
                      <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                        <motion.div
                          className="h-full rounded-full"
                          style={{ background: cfg.color }}
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.8, ease: 'easeOut' }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>

      {/* ──────── Customer 360 Detail Panel (Level 3) ──────── */}
      <AnimatePresence>
        {drillLevel === 3 && selectedCustomer && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className="backdrop-blur-xl bg-white/90 border border-white/20 rounded-2xl shadow-lg overflow-hidden"
          >
            {/* Gradient top accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-violet-500 via-purple-500 to-pink-500" />

            <div className="p-6">
              {/* Header row */}
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    {selectedCustomer.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">{selectedCustomer.name}</h3>
                    <p className="text-sm text-gray-500 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5" />
                      {selectedCustomer.city}, {selectedCustomer.region}
                    </p>
                  </div>
                  <span className="text-xs px-3 py-1 rounded-full font-semibold ml-2"
                    style={{ background: healthConfig[selectedCustomer.health].bg, color: healthConfig[selectedCustomer.health].color }}>
                    {healthConfig[selectedCustomer.health].label}
                  </span>
                </div>
                <button onClick={() => handleBreadcrumbClick(2)}
                  className="w-9 h-9 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                  <X className="w-4.5 h-4.5 text-gray-500" />
                </button>
              </div>

              {/* KPI Cards Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-6">
                {[
                  { icon: DollarSign, label: 'Revenue', value: formatVal(selectedCustomer.revenue, currency), color: 'text-violet-600', bg: 'bg-violet-50', gradient: 'from-violet-500 to-purple-600' },
                  { icon: TrendingUp, label: 'Outstanding', value: formatVal(selectedCustomer.outstanding, currency), color: 'text-amber-600', bg: 'bg-amber-50', gradient: 'from-amber-500 to-orange-500' },
                  { icon: BarChart3, label: 'Orders', value: selectedCustomer.orders, color: 'text-blue-600', bg: 'bg-blue-50', gradient: 'from-blue-500 to-cyan-500' },
                  { icon: FileText, label: 'Health Score', value: healthConfig[selectedCustomer.health].label, color: '', bg: '', customBg: healthConfig[selectedCustomer.health].bg, customColor: healthConfig[selectedCustomer.health].color, gradient: 'from-emerald-500 to-teal-500' },
                  { icon: Clock, label: 'Days Since Bill', value: selectedCustomer.daysSinceBill, color: selectedCustomer.daysSinceBill > 30 ? 'text-red-500' : 'text-gray-800', bg: selectedCustomer.daysSinceBill > 30 ? 'bg-red-50' : 'bg-gray-50', gradient: 'from-pink-500 to-rose-500' },
                  { icon: CreditCard, label: 'Credit Limit', value: formatVal(selectedCustomer.creditLimit, currency), color: 'text-emerald-600', bg: 'bg-emerald-50', gradient: 'from-emerald-500 to-teal-500' },
                ].map(item => (
                  <div key={item.label} className={`relative p-4 rounded-xl overflow-hidden ${item.bg}`}
                    style={item.customBg ? { background: item.customBg } : {}}>
                    <div className={`absolute -top-6 -right-6 w-16 h-16 rounded-full bg-gradient-to-br ${item.gradient} opacity-[0.08] blur-lg`} />
                    <div className="relative z-10">
                      <div className="flex items-center gap-1.5 mb-2">
                        <item.icon className="w-3.5 h-3.5 text-gray-400" />
                        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">{item.label}</p>
                      </div>
                      <p className={`text-lg font-bold ${item.color}`} style={item.customColor ? { color: item.customColor } : {}}>
                        {item.value}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Invoices Table */}
              <div>
                <h4 className="text-sm font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-violet-600" />
                  Recent Invoices
                </h4>
                <Table
                  dataSource={selectedCustomer.invoices}
                  columns={invoiceColumns}
                  rowKey="id"
                  pagination={false}
                  size="small"
                  className="rounded-xl overflow-hidden"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  );
}