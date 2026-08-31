import {
  validateEmail,
  validateUrl,
  validateRequired,
  validateSalary,
  validateDate,
  validateApplication,
} from '@utils/validators';

describe('validateEmail', () => {
  it('returns valid for correct email', () => {
    expect(validateEmail('user@example.com')).toEqual({ valid: true });
  });

  it('returns valid for email with subdomain', () => {
    expect(validateEmail('user@mail.example.com')).toEqual({ valid: true });
  });

  it('returns valid for email with plus addressing', () => {
    expect(validateEmail('user+tag@example.com')).toEqual({ valid: true });
  });

  it('returns valid for email with dots in local part', () => {
    expect(validateEmail('first.last@example.com')).toEqual({ valid: true });
  });

  it('returns invalid for missing @', () => {
    const result = validateEmail('userexample.com');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Invalid email format');
  });

  it('returns invalid for missing domain', () => {
    const result = validateEmail('user@');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Invalid email format');
  });

  it('returns invalid for missing TLD', () => {
    const result = validateEmail('user@example');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Invalid email format');
  });

  it('returns invalid for email with spaces', () => {
    const result = validateEmail('user @example.com');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Invalid email format');
  });

  it('returns invalid for empty string', () => {
    const result = validateEmail('');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Email is required');
  });

  it('returns invalid for whitespace only', () => {
    const result = validateEmail('   ');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Email is required');
  });
});

describe('validateUrl', () => {
  it('returns valid for https URL', () => {
    expect(validateUrl('https://example.com')).toEqual({ valid: true });
  });

  it('returns valid for http URL', () => {
    expect(validateUrl('http://example.com')).toEqual({ valid: true });
  });

  it('returns valid for URL with path', () => {
    expect(validateUrl('https://example.com/jobs/123')).toEqual({ valid: true });
  });

  it('returns valid for URL with query params', () => {
    expect(validateUrl('https://example.com?q=search&page=1')).toEqual({ valid: true });
  });

  it('returns valid for empty string', () => {
    expect(validateUrl('')).toEqual({ valid: true });
  });

  it('returns valid for whitespace only', () => {
    expect(validateUrl('   ')).toEqual({ valid: true });
  });

  it('returns invalid for ftp protocol', () => {
    const result = validateUrl('ftp://example.com');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('URL must use http or https protocol');
  });

  it('returns invalid for javascript protocol', () => {
    const result = validateUrl('javascript:alert(1)');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('URL must use http or https protocol');
  });

  it('returns invalid for malformed URL', () => {
    const result = validateUrl('not-a-url');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Invalid URL format');
  });

  it('returns invalid for missing protocol', () => {
    const result = validateUrl('example.com');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Invalid URL format');
  });
});

describe('validateRequired', () => {
  it('returns valid for non-empty string', () => {
    expect(validateRequired('hello', 'Name')).toEqual({ valid: true });
  });

  it('returns valid for string with leading/trailing spaces', () => {
    expect(validateRequired('  hello  ', 'Name')).toEqual({ valid: true });
  });

  it('returns invalid for empty string', () => {
    const result = validateRequired('', 'Name');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Name is required');
  });

  it('returns invalid for whitespace only', () => {
    const result = validateRequired('   ', 'Name');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Name is required');
  });

  it('returns invalid for null', () => {
    const result = validateRequired(null, 'Name');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Name is required');
  });

  it('returns invalid for undefined', () => {
    const result = validateRequired(undefined, 'Name');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Name is required');
  });

  it('includes field name in error message', () => {
    const result = validateRequired('', 'Email Address');
    expect(result.error).toBe('Email Address is required');
  });
});

describe('validateSalary', () => {
  it('returns valid for valid range', () => {
    expect(validateSalary(50000, 100000)).toEqual({ valid: true });
  });

  it('returns valid for min only', () => {
    expect(validateSalary(50000, null)).toEqual({ valid: true });
  });

  it('returns valid for max only', () => {
    expect(validateSalary(null, 100000)).toEqual({ valid: true });
  });

  it('returns valid for both null', () => {
    expect(validateSalary(null, null)).toEqual({ valid: true });
  });

  it('returns valid for both undefined', () => {
    expect(validateSalary(undefined, undefined)).toEqual({ valid: true });
  });

  it('returns valid for zero values', () => {
    expect(validateSalary(0, 0)).toEqual({ valid: true });
  });

  it('returns valid for equal values', () => {
    expect(validateSalary(50000, 50000)).toEqual({ valid: true });
  });

  it('returns invalid when min exceeds max', () => {
    const result = validateSalary(100000, 50000);
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Minimum salary cannot exceed maximum salary');
  });

  it('returns invalid for negative min', () => {
    const result = validateSalary(-1000, 50000);
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Minimum salary cannot be negative');
  });

  it('returns invalid for negative max', () => {
    const result = validateSalary(50000, -1000);
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Maximum salary cannot be negative');
  });

  it('returns invalid for both negative', () => {
    const result = validateSalary(-5000, -1000);
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Minimum salary cannot be negative');
  });
});

describe('validateDate', () => {
  it('returns valid for valid ISO date', () => {
    expect(validateDate('2025-01-15')).toEqual({ valid: true });
  });

  it('returns valid for valid ISO datetime', () => {
    expect(validateDate('2025-01-15T10:30:00Z')).toEqual({ valid: true });
  });

  it('returns valid for empty string', () => {
    expect(validateDate('')).toEqual({ valid: true });
  });

  it('returns valid for null', () => {
    expect(validateDate(null)).toEqual({ valid: true });
  });

  it('returns valid for undefined', () => {
    expect(validateDate(undefined)).toEqual({ valid: true });
  });

  it('returns invalid for invalid date string', () => {
    const result = validateDate('not-a-date');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Invalid date');
  });

  it('returns invalid for nonsense string', () => {
    const result = validateDate('hello-world');
    expect(result.valid).toBe(false);
    expect(result.error).toBe('Invalid date');
  });
});

describe('validateApplication', () => {
  const validApplication = {
    job_title: 'Software Engineer',
    job_url: 'https://example.com/job',
    salary_min: 50000,
    salary_max: 100000,
  };

  it('returns valid for complete application', () => {
    const result = validateApplication(validApplication);
    expect(result.valid).toBe(true);
    expect(Object.keys(result.errors)).toHaveLength(0);
  });

  it('returns valid for application with only job_title', () => {
    const result = validateApplication({ job_title: 'Developer' });
    expect(result.valid).toBe(true);
  });

  it('returns valid for empty optional fields', () => {
    const result = validateApplication({ job_title: 'Developer', job_url: '', salary_min: null, salary_max: null });
    expect(result.valid).toBe(true);
  });

  it('returns invalid when job_title is missing', () => {
    const result = validateApplication({});
    expect(result.valid).toBe(false);
    expect(result.errors.job_title).toBe('Job title is required');
  });

  it('returns invalid when job_title is null', () => {
    const result = validateApplication({ job_title: null });
    expect(result.valid).toBe(false);
    expect(result.errors.job_title).toBe('Job title is required');
  });

  it('returns invalid when job_title is empty string', () => {
    const result = validateApplication({ job_title: '' });
    expect(result.valid).toBe(false);
    expect(result.errors.job_title).toBe('Job title is required');
  });

  it('returns invalid for invalid job_url', () => {
    const result = validateApplication({
      job_title: 'Developer',
      job_url: 'not-a-url',
    });
    expect(result.valid).toBe(false);
    expect(result.errors.job_url).toBe('Invalid URL format');
  });

  it('returns invalid for invalid salary range', () => {
    const result = validateApplication({
      job_title: 'Developer',
      salary_min: 100000,
      salary_max: 50000,
    });
    expect(result.valid).toBe(false);
    expect(result.errors.salary).toBe('Minimum salary cannot exceed maximum salary');
  });

  it('returns invalid for negative salary', () => {
    const result = validateApplication({
      job_title: 'Developer',
      salary_min: -1000,
    });
    expect(result.valid).toBe(false);
    expect(result.errors.salary).toBe('Minimum salary cannot be negative');
  });

  it('collects multiple errors', () => {
    const result = validateApplication({
      job_url: 'invalid',
      salary_min: 100000,
      salary_max: 50000,
    });
    expect(result.valid).toBe(false);
    expect(result.errors.job_title).toBeDefined();
    expect(result.errors.job_url).toBeDefined();
    expect(result.errors.salary).toBeDefined();
  });

  it('returns valid for valid posting_date', () => {
    const result = validateApplication({
      job_title: 'Developer',
      posting_date: '2025-01-15',
    });
    expect(result.valid).toBe(true);
  });

  it('returns invalid for invalid posting_date', () => {
    const result = validateApplication({
      job_title: 'Developer',
      posting_date: 'not-a-date',
    });
    expect(result.valid).toBe(false);
    expect(result.errors.posting_date).toBeDefined();
  });

  it('returns valid for valid deadline', () => {
    const result = validateApplication({
      job_title: 'Developer',
      deadline: '2025-12-31',
    });
    expect(result.valid).toBe(true);
  });

  it('returns invalid for invalid deadline', () => {
    const result = validateApplication({
      job_title: 'Developer',
      deadline: 'invalid-date',
    });
    expect(result.valid).toBe(false);
    expect(result.errors.deadline).toBeDefined();
  });

  it('returns valid for valid applied_date', () => {
    const result = validateApplication({
      job_title: 'Developer',
      applied_date: '2025-06-01',
    });
    expect(result.valid).toBe(true);
  });

  it('returns invalid for invalid applied_date', () => {
    const result = validateApplication({
      job_title: 'Developer',
      applied_date: 'bad-date',
    });
    expect(result.valid).toBe(false);
    expect(result.errors.applied_date).toBeDefined();
  });

  it('accepts valid application with all optional fields', () => {
    const result = validateApplication({
      job_title: 'Senior Engineer',
      job_url: 'https://company.com/careers/senior',
      salary_min: 80000,
      salary_max: 150000,
      posting_date: '2025-01-01',
      deadline: '2025-06-30',
      applied_date: '2025-02-15',
    });
    expect(result.valid).toBe(true);
    expect(Object.keys(result.errors)).toHaveLength(0);
  });
});
