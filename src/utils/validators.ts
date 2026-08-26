import { parseISO, isValid } from 'date-fns';
import { Application } from '@types';

interface ValidationResult {
  valid: boolean;
  error?: string;
}

interface ApplicationValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export function validateEmail(email: string): ValidationResult {
  if (!email || email.trim().length === 0) {
    return { valid: false, error: 'Email is required' };
  }
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(email)) {
    return { valid: false, error: 'Invalid email format' };
  }
  return { valid: true };
}

export function validateUrl(url: string): ValidationResult {
  if (!url || url.trim().length === 0) {
    return { valid: true };
  }
  try {
    const parsed = new URL(url);
    if (!['http:', 'https:'].includes(parsed.protocol)) {
      return { valid: false, error: 'URL must use http or https protocol' };
    }
    return { valid: true };
  } catch {
    return { valid: false, error: 'Invalid URL format' };
  }
}

export function validateRequired(
  value: string | null | undefined,
  fieldName: string,
): ValidationResult {
  if (value == null || (typeof value === 'string' && value.trim().length === 0)) {
    return { valid: false, error: `${fieldName} is required` };
  }
  return { valid: true };
}

export function validateSalary(
  min?: number | null,
  max?: number | null,
): ValidationResult {
  if (min != null && min < 0) {
    return { valid: false, error: 'Minimum salary cannot be negative' };
  }
  if (max != null && max < 0) {
    return { valid: false, error: 'Maximum salary cannot be negative' };
  }
  if (min != null && max != null && min > max) {
    return { valid: false, error: 'Minimum salary cannot exceed maximum salary' };
  }
  return { valid: true };
}

export function validateDate(date: string | null | undefined): ValidationResult {
  if (date == null || date === '') {
    return { valid: true };
  }
  try {
    const parsed = typeof date === 'string' ? parseISO(date) : date;
    if (!isValid(parsed)) {
      return { valid: false, error: 'Invalid date' };
    }
    return { valid: true };
  } catch {
    return { valid: false, error: 'Invalid date format' };
  }
}

export function validateApplication(
  application: Partial<Application>,
): ApplicationValidationResult {
  const errors: Record<string, string> = {};

  const titleResult = validateRequired(application.job_title ?? null, 'Job title');
  if (!titleResult.valid) {
    errors.job_title = titleResult.error!;
  }

  if (application.job_url) {
    const urlResult = validateUrl(application.job_url);
    if (!urlResult.valid) {
      errors.job_url = urlResult.error!;
    }
  }

  const salaryResult = validateSalary(
    application.salary_min ?? null,
    application.salary_max ?? null,
  );
  if (!salaryResult.valid) {
    errors.salary = salaryResult.error!;
  }

  if (application.posting_date) {
    const dateResult = validateDate(
      typeof application.posting_date === 'string'
        ? application.posting_date
        : application.posting_date?.toISOString() ?? null,
    );
    if (!dateResult.valid) {
      errors.posting_date = dateResult.error!;
    }
  }

  if (application.deadline) {
    const dateResult = validateDate(
      typeof application.deadline === 'string'
        ? application.deadline
        : application.deadline?.toISOString() ?? null,
    );
    if (!dateResult.valid) {
      errors.deadline = dateResult.error!;
    }
  }

  if (application.applied_date) {
    const dateResult = validateDate(
      typeof application.applied_date === 'string'
        ? application.applied_date
        : application.applied_date?.toISOString() ?? null,
    );
    if (!dateResult.valid) {
      errors.applied_date = dateResult.error!;
    }
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
