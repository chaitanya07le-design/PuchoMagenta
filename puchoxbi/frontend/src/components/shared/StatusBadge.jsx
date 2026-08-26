import React from 'react';
import { cn } from '../../utils/cn';

export default function StatusBadge({ status, className }) {
  const s = status?.toLowerCase() || '';
  let variant = 'badge-neutral';
  
  if (['critical', 'high', 'blocked', 'out of stock'].includes(s) || s.includes('overdue')) variant = 'badge-danger';
  else if (['medium', 'in progress', 'pending', 'soft overdue', 'carried forward'].includes(s)) variant = 'badge-warning';
  else if (['open', 'approved', 'scheduled', 'ready'].includes(s)) variant = 'badge-info';
  else if (['completed', 'ok', 'active', 'matched', 'won', 'due today'].includes(s)) variant = 'badge-success';

  return <span className={cn('badge text-[11px]', variant, className)}>{status}</span>;
}
