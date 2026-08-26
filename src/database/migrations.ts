import { type DB } from '@op-engineering/op-sqlite';
import { getDatabase } from './connection';

interface Migration {
  version: number;
  sql: string[];
}

const migrations: Migration[] = [
  {
    version: 1,
    sql: [
      `CREATE TABLE IF NOT EXISTS companies (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        logo_uri TEXT,
        website TEXT,
        industry TEXT,
        size TEXT,
        location TEXT,
        notes TEXT,
        created_at TEXT,
        updated_at TEXT
      );`,
      `CREATE TABLE IF NOT EXISTS contacts (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        position TEXT,
        company_id TEXT REFERENCES companies(id),
        email TEXT,
        phone TEXT,
        linkedin TEXT,
        notes TEXT,
        relationship TEXT,
        created_at TEXT,
        updated_at TEXT
      );`,
      `CREATE TABLE IF NOT EXISTS applications (
        id TEXT PRIMARY KEY,
        company_id TEXT REFERENCES companies(id),
        job_title TEXT NOT NULL,
        job_description TEXT,
        job_url TEXT,
        job_type TEXT,
        employment_type TEXT,
        remote_type TEXT,
        location TEXT,
        salary_min REAL,
        salary_max REAL,
        currency TEXT,
        posting_date TEXT,
        deadline TEXT,
        applied_date TEXT,
        current_status TEXT,
        priority TEXT,
        source TEXT,
        recruiter_id TEXT,
        contact_id TEXT,
        resume_id TEXT,
        cover_letter_id TEXT,
        tags TEXT,
        notes TEXT,
        is_favorite INTEGER DEFAULT 0,
        is_archived INTEGER DEFAULT 0,
        created_at TEXT,
        updated_at TEXT
      );`,
      `CREATE TABLE IF NOT EXISTS statuses (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        color TEXT NOT NULL,
        icon TEXT,
        "order" INTEGER,
        is_custom INTEGER DEFAULT 0,
        is_system INTEGER DEFAULT 0,
        created_at TEXT
      );`,
      `CREATE TABLE IF NOT EXISTS status_history (
        id TEXT PRIMARY KEY,
        application_id TEXT REFERENCES applications(id),
        status_id TEXT,
        status_name TEXT,
        timestamp TEXT,
        notes TEXT
      );`,
      `CREATE TABLE IF NOT EXISTS interviews (
        id TEXT PRIMARY KEY,
        application_id TEXT REFERENCES applications(id),
        type TEXT,
        date TEXT,
        time TEXT,
        duration_minutes INTEGER,
        interviewer TEXT,
        location TEXT,
        meeting_url TEXT,
        phone_number TEXT,
        notes TEXT,
        preparation_notes TEXT,
        outcome TEXT,
        created_at TEXT,
        updated_at TEXT
      );`,
      `CREATE TABLE IF NOT EXISTS tasks (
        id TEXT PRIMARY KEY,
        application_id TEXT REFERENCES applications(id),
        title TEXT NOT NULL,
        description TEXT,
        due_date TEXT,
        priority TEXT,
        is_completed INTEGER DEFAULT 0,
        completed_at TEXT,
        notes TEXT,
        parent_id TEXT,
        is_recurring INTEGER DEFAULT 0,
        recurring_interval TEXT,
        created_at TEXT,
        updated_at TEXT
      );`,
      `CREATE TABLE IF NOT EXISTS notes (
        id TEXT PRIMARY KEY,
        application_id TEXT REFERENCES applications(id),
        content TEXT NOT NULL,
        category TEXT,
        is_important INTEGER DEFAULT 0,
        created_at TEXT,
        updated_at TEXT
      );`,
      `CREATE TABLE IF NOT EXISTS documents (
        id TEXT PRIMARY KEY,
        application_id TEXT REFERENCES applications(id),
        name TEXT NOT NULL,
        type TEXT,
        file_uri TEXT NOT NULL,
        mime_type TEXT,
        file_size INTEGER,
        version TEXT,
        notes TEXT,
        created_at TEXT,
        updated_at TEXT
      );`,
      `CREATE TABLE IF NOT EXISTS offers (
        id TEXT PRIMARY KEY,
        application_id TEXT REFERENCES applications(id),
        base_salary REAL,
        bonus REAL,
        equity TEXT,
        benefits TEXT,
        start_date TEXT,
        expiration_date TEXT,
        status TEXT,
        notes TEXT,
        created_at TEXT,
        updated_at TEXT
      );`,
      `CREATE TABLE IF NOT EXISTS tags (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL UNIQUE,
        color TEXT NOT NULL,
        created_at TEXT
      );`,
      `CREATE TABLE IF NOT EXISTS application_tags (
        application_id TEXT REFERENCES applications(id),
        tag_id TEXT REFERENCES tags(id),
        PRIMARY KEY(application_id, tag_id)
      );`,
      `CREATE TABLE IF NOT EXISTS activities (
        id TEXT PRIMARY KEY,
        application_id TEXT,
        type TEXT,
        title TEXT,
        description TEXT,
        metadata TEXT,
        created_at TEXT
      );`,
      `CREATE TABLE IF NOT EXISTS reminders (
        id TEXT PRIMARY KEY,
        application_id TEXT,
        interview_id TEXT,
        task_id TEXT,
        title TEXT NOT NULL,
        date TEXT,
        time TEXT,
        is_completed INTEGER DEFAULT 0,
        notification_id TEXT,
        created_at TEXT
      );`,
      `CREATE TABLE IF NOT EXISTS goals (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        target INTEGER,
        current INTEGER DEFAULT 0,
        type TEXT,
        period TEXT,
        start_date TEXT,
        end_date TEXT,
        is_archived INTEGER DEFAULT 0,
        created_at TEXT,
        updated_at TEXT
      );`,
      `CREATE TABLE IF NOT EXISTS saved_filters (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        filters TEXT,
        "order" INTEGER,
        created_at TEXT
      );`,
      `CREATE TABLE IF NOT EXISTS settings (
        id TEXT PRIMARY KEY,
        theme TEXT DEFAULT 'system',
        default_status TEXT,
        default_currency TEXT,
        default_source TEXT,
        stale_threshold_days INTEGER DEFAULT 14,
        notification_interviews INTEGER DEFAULT 1,
        notification_follow_ups INTEGER DEFAULT 1,
        notification_tasks INTEGER DEFAULT 1,
        notification_deadlines INTEGER DEFAULT 1,
        biometric_enabled INTEGER DEFAULT 0,
        onboarding_completed INTEGER DEFAULT 0,
        created_at TEXT,
        updated_at TEXT
      );`,
      `CREATE INDEX IF NOT EXISTS idx_applications_current_status ON applications(current_status);`,
      `CREATE INDEX IF NOT EXISTS idx_applications_company_id ON applications(company_id);`,
      `CREATE INDEX IF NOT EXISTS idx_applications_is_favorite ON applications(is_favorite);`,
      `CREATE INDEX IF NOT EXISTS idx_applications_is_archived ON applications(is_archived);`,
      `CREATE INDEX IF NOT EXISTS idx_interviews_application_id ON interviews(application_id);`,
      `CREATE INDEX IF NOT EXISTS idx_interviews_date ON interviews(date);`,
      `CREATE INDEX IF NOT EXISTS idx_tasks_application_id ON tasks(application_id);`,
      `CREATE INDEX IF NOT EXISTS idx_tasks_is_completed ON tasks(is_completed);`,
      `CREATE INDEX IF NOT EXISTS idx_status_history_application_id ON status_history(application_id);`,
      `CREATE INDEX IF NOT EXISTS idx_activities_application_id ON activities(application_id);`,
      `CREATE INDEX IF NOT EXISTS idx_activities_created_at ON activities(created_at);`,
      `CREATE INDEX IF NOT EXISTS idx_contacts_company_id ON contacts(company_id);`,
      `CREATE INDEX IF NOT EXISTS idx_notes_application_id ON notes(application_id);`,
      `CREATE INDEX IF NOT EXISTS idx_documents_application_id ON documents(application_id);`,
    ],
  },
];

export const LATEST_VERSION = migrations.length;

async function getMetaVersion(database: DB): Promise<number> {
  const results = await database.execute(
    'SELECT name FROM sqlite_master WHERE type="table" AND name="_meta";',
  );
  if (results.rows.length === 0) {
    await database.execute(
      'CREATE TABLE IF NOT EXISTS _meta (key TEXT PRIMARY KEY, value TEXT);',
    );
    await database.execute(
      'INSERT INTO _meta (key, value) VALUES (?, ?);',
      ['schema_version', '0'],
    );
    return 0;
  }
  const versionResults = await database.execute(
    'SELECT value FROM _meta WHERE key = ?;',
    ['schema_version'],
  );
  return parseInt(versionResults.rows[0].value, 10);
}

export async function runMigrations(): Promise<DB> {
  const database = await getDatabase();
  try {
    const currentVersion = await getMetaVersion(database);
    for (const migration of migrations) {
      if (migration.version > currentVersion) {
        await database.transaction(async (tx) => {
          for (const sql of migration.sql) {
            await tx.execute(sql);
          }
          await tx.execute(
            'UPDATE _meta SET value = ? WHERE key = ?;',
            [String(migration.version), 'schema_version'],
          );
        });
      }
    }
    return database;
  } catch (error) {
    console.error('Migration failed:', error);
    throw error;
  }
}
