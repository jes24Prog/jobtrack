import { format, formatDistanceToNow, parseISO } from 'date-fns';

function toDate(date: string | Date): Date {
  if (typeof date === 'string') {
    return parseISO(date);
  }
  return date;
}

export function formatDate(date: string | Date, fmt: string = 'MMM d, yyyy'): string {
  try {
    return format(toDate(date), fmt);
  } catch {
    return '';
  }
}

export function formatDateTime(date: string | Date): string {
  try {
    return format(toDate(date), 'MMM d, yyyy h:mm a');
  } catch {
    return '';
  }
}

export function formatRelativeDate(date: string | Date): string {
  try {
    const d = toDate(date);
    const now = new Date();
    const diffMs = now.getTime() - d.getTime();
    const diffSeconds = Math.floor(diffMs / 1000);
    const diffMinutes = Math.floor(diffSeconds / 60);
    const diffHours = Math.floor(diffMinutes / 60);

    if (diffMs < 0) {
      return formatDistanceToNow(d, { addSuffix: true });
    }
    if (diffSeconds < 60) {
      return 'Just now';
    }
    if (diffMinutes < 60) {
      return `${diffMinutes}m ago`;
    }
    if (diffHours < 24) {
      return `${diffHours}h ago`;
    }
    return formatDistanceToNow(d, { addSuffix: true });
  } catch {
    return '';
  }
}

export function formatSalary(
  min?: number | null,
  max?: number | null,
  currency: string = 'USD',
): string {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  });

  const hasMin = min != null && min > 0;
  const hasMax = max != null && max > 0;

  if (!hasMin && !hasMax) {
    return '';
  }

  if (hasMin && hasMax) {
    return `${formatter.format(min)} - ${formatter.format(max)}`;
  }

  if (hasMin) {
    return `${formatter.format(min)}+`;
  }

  return `Up to ${formatter.format(max!)}`;
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  if (bytes < 0) return '';

  const units = ['B', 'KB', 'MB', 'GB', 'TB'];
  const k = 1024;
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  const idx = Math.min(i, units.length - 1);
  const value = bytes / Math.pow(k, idx);

  return `${value < 10 ? value.toFixed(1) : Math.round(value)} ${units[idx]}`;
}

export function truncate(text: string, maxLength: number): string {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength - 1)}…`;
}
