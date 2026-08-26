import { getDatabase } from '@database';
import { Application } from '@types';

interface ApplicationFilters {
  status?: string;
  company_id?: string;
  priority?: string;
  source?: string;
  is_favorite?: boolean;
  is_archived?: boolean;
  search?: string;
  tags?: string[];
}

interface SortOptions {
  field: string;
  direction: 'asc' | 'desc';
}

function mapRowToApplication(row: Record<string, unknown>): Application {
  return {
    id: row.id as string,
    company_id: row.company_id as string | null,
    job_title: row.job_title as string,
    job_description: row.job_description as string | null,
    job_url: row.job_url as string | null,
    job_type: row.job_type as Application['job_type'],
    employment_type: row.employment_type as Application['employment_type'],
    remote_type: row.remote_type as Application['remote_type'],
    location: row.location as string | null,
    salary_min: row.salary_min as number | null,
    salary_max: row.salary_max as number | null,
    currency: row.currency as string,
    posting_date: row.posting_date ? new Date(row.posting_date as string) : null,
    deadline: row.deadline ? new Date(row.deadline as string) : null,
    applied_date: row.applied_date ? new Date(row.applied_date as string) : null,
    current_status: row.current_status as string,
    priority: row.priority as Application['priority'],
    source: row.source as string,
    recruiter_id: row.recruiter_id as string | null,
    contact_id: row.contact_id as string | null,
    resume_id: row.resume_id as string | null,
    cover_letter_id: row.cover_letter_id as string | null,
    tags: row.tags ? JSON.parse(row.tags as string) : [],
    notes: row.notes as string,
    is_favorite: (row.is_favorite as number) === 1,
    is_archived: (row.is_archived as number) === 1,
    created_at: new Date(row.created_at as string),
    updated_at: new Date(row.updated_at as string),
  };
}

const ALLOWED_SORT_FIELDS: Record<string, string> = {
  created_at: 'created_at',
  updated_at: 'updated_at',
  job_title: 'job_title',
  company_id: 'company_id',
  priority: 'priority',
  current_status: 'current_status',
  applied_date: 'applied_date',
  deadline: 'deadline',
};

export const ApplicationRepository = {
  async getAll(filters?: ApplicationFilters, sort?: SortOptions): Promise<Application[]> {
    const db = await getDatabase();
    try {
      const conditions: string[] = [];
      const params: unknown[] = [];

      if (filters) {
        if (filters.status) {
          conditions.push('a.current_status = ?');
          params.push(filters.status);
        }
        if (filters.company_id) {
          conditions.push('a.company_id = ?');
          params.push(filters.company_id);
        }
        if (filters.priority) {
          conditions.push('a.priority = ?');
          params.push(filters.priority);
        }
        if (filters.source) {
          conditions.push('a.source = ?');
          params.push(filters.source);
        }
        if (filters.is_favorite !== undefined) {
          conditions.push('a.is_favorite = ?');
          params.push(filters.is_favorite ? 1 : 0);
        }
        if (filters.is_archived !== undefined) {
          conditions.push('a.is_archived = ?');
          params.push(filters.is_archived ? 1 : 0);
        }
        if (filters.search) {
          conditions.push(
            '(a.job_title LIKE ? OR a.location LIKE ? OR a.notes LIKE ? OR c.name LIKE ?)',
          );
          const searchTerm = `%${filters.search}%`;
          params.push(searchTerm, searchTerm, searchTerm, searchTerm);
        }
        if (filters.tags && filters.tags.length > 0) {
          for (const tag of filters.tags) {
            conditions.push('a.tags LIKE ?');
            params.push(`%"${tag}"%`);
          }
        }
      }

      const whereClause =
        conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';

      let orderBy = 'a.created_at DESC';
      if (sort && ALLOWED_SORT_FIELDS[sort.field]) {
        orderBy = `a.${ALLOWED_SORT_FIELDS[sort.field]} ${sort.direction === 'asc' ? 'ASC' : 'DESC'}`;
      }

      const sql = `
        SELECT a.*, c.name as company_name
        FROM applications a
        LEFT JOIN companies c ON a.company_id = c.id
        ${whereClause}
        ORDER BY ${orderBy}
      `;

      const results = await db.execute(sql, params);
      const applications: Application[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        applications.push(mapRowToApplication(results.rows[i]));
      }
      return applications;
    } catch (error) {
      if (__DEV__) {
        console.error('ApplicationRepository.getAll error:', error);
      }
      throw error;
    }
  },

  async getById(id: string): Promise<Application | null> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM applications WHERE id = ?',
        [id],
      );
      if (results.rows.length === 0) {
        return null;
      }
      return mapRowToApplication(results.rows[0]);
    } catch (error) {
      if (__DEV__) {
        console.error('ApplicationRepository.getById error:', error);
      }
      throw error;
    }
  },

  async create(
    app: Omit<Application, 'id' | 'created_at' | 'updated_at'>,
  ): Promise<Application> {
    const db = await getDatabase();
    try {
      const now = new Date().toISOString();
      const id = crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;

      const tagsJson = JSON.stringify(app.tags ?? []);

      await db.execute(
        `INSERT INTO applications (
          id, company_id, job_title, job_description, job_url, job_type,
          employment_type, remote_type, location, salary_min, salary_max,
          currency, posting_date, deadline, applied_date, current_status,
          priority, source, recruiter_id, contact_id, resume_id,
          cover_letter_id, tags, notes, is_favorite, is_archived,
          created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          app.company_id,
          app.job_title,
          app.job_description,
          app.job_url,
          app.job_type,
          app.employment_type,
          app.remote_type,
          app.location,
          app.salary_min,
          app.salary_max,
          app.currency,
          app.posting_date ? new Date(app.posting_date).toISOString() : null,
          app.deadline ? new Date(app.deadline).toISOString() : null,
          app.applied_date ? new Date(app.applied_date).toISOString() : null,
          app.current_status,
          app.priority,
          app.source,
          app.recruiter_id,
          app.contact_id,
          app.resume_id,
          app.cover_letter_id,
          tagsJson,
          app.notes,
          app.is_favorite ? 1 : 0,
          app.is_archived ? 1 : 0,
          now,
          now,
        ],
      );

      const created = await this.getById(id);
      if (!created) {
        throw new Error('Failed to retrieve created application');
      }
      return created;
    } catch (error) {
      if (__DEV__) {
        console.error('ApplicationRepository.create error:', error);
      }
      throw error;
    }
  },

  async update(id: string, updates: Partial<Application>): Promise<Application> {
    const db = await getDatabase();
    try {
      const existing = await this.getById(id);
      if (!existing) {
        throw new Error(`Application ${id} not found`);
      }

      const fieldMap: Record<string, string> = {
        company_id: 'company_id',
        job_title: 'job_title',
        job_description: 'job_description',
        job_url: 'job_url',
        job_type: 'job_type',
        employment_type: 'employment_type',
        remote_type: 'remote_type',
        location: 'location',
        salary_min: 'salary_min',
        salary_max: 'salary_max',
        currency: 'currency',
        posting_date: 'posting_date',
        deadline: 'deadline',
        applied_date: 'applied_date',
        current_status: 'current_status',
        priority: 'priority',
        source: 'source',
        recruiter_id: 'recruiter_id',
        contact_id: 'contact_id',
        resume_id: 'resume_id',
        cover_letter_id: 'cover_letter_id',
        tags: 'tags',
        notes: 'notes',
        is_favorite: 'is_favorite',
        is_archived: 'is_archived',
      };

      const setClauses: string[] = [];
      const params: unknown[] = [];

      for (const [key, column] of Object.entries(fieldMap)) {
        if (key in updates) {
          const value = (updates as Record<string, unknown>)[key];
          if (key === 'tags') {
            setClauses.push(`${column} = ?`);
            params.push(JSON.stringify(value));
          } else if (key === 'is_favorite' || key === 'is_archived') {
            setClauses.push(`${column} = ?`);
            params.push(value ? 1 : 0);
          } else if (
            key === 'posting_date' ||
            key === 'deadline' ||
            key === 'applied_date'
          ) {
            setClauses.push(`${column} = ?`);
            params.push(value ? new Date(value as string).toISOString() : null);
          } else {
            setClauses.push(`${column} = ?`);
            params.push(value);
          }
        }
      }

      if (setClauses.length === 0) {
        return existing;
      }

      const now = new Date().toISOString();
      setClauses.push('updated_at = ?');
      params.push(now);
      params.push(id);

      await db.execute(
        `UPDATE applications SET ${setClauses.join(', ')} WHERE id = ?`,
        params,
      );

      const updated = await this.getById(id);
      if (!updated) {
        throw new Error('Failed to retrieve updated application');
      }
      return updated;
    } catch (error) {
      if (__DEV__) {
        console.error('ApplicationRepository.update error:', error);
      }
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    try {
      await db.execute('DELETE FROM application_tags WHERE application_id = ?', [id]);
      await db.execute('DELETE FROM applications WHERE id = ?', [id]);
    } catch (error) {
      if (__DEV__) {
        console.error('ApplicationRepository.delete error:', error);
      }
      throw error;
    }
  },

  async getStats(): Promise<{
    total: number;
    active: number;
    interviews: number;
    offers: number;
    rejections: number;
    withdrawn: number;
    this_month: number;
  }> {
    const db = await getDatabase();
    try {
      const totalResult = await db.execute(
        'SELECT COUNT(*) as count FROM applications WHERE is_archived = 0',
      );
      const total = totalResult.rows[0].count as number;

      const activeResult = await db.execute(
        `SELECT COUNT(*) as count FROM applications
         WHERE is_archived = 0 AND current_status NOT IN ('rejected', 'withdrawn', 'offer_accepted', 'offer_declined')`,
      );
      const active = activeResult.rows[0].count as number;

      const interviewsResult = await db.execute(
        `SELECT COUNT(*) as count FROM applications
         WHERE is_archived = 0 AND current_status = 'interview'`,
      );
      const interviews = interviewsResult.rows[0].count as number;

      const offersResult = await db.execute(
        `SELECT COUNT(*) as count FROM applications
         WHERE is_archived = 0 AND current_status = 'offer'`,
      );
      const offers = offersResult.rows[0].count as number;

      const rejectionsResult = await db.execute(
        `SELECT COUNT(*) as count FROM applications
         WHERE is_archived = 0 AND current_status = 'rejected'`,
      );
      const rejections = rejectionsResult.rows[0].count as number;

      const withdrawnResult = await db.execute(
        `SELECT COUNT(*) as count FROM applications
         WHERE is_archived = 0 AND current_status = 'withdrawn'`,
      );
      const withdrawn = withdrawnResult.rows[0].count as number;

      const now = new Date();
      const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();
      const thisMonthResult = await db.execute(
        'SELECT COUNT(*) as count FROM applications WHERE created_at >= ?',
        [startOfMonth],
      );
      const this_month = thisMonthResult.rows[0].count as number;

      return { total, active, interviews, offers, rejections, withdrawn, this_month };
    } catch (error) {
      if (__DEV__) {
        console.error('ApplicationRepository.getStats error:', error);
      }
      throw error;
    }
  },

  async getFunnel(): Promise<{ status: string; count: number }[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        `SELECT current_status as status, COUNT(*) as count
         FROM applications
         WHERE is_archived = 0
         GROUP BY current_status
         ORDER BY count DESC`,
      );
      const funnel: { status: string; count: number }[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        const row = results.rows[i];
        funnel.push({ status: row.status as string, count: row.count as number });
      }
      return funnel;
    } catch (error) {
      if (__DEV__) {
        console.error('ApplicationRepository.getFunnel error:', error);
      }
      throw error;
    }
  },

  async getRecent(limit: number = 10): Promise<Application[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM applications ORDER BY updated_at DESC LIMIT ?',
        [limit],
      );
      const applications: Application[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        applications.push(mapRowToApplication(results.rows[i]));
      }
      return applications;
    } catch (error) {
      if (__DEV__) {
        console.error('ApplicationRepository.getRecent error:', error);
      }
      throw error;
    }
  },

  async getHealth(): Promise<
    { id: string; health: 'healthy' | 'needs_attention' | 'stale' }[]
  > {
    const db = await getDatabase();
    try {
      const now = new Date();
      const staleThreshold = 14;
      const attentionThreshold = 7;

      const results = await db.execute(
        `SELECT id, updated_at, current_status, is_archived FROM applications WHERE is_archived = 0`,
      );

      const healthResults: {
        id: string;
        health: 'healthy' | 'needs_attention' | 'stale';
      }[] = [];

      for (let i = 0; i < results.rows.length; i++) {
        const row = results.rows[i];
        const updatedAt = new Date(row.updated_at as string);
        const daysSinceUpdate =
          (now.getTime() - updatedAt.getTime()) / (1000 * 60 * 60 * 24);

        let health: 'healthy' | 'needs_attention' | 'stale';
        if (daysSinceUpdate >= staleThreshold) {
          health = 'stale';
        } else if (daysSinceUpdate >= attentionThreshold) {
          health = 'needs_attention';
        } else {
          health = 'healthy';
        }

        healthResults.push({
          id: row.id as string,
          health,
        });
      }

      return healthResults;
    } catch (error) {
      if (__DEV__) {
        console.error('ApplicationRepository.getHealth error:', error);
      }
      throw error;
    }
  },

  async search(query: string): Promise<Application[]> {
    const db = await getDatabase();
    try {
      const searchTerm = `%${query}%`;
      const results = await db.execute(
        `SELECT a.* FROM applications a
         LEFT JOIN companies c ON a.company_id = c.id
         WHERE a.job_title LIKE ?
            OR a.location LIKE ?
            OR a.notes LIKE ?
            OR a.job_description LIKE ?
            OR c.name LIKE ?
         ORDER BY a.updated_at DESC`,
        [searchTerm, searchTerm, searchTerm, searchTerm, searchTerm],
      );
      const applications: Application[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        applications.push(mapRowToApplication(results.rows[i]));
      }
      return applications;
    } catch (error) {
      if (__DEV__) {
        console.error('ApplicationRepository.search error:', error);
      }
      throw error;
    }
  },

  async getDuplicates(
    companyId: string,
    jobTitle: string,
    jobUrl?: string,
  ): Promise<Application[]> {
    const db = await getDatabase();
    try {
      let sql = `SELECT * FROM applications WHERE company_id = ? AND job_title = ?`;
      const params: unknown[] = [companyId, jobTitle];

      if (jobUrl) {
        sql += ' OR (company_id = ? AND job_url = ?)';
        params.push(companyId, jobUrl);
      }

      const results = await db.execute(sql, params);
      const applications: Application[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        applications.push(mapRowToApplication(results.rows[i]));
      }
      return applications;
    } catch (error) {
      if (__DEV__) {
        console.error('ApplicationRepository.getDuplicates error:', error);
      }
      throw error;
    }
  },
};
