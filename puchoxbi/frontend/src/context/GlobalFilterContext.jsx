import React, { createContext, useContext, useState, useMemo } from 'react';
import dayjs from 'dayjs';

const GlobalFilterContext = createContext();

export function useGlobalFilter() {
  return useContext(GlobalFilterContext);
}

const BASELINE_DAYS = 365; // raw data represents 1 full year

export function GlobalFilterProvider({ children }) {
  // Default to last 30 days
  const [dateRange, setDateRange] = useState([
    dayjs().subtract(29, 'day').startOf('day'),
    dayjs().endOf('day')
  ]);

  // scaleFactor: fraction of the baseline year covered by the selected range
  // 30 days selected → 30/365 ≈ 0.082, 365 days → 1.0
  const scaleFactor = useMemo(() => {
    if (!dateRange || !dateRange[0] || !dateRange[1]) return 1;
    const days = Math.abs(dateRange[1].diff(dateRange[0], 'days')) + 1;
    return days / BASELINE_DAYS;
  }, [dateRange]);

  // Human-readable label for the selected range
  const rangeLabel = useMemo(() => {
    if (!dateRange || !dateRange[0] || !dateRange[1]) return 'All Time';
    const days = Math.abs(dateRange[1].diff(dateRange[0], 'days')) + 1;
    if (days <= 1) return 'Today';
    if (days <= 7) return `Last ${days} Days`;
    if (days <= 31) return `Last ${days} Days`;
    if (days <= 92) return `~${Math.round(days / 30)} Months`;
    if (days <= 366) return `~${Math.round(days / 30)} Months`;
    return `${(days / 365).toFixed(1)} Years`;
  }, [dateRange]);

  const selectedDays = useMemo(() => {
    if (!dateRange || !dateRange[0] || !dateRange[1]) return 365;
    return Math.abs(dateRange[1].diff(dateRange[0], 'days')) + 1;
  }, [dateRange]);

  return (
    <GlobalFilterContext.Provider value={{ dateRange, setDateRange, scaleFactor, rangeLabel, selectedDays }}>
      {children}
    </GlobalFilterContext.Provider>
  );
}
