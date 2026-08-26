import React from 'react';
import { cn } from '../../utils/cn';
import { TrendingUp, TrendingDown } from 'lucide-react';

const colorMap = {
  brand:  { iconBg: 'bg-brand-100', iconColor: 'text-brand-600' },
  blue:   { iconBg: 'bg-intent-info-bg', iconColor: 'text-intent-info-text' },
  green:  { iconBg: 'bg-intent-success-bg', iconColor: 'text-intent-success-text' },
  amber:  { iconBg: 'bg-intent-warning-bg', iconColor: 'text-intent-warning-text' },
  red:    { iconBg: 'bg-intent-danger-bg', iconColor: 'text-intent-danger-text' },
  purple: { iconBg: 'bg-purple-100', iconColor: 'text-purple-600' },
  indigo: { iconBg: 'bg-indigo-100', iconColor: 'text-indigo-600' },
};

export default function SummaryCard({ title, value, trend, icon: Icon, color = 'brand' }) {
  const colors = colorMap[color] || colorMap.brand;
  return (
    <div className="card-hover flex flex-col justify-center min-h-[100px] h-full p-4 overflow-hidden min-w-0">
      <div className="flex flex-row items-start justify-between">
        <div className="flex-1 min-w-0 pr-3">
          <p className="text-text-tertiary text-[10px] font-bold uppercase tracking-wider mb-1 whitespace-normal break-words">{title}</p>
          <h3 className="text-xl lg:text-2xl font-bold text-text-primary tracking-tight leading-tight whitespace-normal break-words">{value}</h3>
          {trend !== undefined && (
            <div className="flex items-center gap-1 mt-1">
              <span className={cn("text-[10px] font-semibold truncate", trend >= 0 ? "text-intent-success-text" : "text-intent-danger-text")}>
                {trend >= 0 ? '+' : ''}{trend}%
              </span>
              {trend >= 0 ? <TrendingUp className="w-3 h-3 text-intent-success-text" /> : <TrendingDown className="w-3 h-3 text-intent-danger-text" />}
            </div>
          )}
        </div>
        {Icon && (
          <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0", colors.iconBg)}>
            <Icon className={cn("w-4 h-4", colors.iconColor)} strokeWidth={1.5} />
          </div>
        )}
      </div>
    </div>
  );
}
