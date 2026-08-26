import React, { useState, useRef, useEffect } from 'react';
import { Bell, Search, Menu, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { DatePicker } from 'antd';
import dayjs from 'dayjs';
import { cn } from '../utils/cn';
import { useGlobalFilter } from '../context/GlobalFilterContext';

export default function Header({ title, description, onMenuClick }) {
  const [isFocused, setIsFocused] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const notifRef = useRef(null);
  const { dateRange, setDateRange } = useGlobalFilter();

  const [currentTime, setCurrentTime] = useState(dayjs());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(dayjs()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-20 w-full bg-white/80 backdrop-blur-xl border-b border-surface-border flex items-center justify-between px-4 lg:px-6 h-[56px] gap-4">
      <div className="flex items-center gap-4 overflow-hidden">
        <button onClick={onMenuClick} className="lg:hidden btn-ghost p-2 -ml-1 rounded-lg">
          <Menu className="w-5 h-5" strokeWidth={1.5} />
        </button>
        <div className="flex flex-col min-w-0">
          <h1 className="text-base font-semibold text-text-primary tracking-tight truncate">{title}</h1>
          {description && <p className="text-[11px] text-text-tertiary hidden sm:block truncate">{description}</p>}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className={cn(
          'hidden md:flex items-center gap-2.5 bg-white rounded-xl transition-all h-9',
          isFocused
            ? 'w-80 border-brand-300 ring-2 ring-brand-200'
            : 'w-72 border border-surface-border hover:border-brand-200'
        )}>
          <div className="pl-3 flex-shrink-0">
            <Search className="w-4 h-4 text-text-muted" strokeWidth={1.5} />
          </div>
          <input type="text" placeholder="Search anything..."
            className="flex-1 bg-transparent border-none outline-none text-text-primary placeholder:text-text-muted text-sm pr-3"
            onFocus={() => setIsFocused(true)} onBlur={() => setIsFocused(false)} />
        </div>

        <div className="hidden lg:block">
          <DatePicker.RangePicker 
            value={dateRange} 
            onChange={(dates) => setDateRange(dates)}
            disabledDate={(current) => current && current > dayjs().endOf('day')}
            className="h-9 rounded-xl border-surface-border hover:border-brand-200 focus:border-brand-300 focus:ring-2 focus:ring-brand-200 shadow-sm"
            presets={[
              { label: 'Today', value: [dayjs().startOf('day'), dayjs().endOf('day')] },
              { label: 'Last 7 Days', value: [dayjs().subtract(6, 'day').startOf('day'), dayjs().endOf('day')] },
              { label: 'Last 30 Days', value: [dayjs().subtract(29, 'day').startOf('day'), dayjs().endOf('day')] },
              { label: 'Last 90 Days', value: [dayjs().subtract(89, 'day').startOf('day'), dayjs().endOf('day')] },
              { label: 'This Year', value: [dayjs().startOf('year'), dayjs().endOf('day')] },
              { label: 'Last 1 Year', value: [dayjs().subtract(364, 'day').startOf('day'), dayjs().endOf('day')] },
            ]}
          />
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-text-secondary bg-surface-secondary px-3 py-1.5 rounded-lg border border-surface-border">
          <div className="relative flex h-2 w-2 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
          </div>
          <span>{currentTime.format('ddd, MMM D • hh:mm A')}</span>
        </div>

        <div className="hidden sm:inline text-xs font-medium text-text-tertiary bg-surface-secondary px-3 py-1.5 rounded-lg border border-surface-border">
          Pucho XBI
        </div>

        <div className="relative" ref={notifRef}>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative w-9 h-9 rounded-xl flex items-center justify-center hover:bg-surface-secondary transition-colors">
            <Bell className="w-4 h-4 text-text-secondary" strokeWidth={1.5} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-intent-danger-text rounded-full" />
          </button>

          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-2xl border border-surface-border overflow-hidden z-50"
              >
                <div className="p-4 border-b border-surface-border flex justify-between items-center">
                  <h3 className="font-semibold text-text-primary text-sm">Notifications</h3>
                  <span className="text-[11px] text-brand-600 font-medium cursor-pointer">Mark all read</span>
                </div>
                <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
                  {[
                    { id: 1, title: 'New Order Received', desc: 'Reliance Digital placed an order for ₹12.0L', time: '5m ago', color: 'text-intent-info-text', bg: 'bg-intent-info-bg' },
                    { id: 2, title: 'Payment Overdue', desc: 'Adani Green invoice #INV-156 is 92 days overdue', time: '2h ago', color: 'text-intent-danger-text', bg: 'bg-intent-danger-bg' },
                    { id: 3, title: 'Low Stock Alert', desc: 'Server Rack inventory dropped below minimum', time: '5h ago', color: 'text-intent-warning-text', bg: 'bg-intent-warning-bg' },
                  ].map(n => (
                    <div key={n.id} className="p-4 border-b border-surface-border hover:bg-surface-secondary cursor-pointer transition-colors flex gap-3">
                      <div className={`w-8 h-8 rounded-full ${n.bg} flex items-center justify-center flex-shrink-0 border border-surface-border`}>
                        <Bell className={`w-3.5 h-3.5 ${n.color}`} strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-text-primary">{n.title}</p>
                        <p className="text-[11px] text-text-secondary mt-0.5 line-clamp-2">{n.desc}</p>
                        <p className="text-[10px] text-text-tertiary mt-1">{n.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 text-center border-t border-surface-border">
                  <button className="text-[11px] font-medium text-text-tertiary hover:text-brand-600 transition-colors">View All Notifications</button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}