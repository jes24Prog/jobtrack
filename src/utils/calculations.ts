import {
  differenceInDays,
  parseISO,
  format,
  startOfMonth,
  startOfWeek,
} from 'date-fns';
import { Application } from '@types';

function toDate(date: string | Date): Date {
  if (typeof date === 'string') {
    return parseISO(date);
  }
  return date;
}

export function calculateApplicationHealth(
  updatedAt: string,
  thresholdDays: number,
): 'healthy' | 'needs_attention' | 'stale' {
  const updated = toDate(updatedAt);
  const now = new Date();
  const daysSince = differenceInDays(now, updated);

  if (daysSince >= thresholdDays) {
    return 'stale';
  }
  if (daysSince >= Math.floor(thresholdDays / 2)) {
    return 'needs_attention';
  }
  return 'healthy';
}

export function calculateConversionRate(from: number, to: number): number {
  if (from <= 0) return 0;
  return Math.round((to / from) * 100);
}

export function calculateFunnelMetrics(
  applications: Application[],
): { status: string; count: number; rate: number }[] {
  const statusCounts: Record<string, number> = {};
  const total = applications.length;

  for (const app of applications) {
    statusCounts[app.current_status] = (statusCounts[app.current_status] || 0) + 1;
  }

  const sorted = Object.entries(statusCounts)
    .map(([status, count]) => ({
      status,
      count,
      rate: total > 0 ? Math.round((count / total) * 100) : 0,
    }))
    .sort((a, b) => b.count - a.count);

  return sorted;
}

export function calculateDaysBetween(start: string, end: string): number {
  return differenceInDays(toDate(end), toDate(start));
}

export function calculateAverageDays(dates: string[]): number {
  if (dates.length < 2) return 0;

  const parsed = dates.map(toDate).sort((a, b) => a.getTime() - b.getTime());
  let totalDays = 0;

  for (let i = 1; i < parsed.length; i++) {
    totalDays += differenceInDays(parsed[i], parsed[i - 1]);
  }

  return Math.round(totalDays / (parsed.length - 1));
}

export function calculateMonthlyCounts(
  items: { created_at: string | Date }[],
): { month: string; count: number }[] {
  const counts: Record<string, number> = {};

  for (const item of items) {
    const d = toDate(item.created_at);
    const key = format(startOfMonth(d), 'yyyy-MM-dd');
    counts[key] = (counts[key] || 0) + 1;
  }

  return Object.entries(counts)
    .map(([month, count]) => ({ month, count }))
    .sort((a, b) => a.month.localeCompare(b.month));
}

export function calculateWeeklyCounts(
  items: { created_at: string | Date }[],
): { week: string; count: number }[] {
  const counts: Record<string, number> = {};

  for (const item of items) {
    const d = toDate(item.created_at);
    const key = format(startOfWeek(d, { weekStartsOn: 1 }), 'yyyy-MM-dd');
    counts[key] = (counts[key] || 0) + 1;
  }

  return Object.entries(counts)
    .map(([week, count]) => ({ week, count }))
    .sort((a, b) => a.week.localeCompare(b.week));
}

export function getGoalProgress(
  current: number,
  target: number,
): {
  percentage: number;
  status: 'not_started' | 'in_progress' | 'on_track' | 'completed' | 'exceeded';
} {
  if (target <= 0) {
    return { percentage: 0, status: 'not_started' };
  }

  const percentage = Math.min(Math.round((current / target) * 100), 999);

  if (current === 0) {
    return { percentage: 0, status: 'not_started' };
  }
  if (current > target) {
    return { percentage, status: 'exceeded' };
  }
  if (current === target) {
    return { percentage: 100, status: 'completed' };
  }
  if (percentage >= 70) {
    return { percentage, status: 'on_track' };
  }
  return { percentage, status: 'in_progress' };
}
