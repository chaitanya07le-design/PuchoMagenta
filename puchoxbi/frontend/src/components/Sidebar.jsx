import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, TrendingUp, Map, Target, Users,
  PiggyBank, Package, ShoppingCart, BarChart3,
  ClipboardList, Settings, Globe, Receipt, LogOut
} from 'lucide-react';
import { cn } from '../utils/cn';
import { useAuth } from '../context/AuthContext';

const menuItems = [
  { id: 'mission-control', name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { id: 'sales', name: 'Sales Intelligence', path: '/sales', icon: TrendingUp },
  { id: 'targets', name: 'Target Tracking', path: '/targets', icon: Target },
  { id: 'geo', name: 'Geo & Global', path: '/geo', icon: Globe },
  { id: 'customers', name: 'Customer Health', path: '/customers', icon: Users },
  { id: 'accounts', name: 'Accounts Cockpit', path: '/accounts', icon: PiggyBank },
  { id: 'receivables', name: 'Receivables', path: '/receivables', icon: Receipt },
  { id: 'inventory', name: 'Inventory Intelligence', path: '/inventory', icon: Package },
  { id: 'cross-sell', name: 'Cross Sell Engine', path: '/cross-sell', icon: ShoppingCart },
  { id: 'trend-lab', name: 'Trend Lab', path: '/trend-lab', icon: BarChart3 },
  { id: 'tasks', name: 'Task Cockpit', path: '/tasks', icon: ClipboardList },
  { id: 'admin', name: 'Admin Panel', path: '/admin', icon: Settings },
];

export default function Sidebar({ isMobileOpen, setIsMobileOpen }) {
  const [collapsed, setCollapsed] = React.useState(false);
  const location = useLocation();
  const { user, logout } = useAuth();
  const isActive = (path) => location.pathname === path;

  return (
    <aside className={cn(
      'h-screen flex flex-col fixed inset-y-0 left-0 z-30 flex-shrink-0 bg-white border-r border-surface-border transition-all duration-300',
      collapsed ? 'w-[68px]' : 'w-[232px]',
      isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
    )}>
      <div className={cn('flex items-center border-b border-surface-border', collapsed ? 'justify-center h-[56px]' : 'px-5 h-[56px] gap-2.5')}>
        <img src="https://cdn.prod.website-files.com/690ec911550adb97c4a56495/69399fa4c6253325791cd9ce_pucho%20logo.webp"
          alt="Pucho" className="h-7 object-contain" />
        {!collapsed && <span className="font-semibold text-text-primary text-sm tracking-tight truncate">PuchoXBI</span>}
      </div>

      <nav className={cn('flex-1 py-3 overflow-y-auto custom-scrollbar space-y-1', collapsed ? 'px-2' : 'px-3')}>
        {menuItems.map((item) => {
          const active = isActive(item.path);
          return (
            <Link key={item.id} to={item.path} title={collapsed ? item.name : undefined}
              onClick={() => setIsMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 h-9 rounded-xl text-[13px] font-medium transition-all duration-200 group',
                collapsed ? 'justify-center w-9 mx-auto' : 'px-3',
                active
                  ? 'bg-brand-50 text-brand-700'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-secondary'
              )}
            >
              <item.icon className={cn('w-[18px] h-[18px] opacity-70 flex-shrink-0', active && 'opacity-100 text-brand-600')} />
              {!collapsed && <span className="truncate">{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      <div className={cn('mx-1 my-2', collapsed ? 'border-t border-surface-border my-1 mx-2' : 'divider')} />
      
      <div className="px-3 pb-2">
        <button onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 h-8 rounded-lg text-xs text-text-tertiary hover:text-text-primary hover:bg-surface-secondary transition-all">
          {collapsed ? '»' : <>« <span>Collapse</span></>}
        </button>
      </div>

      <div className="border-t border-surface-border px-3 py-2 flex items-center gap-2">
        <div className="flex-1 min-w-0 flex items-center gap-3 cursor-pointer hover:bg-surface-secondary rounded-lg py-1.5 px-1 transition-colors" onClick={logout}>
          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user?.email || 'user'}`}
            alt="User" className="w-7 h-7 rounded-full bg-surface-tertiary flex-shrink-0" />
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-text-primary truncate">{user?.fullName || 'User'}</p>
              <p className="text-[11px] text-text-tertiary truncate capitalize">{user?.role?.replace('_', ' ') || 'User'}</p>
            </div>
          )}
        </div>
        <button onClick={(e) => { e.stopPropagation(); logout(); }}
          className={cn(
            'flex-shrink-0 flex items-center justify-center rounded-lg text-red-500 hover:text-red-600 hover:bg-red-50 transition-all duration-200',
            collapsed ? 'w-8 h-8' : 'h-8 px-2.5'
          )}
          title="Logout">
          <LogOut className="w-4 h-4" />
          {!collapsed && <span className="text-xs font-medium ml-1.5">Logout</span>}
        </button>
      </div>
    </aside>
  );
}