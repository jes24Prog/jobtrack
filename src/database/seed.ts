export async function seedDatabase(options: any = {}): Promise<void> {
  const { getDatabase } = require('./connection');
  const db = await getDatabase();

  const statusCount = await db.execute(
    'SELECT COUNT(*) as count FROM statuses;',
  );
  if (statusCount.rows[0].count === 0) {
    const now = new Date().toISOString();
    const statuses = [
      { id: 'status-wishlist', name: 'Wishlist', color: '#9CA3AF', icon: 'bookmark', order: 0, is_custom: false, is_system: false },
      { id: 'status-researching', name: 'Researching', color: '#60A5FA', icon: 'search', order: 1, is_custom: false, is_system: false },
      { id: 'status-applied', name: 'Applied', color: '#34D399', icon: 'send', order: 2, is_custom: false, is_system: true },
      { id: 'status-interview', name: 'Interview', color: '#FBBF24', icon: 'briefcase', order: 3, is_custom: false, is_system: true },
      { id: 'status-offer', name: 'Offer', color: '#A78BFA', icon: 'gift', order: 4, is_custom: false, is_system: true },
      { id: 'status-accepted', name: 'Accepted', color: '#10B981', icon: 'check-circle', order: 5, is_custom: false, is_system: true },
      { id: 'status-rejected', name: 'Rejected', color: '#EF4444', icon: 'x-circle', order: 6, is_custom: false, is_system: true },
      { id: 'status-declined', name: 'Declined', color: '#F97316', icon: 'minus-circle', order: 7, is_custom: false, is_system: true },
      { id: 'status-withdrawn', name: 'Withdrawn', color: '#6B7280', icon: 'arrow-left-circle', order: 8, is_custom: false, is_system: false },
      { id: 'status-ghosted', name: 'Ghosted', color: '#D1D5DB', icon: 'eye-off', order: 9, is_custom: false, is_system: false },
      { id: 'status-pending', name: 'Pending', color: '#F59E0B', icon: 'clock', order: 10, is_custom: false, is_system: false },
    ];
    for (const status of statuses) {
      await db.execute(
        `INSERT INTO statuses (id, name, color, icon, "order", is_custom, is_system, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?);`,
        [status.id, status.name, status.color, status.icon, status.order, status.is_custom ? 1 : 0, status.is_system ? 1 : 0, now],
      );
    }
  }

  const settingsCount = await db.execute(
    'SELECT COUNT(*) as count FROM settings;',
  );
  if (settingsCount.rows[0].count === 0) {
    const now = new Date().toISOString();
    await db.execute(
      `INSERT INTO settings (id, theme, default_status, default_currency, default_source, stale_threshold_days,
        notification_interviews, notification_follow_ups, notification_tasks, notification_deadlines,
        biometric_enabled, onboarding_completed, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);`,
      ['default', 'system', 'status-wishlist', 'USD', 'LinkedIn', 14, 1, 1, 1, 1, 0, 0, now, now],
    );
  }

  if (options.testData) {
    await seedTestData(db);
  }
}

async function seedTestData(db: any): Promise<void> {
  const { v4: uuidv4 } = require('uuid');
  const now = new Date().toISOString();

  const companyCount = await db.execute('SELECT COUNT(*) as count FROM companies;');
  if (companyCount.rows[0].count > 0) {
    return;
  }

  const companies = [
    { id: uuidv4(), name: 'Acme Corp', website: 'https://acme.com', industry: 'Technology', size: '1000-5000', location: 'New York, NY' },
    { id: uuidv4(), name: 'TechFlow Inc', website: 'https://techflow.io', industry: 'SaaS', size: '200-500', location: 'San Francisco, CA' },
    { id: uuidv4(), name: 'DataVault', website: 'https://datavault.dev', industry: 'Data Analytics', size: '500-1000', location: 'Austin, TX' },
  ];
  for (const c of companies) {
    await db.execute(
      `INSERT INTO companies (id, name, logo_uri, website, industry, size, location, notes, created_at, updated_at) VALUES (?, ?, NULL, ?, ?, ?, ?, '', ?, ?);`,
      [c.id, c.name, c.website, c.industry, c.size, c.location, now, now],
    );
  }

  const applicationId = uuidv4();
  const contactId = uuidv4();
  await db.execute(
    `INSERT INTO contacts (id, name, position, company_id, email, phone, linkedin, notes, relationship, created_at, updated_at)
     VALUES (?, 'John Smith', 'Hiring Manager', ?, 'john@acme.com', '+1-555-0199', 'https://linkedin.com/in/johnsmith', 'Met at career fair', 'Hiring Manager', ?, ?);`,
    [contactId, companies[0].id, now, now],
  );

  await db.execute(
    `INSERT INTO applications (id, company_id, job_title, job_description, job_url, job_type, employment_type, remote_type, location,
      salary_min, salary_max, currency, posting_date, deadline, applied_date, current_status, priority, source,
      recruiter_id, contact_id, resume_id, cover_letter_id, tags, notes, is_favorite, is_archived, created_at, updated_at)
     VALUES (?, ?, 'Senior Engineer', 'Build amazing products', 'https://acme.com/jobs/1', 'full-time', 'full-time', 'hybrid', 'New York, NY',
      150000, 200000, 'USD', ?, ?, ?, 'Applied', 'high', 'LinkedIn',
      ?, ?, NULL, NULL, '["tech","senior"]', 'Exciting opportunity', 1, 0, ?, ?);`,
    [applicationId, companies[0].id, now, now, now, contactId, contactId, now, now],
  );

  const interviewId = uuidv4();
  const futureDate = new Date();
  futureDate.setDate(futureDate.getDate() + 7);
  await db.execute(
    `INSERT INTO interviews (id, application_id, type, date, time, duration_minutes, interviewer, location, meeting_url, phone_number, notes, preparation_notes, outcome, created_at, updated_at)
     VALUES (?, ?, 'technical', ?, '2:00 PM', 60, 'John Smith', NULL, 'https://zoom.us/j/123', NULL, 'Technical interview', 'Review system design', NULL, ?, ?);`,
    [interviewId, applicationId, futureDate.toISOString(), now, now],
  );

  const taskId = uuidv4();
  await db.execute(
    `INSERT INTO tasks (id, application_id, title, description, due_date, priority, is_completed, completed_at, notes, parent_id, is_recurring, recurring_interval, created_at, updated_at)
     VALUES (?, ?, 'Prepare for interview', 'Review system design concepts', ?, 'high', 0, NULL, '', NULL, 0, NULL, ?, ?);`,
    [taskId, applicationId, futureDate.toISOString(), now, now],
  );

  await db.execute(
    `INSERT INTO notes (id, application_id, content, category, is_important, created_at, updated_at)
     VALUES (?, ?, 'Research the company culture and prepare questions', 'general', 0, ?, ?);`,
    [uuidv4(), applicationId, now, now],
  );

  await db.execute(
    `INSERT INTO documents (id, application_id, name, type, file_uri, mime_type, file_size, version, notes, created_at, updated_at)
     VALUES (?, ?, 'Resume_v1.pdf', 'resume', '/documents/resume.pdf', 'application/pdf', 245000, '1.0', 'Main resume', ?, ?);`,
    [uuidv4(), applicationId, now, now],
  );

  await db.execute(
    `INSERT INTO offers (id, application_id, base_salary, bonus, equity, benefits, start_date, expiration_date, status, notes, created_at, updated_at)
     VALUES (?, ?, 180000, 30000, '0.1% over 4 years', 'Full benefits package', ?, ?, 'received', 'Great offer', ?, ?);`,
    [uuidv4(), applicationId, futureDate.toISOString(), futureDate.toISOString(), now, now],
  );

  await db.execute(
    `INSERT INTO goals (id, title, target, current, type, period, start_date, end_date, is_archived, created_at, updated_at)
     VALUES (?, 'Apply to 20 companies', 20, 5, 'applications', 'monthly', ?, ?, 0, ?, ?);`,
    [uuidv4(), now, futureDate.toISOString(), now, now],
  );

  await db.execute(
    `INSERT INTO reminders (id, application_id, interview_id, task_id, title, date, time, is_completed, notification_id, created_at)
     VALUES (?, ?, ?, ?, 'Follow up on application', ?, '10:00 AM', 0, NULL, ?);`,
    [uuidv4(), applicationId, interviewId, taskId, futureDate.toISOString(), now],
  );

  await db.execute(
    `INSERT INTO activities (id, application_id, type, title, description, metadata, created_at)
     VALUES (?, ?, 'application_created', 'Application created', 'Applied to Senior Engineer at Acme Corp', NULL, ?);`,
    [uuidv4(), applicationId, now],
  );
}
