import {
  formatDate,
  formatDateTime,
  formatRelativeDate,
  formatSalary,
  formatFileSize,
  truncate,
} from '@utils/formatting';

describe('formatDate', () => {
  it('formats with default format', () => {
    expect(formatDate('2025-01-15')).toBe('Jan 15, 2025');
  });

  it('formats with yyyy-MM-dd format', () => {
    expect(formatDate('2025-01-15', 'yyyy-MM-dd')).toBe('2025-01-15');
  });

  it('formats with full month name', () => {
    expect(formatDate('2025-01-15', 'MMMM d, yyyy')).toBe('January 15, 2025');
  });

  it('formats with short month and day without leading zero', () => {
    expect(formatDate('2025-03-05', 'MMM d, yyyy')).toBe('Mar 5, 2025');
  });

  it('formats with day-month-year', () => {
    expect(formatDate('2025-12-25', 'dd/MM/yyyy')).toBe('25/12/2025');
  });

  it('accepts Date object', () => {
    expect(formatDate(new Date(2025, 0, 15))).toBe('Jan 15, 2025');
  });

  it('returns empty string for invalid date', () => {
    expect(formatDate('not-a-date')).toBe('');
  });

  it('returns empty string for empty string', () => {
    expect(formatDate('')).toBe('');
  });
});

describe('formatDateTime', () => {
  it('formats datetime correctly', () => {
    const result = formatDateTime('2025-01-15T14:30:00');
    expect(result).toMatch(/Jan 15, 2025/);
    expect(result).toMatch(/\d{1,2}:\d{2} [AP]M/);
  });

  it('returns empty string for invalid datetime', () => {
    expect(formatDateTime('not-a-date')).toBe('');
  });

  it('accepts Date object', () => {
    const date = new Date(2025, 0, 15, 14, 30, 0);
    const result = formatDateTime(date);
    expect(result).toMatch(/Jan 15, 2025/);
  });

  it('returns empty string for empty string', () => {
    expect(formatDateTime('')).toBe('');
  });
});

describe('formatRelativeDate', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2025-06-15T12:00:00Z'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('returns Just now for dates within 60 seconds', () => {
    const thirtySecondsAgo = new Date('2025-06-15T11:59:30Z');
    expect(formatRelativeDate(thirtySecondsAgo.toISOString())).toBe('Just now');
  });

  it('returns Xm ago for minutes', () => {
    const fiveMinAgo = new Date('2025-06-15T11:55:00Z');
    expect(formatRelativeDate(fiveMinAgo.toISOString())).toBe('5m ago');
  });

  it('returns Xm ago for 1 minute', () => {
    const oneMinAgo = new Date('2025-06-15T11:59:00Z');
    expect(formatRelativeDate(oneMinAgo.toISOString())).toBe('1m ago');
  });

  it('returns 59m ago at the boundary', () => {
    const fiftyNineMinAgo = new Date('2025-06-15T11:01:00Z');
    expect(formatRelativeDate(fiftyNineMinAgo.toISOString())).toBe('59m ago');
  });

  it('returns Xh ago for hours', () => {
    const twoHoursAgo = new Date('2025-06-15T10:00:00Z');
    expect(formatRelativeDate(twoHoursAgo.toISOString())).toBe('2h ago');
  });

  it('returns 1h ago for 1 hour', () => {
    const oneHourAgo = new Date('2025-06-15T11:00:00Z');
    expect(formatRelativeDate(oneHourAgo.toISOString())).toBe('1h ago');
  });

  it('returns 23h ago at the boundary', () => {
    const twentyThreeHoursAgo = new Date('2025-06-14T13:00:00Z');
    expect(formatRelativeDate(twentyThreeHoursAgo.toISOString())).toBe('23h ago');
  });

  it('returns relative date string for days', () => {
    const threeDaysAgo = new Date('2025-06-12T12:00:00Z');
    const result = formatRelativeDate(threeDaysAgo.toISOString());
    expect(result).toContain('3 days ago');
  });

  it('returns relative date string for months', () => {
    const oneMonthAgo = new Date('2025-05-15T12:00:00Z');
    const result = formatRelativeDate(oneMonthAgo.toISOString());
    expect(result).toContain('month');
  });

  it('returns relative date string for future dates', () => {
    const futureDate = new Date('2025-07-15T12:00:00Z');
    const result = formatRelativeDate(futureDate.toISOString());
    expect(result).toContain('about');
  });

  it('returns empty string for invalid date', () => {
    expect(formatRelativeDate('not-a-date')).toBe('');
  });
});

describe('formatSalary', () => {
  it('formats range with min and max', () => {
    expect(formatSalary(50000, 100000)).toBe('$50,000 - $100,000');
  });

  it('formats min only', () => {
    expect(formatSalary(50000, null)).toBe('$50,000+');
  });

  it('formats max only', () => {
    expect(formatSalary(null, 100000)).toBe('Up to $100,000');
  });

  it('returns empty string when both are null', () => {
    expect(formatSalary(null, null)).toBe('');
  });

  it('returns empty string when both are undefined', () => {
    expect(formatSalary(undefined, undefined)).toBe('');
  });

  it('returns empty string for zero values', () => {
    expect(formatSalary(0, 0)).toBe('');
  });

  it('treats zero min as not present', () => {
    expect(formatSalary(0, 100000)).toBe('Up to $100,000');
  });

  it('treats zero max as not present', () => {
    expect(formatSalary(50000, 0)).toBe('$50,000+');
  });

  it('formats with EUR currency', () => {
    const result = formatSalary(50000, 100000, 'EUR');
    expect(result).toContain('50,000');
    expect(result).toContain('100,000');
    expect(result).toContain('€');
  });

  it('formats with GBP currency', () => {
    const result = formatSalary(30000, 60000, 'GBP');
    expect(result).toContain('30,000');
    expect(result).toContain('60,000');
    expect(result).toContain('£');
  });

  it('formats min only with EUR', () => {
    const result = formatSalary(40000, null, 'EUR');
    expect(result).toContain('40,000');
    expect(result).toContain('€');
    expect(result).toContain('+');
  });

  it('formats max only with EUR', () => {
    const result = formatSalary(null, 80000, 'EUR');
    expect(result).toContain('80,000');
    expect(result).toContain('€');
    expect(result).toMatch(/^Up to/);
  });
});

describe('formatFileSize', () => {
  it('returns 0 B for zero bytes', () => {
    expect(formatFileSize(0)).toBe('0 B');
  });

  it('formats bytes', () => {
    expect(formatFileSize(500)).toBe('500 B');
  });

  it('formats 1 KB', () => {
    expect(formatFileSize(1024)).toBe('1.0 KB');
  });

  it('formats partial KB', () => {
    expect(formatFileSize(1536)).toBe('1.5 KB');
  });

  it('formats large KB without decimal', () => {
    expect(formatFileSize(10240)).toBe('10 KB');
  });

  it('formats 1 MB', () => {
    expect(formatFileSize(1048576)).toBe('1.0 MB');
  });

  it('formats partial MB', () => {
    expect(formatFileSize(1572864)).toBe('1.5 MB');
  });

  it('formats large MB without decimal', () => {
    expect(formatFileSize(10485760)).toBe('10 MB');
  });

  it('formats 1 GB', () => {
    expect(formatFileSize(1073741824)).toBe('1.0 GB');
  });

  it('formats partial GB', () => {
    expect(formatFileSize(1610612736)).toBe('1.5 GB');
  });

  it('returns empty string for negative bytes', () => {
    expect(formatFileSize(-100)).toBe('');
  });

  it('formats exactly 1024 bytes as 1.0 KB', () => {
    expect(formatFileSize(1024)).toBe('1.0 KB');
  });
});

describe('truncate', () => {
  it('returns original text when shorter than maxLength', () => {
    expect(truncate('hello', 10)).toBe('hello');
  });

  it('returns original text when equal to maxLength', () => {
    expect(truncate('hello', 5)).toBe('hello');
  });

  it('truncates and adds ellipsis when longer than maxLength', () => {
    expect(truncate('hello world', 5)).toBe('hell…');
  });

  it('truncates to maxLength characters total', () => {
    const result = truncate('abcdefghij', 7);
    expect(result).toBe('abcdef…');
    expect(result.length).toBe(7);
  });

  it('returns empty string for empty input', () => {
    expect(truncate('', 10)).toBe('');
  });

  it('returns empty string for falsy input', () => {
    expect(truncate(null as unknown as string, 10)).toBe('');
  });

  it('handles single character maxLength', () => {
    expect(truncate('hello', 1)).toBe('…');
  });

  it('handles very long text', () => {
    const longText = 'a'.repeat(1000);
    const result = truncate(longText, 50);
    expect(result.length).toBe(50);
    expect(result).toBe('a'.repeat(49) + '…');
  });
});
