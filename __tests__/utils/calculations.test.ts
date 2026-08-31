import {
  calculateApplicationHealth,
  calculateConversionRate,
  calculateDaysBetween,
  calculateAverageDays,
  getGoalProgress,
} from '@utils/calculations';

describe('calculateApplicationHealth', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    jest.setSystemTime(new Date('2025-06-15T12:00:00Z'));
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('returns healthy for recent updates within half threshold', () => {
    const twoDaysAgo = new Date('2025-06-13T12:00:00Z');
    expect(calculateApplicationHealth(twoDaysAgo.toISOString(), 30)).toBe('healthy');
  });

  it('returns healthy one day before the half-threshold boundary', () => {
    const fourteenDaysAgo = new Date('2025-06-01T12:00:00Z');
    expect(calculateApplicationHealth(fourteenDaysAgo.toISOString(), 30)).toBe('healthy');
  });

  it('returns needs_attention at exactly half the threshold', () => {
    const fifteenDaysAgo = new Date('2025-05-31T12:00:00Z');
    expect(calculateApplicationHealth(fifteenDaysAgo.toISOString(), 30)).toBe('needs_attention');
  });

  it('returns needs_attention between half and full threshold', () => {
    const twentyDaysAgo = new Date('2025-05-26T12:00:00Z');
    expect(calculateApplicationHealth(twentyDaysAgo.toISOString(), 30)).toBe('needs_attention');
  });

  it('returns needs_attention with threshold of 14 at 7 days', () => {
    const sevenDaysAgo = new Date('2025-06-08T12:00:00Z');
    expect(calculateApplicationHealth(sevenDaysAgo.toISOString(), 14)).toBe('needs_attention');
  });

  it('returns stale at exactly the threshold', () => {
    const thirtyDaysAgo = new Date('2025-05-16T12:00:00Z');
    expect(calculateApplicationHealth(thirtyDaysAgo.toISOString(), 30)).toBe('stale');
  });

  it('returns stale well beyond the threshold', () => {
    const sixtyDaysAgo = new Date('2025-04-16T12:00:00Z');
    expect(calculateApplicationHealth(sixtyDaysAgo.toISOString(), 30)).toBe('stale');
  });

  it('returns healthy for today', () => {
    const today = new Date('2025-06-15T06:00:00Z');
    expect(calculateApplicationHealth(today.toISOString(), 30)).toBe('healthy');
  });
});

describe('calculateConversionRate', () => {
  it('calculates correct percentage', () => {
    expect(calculateConversionRate(200, 50)).toBe(25);
  });

  it('returns 100 when all convert', () => {
    expect(calculateConversionRate(10, 10)).toBe(100);
  });

  it('returns 0 when none convert', () => {
    expect(calculateConversionRate(10, 0)).toBe(0);
  });

  it('returns 0 when from is 0', () => {
    expect(calculateConversionRate(0, 5)).toBe(0);
  });

  it('returns 0 when from is negative', () => {
    expect(calculateConversionRate(-5, 3)).toBe(0);
  });

  it('returns 0 when both are 0', () => {
    expect(calculateConversionRate(0, 0)).toBe(0);
  });

  it('rounds to nearest integer', () => {
    expect(calculateConversionRate(3, 1)).toBe(33);
  });

  it('rounds up when appropriate', () => {
    expect(calculateConversionRate(3, 2)).toBe(67);
  });

  it('handles large numbers', () => {
    expect(calculateConversionRate(1000000, 500000)).toBe(50);
  });

  it('handles decimal results by rounding', () => {
    expect(calculateConversionRate(7, 1)).toBe(14);
  });
});

describe('calculateDaysBetween', () => {
  it('calculates days between two dates', () => {
    expect(calculateDaysBetween('2025-01-01', '2025-01-10')).toBe(9);
  });

  it('returns 0 for same date', () => {
    expect(calculateDaysBetween('2025-01-01', '2025-01-01')).toBe(0);
  });

  it('returns negative when end is before start', () => {
    expect(calculateDaysBetween('2025-01-10', '2025-01-01')).toBe(-9);
  });

  it('handles month boundaries', () => {
    expect(calculateDaysBetween('2025-01-31', '2025-02-03')).toBe(3);
  });

  it('handles year boundaries', () => {
    expect(calculateDaysBetween('2024-12-30', '2025-01-02')).toBe(3);
  });

  it('handles leap year', () => {
    expect(calculateDaysBetween('2024-02-28', '2024-03-01')).toBe(2);
  });

  it('handles full month', () => {
    expect(calculateDaysBetween('2025-01-01', '2025-02-01')).toBe(31);
  });

  it('handles full year', () => {
    expect(calculateDaysBetween('2025-01-01', '2026-01-01')).toBe(365);
  });
});

describe('calculateAverageDays', () => {
  it('returns 0 for empty array', () => {
    expect(calculateAverageDays([])).toBe(0);
  });

  it('returns 0 for single date', () => {
    expect(calculateAverageDays(['2025-01-01'])).toBe(0);
  });

  it('calculates average for two dates', () => {
    expect(calculateAverageDays(['2025-01-01', '2025-01-11'])).toBe(10);
  });

  it('calculates average for three equally spaced dates', () => {
    expect(calculateAverageDays(['2025-01-01', '2025-01-06', '2025-01-11'])).toBe(5);
  });

  it('rounds the result', () => {
    expect(calculateAverageDays(['2025-01-01', '2025-01-04', '2025-01-10'])).toBe(5);
  });

  it('returns 0 for identical dates', () => {
    expect(calculateAverageDays(['2025-01-01', '2025-01-01'])).toBe(0);
  });

  it('sorts dates before calculating', () => {
    expect(calculateAverageDays(['2025-01-11', '2025-01-01'])).toBe(10);
  });

  it('handles unsorted dates with multiple gaps', () => {
    const result = calculateAverageDays([
      '2025-01-20',
      '2025-01-01',
      '2025-01-10',
    ]);
    expect(result).toBe(10);
  });

  it('handles large date ranges', () => {
    expect(calculateAverageDays(['2025-01-01', '2025-04-01'])).toBe(90);
  });
});

describe('getGoalProgress', () => {
  it('returns not_started when current is 0', () => {
    expect(getGoalProgress(0, 10)).toEqual({ percentage: 0, status: 'not_started' });
  });

  it('returns not_started when target is 0', () => {
    expect(getGoalProgress(0, 0)).toEqual({ percentage: 0, status: 'not_started' });
  });

  it('returns not_started when target is negative', () => {
    expect(getGoalProgress(5, -1)).toEqual({ percentage: 0, status: 'not_started' });
  });

  it('returns in_progress when under 70%', () => {
    expect(getGoalProgress(3, 10)).toEqual({ percentage: 30, status: 'in_progress' });
  });

  it('returns in_progress at 50%', () => {
    expect(getGoalProgress(5, 10)).toEqual({ percentage: 50, status: 'in_progress' });
  });

  it('returns in_progress at 69%', () => {
    expect(getGoalProgress(69, 100)).toEqual({ percentage: 69, status: 'in_progress' });
  });

  it('returns on_track at exactly 70%', () => {
    expect(getGoalProgress(7, 10)).toEqual({ percentage: 70, status: 'on_track' });
  });

  it('returns on_track between 70% and 99%', () => {
    expect(getGoalProgress(9, 10)).toEqual({ percentage: 90, status: 'on_track' });
  });

  it('returns on_track at 99%', () => {
    expect(getGoalProgress(99, 100)).toEqual({ percentage: 99, status: 'on_track' });
  });

  it('returns completed when current equals target', () => {
    expect(getGoalProgress(10, 10)).toEqual({ percentage: 100, status: 'completed' });
  });

  it('returns exceeded when current exceeds target', () => {
    expect(getGoalProgress(15, 10)).toEqual({ percentage: 150, status: 'exceeded' });
  });

  it('caps percentage at 999 for large exceedances', () => {
    expect(getGoalProgress(10000, 1)).toEqual({ percentage: 999, status: 'exceeded' });
  });

  it('handles small targets', () => {
    expect(getGoalProgress(2, 1)).toEqual({ percentage: 200, status: 'exceeded' });
  });
});
