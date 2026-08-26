import { getDatabase } from '@database';
import { Company } from '@types';

interface CompanyWithStats extends Company {
  application_count: number;
  interview_count: number;
}

function mapRowToCompany(row: Record<string, unknown>): Company {
  return {
    id: row.id as string,
    name: row.name as string,
    logo_uri: row.logo_uri as string | null,
    website: row.website as string | null,
    industry: row.industry as string | null,
    size: row.size as string | null,
    location: row.location as string | null,
    notes: row.notes as string,
    created_at: new Date(row.created_at as string),
    updated_at: new Date(row.updated_at as string),
  };
}

export const CompanyRepository = {
  async getAll(): Promise<Company[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM companies ORDER BY name ASC',
      );
      const companies: Company[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        companies.push(mapRowToCompany(results.rows[i]));
      }
      return companies;
    } catch (error) {
      if (__DEV__) {
        console.error('CompanyRepository.getAll error:', error);
      }
      throw error;
    }
  },

  async getById(id: string): Promise<Company | null> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM companies WHERE id = ?',
        [id],
      );
      if (results.rows.length === 0) {
        return null;
      }
      return mapRowToCompany(results.rows[0]);
    } catch (error) {
      if (__DEV__) {
        console.error('CompanyRepository.getById error:', error);
      }
      throw error;
    }
  },

  async create(
    company: Omit<Company, 'id' | 'created_at' | 'updated_at'>,
  ): Promise<Company> {
    const db = await getDatabase();
    try {
      const now = new Date().toISOString();
      const id = crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;

      await db.execute(
        `INSERT INTO companies (id, name, logo_uri, website, industry, size, location, notes, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          company.name,
          company.logo_uri,
          company.website,
          company.industry,
          company.size,
          company.location,
          company.notes,
          now,
          now,
        ],
      );

      const created = await this.getById(id);
      if (!created) {
        throw new Error('Failed to retrieve created company');
      }
      return created;
    } catch (error) {
      if (__DEV__) {
        console.error('CompanyRepository.create error:', error);
      }
      throw error;
    }
  },

  async update(id: string, data: Partial<Company>): Promise<Company> {
    const db = await getDatabase();
    try {
      const existing = await this.getById(id);
      if (!existing) {
        throw new Error(`Company ${id} not found`);
      }

      const fieldMap: Record<string, string> = {
        name: 'name',
        logo_uri: 'logo_uri',
        website: 'website',
        industry: 'industry',
        size: 'size',
        location: 'location',
        notes: 'notes',
      };

      const setClauses: string[] = [];
      const params: unknown[] = [];

      for (const [key, column] of Object.entries(fieldMap)) {
        if (key in data) {
          setClauses.push(`${column} = ?`);
          params.push((data as Record<string, unknown>)[key]);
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
        `UPDATE companies SET ${setClauses.join(', ')} WHERE id = ?`,
        params,
      );

      const updated = await this.getById(id);
      if (!updated) {
        throw new Error('Failed to retrieve updated company');
      }
      return updated;
    } catch (error) {
      if (__DEV__) {
        console.error('CompanyRepository.update error:', error);
      }
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    try {
      await db.execute('DELETE FROM companies WHERE id = ?', [id]);
    } catch (error) {
      if (__DEV__) {
        console.error('CompanyRepository.delete error:', error);
      }
      throw error;
    }
  },

  async getWithStats(id: string): Promise<CompanyWithStats | null> {
    const db = await getDatabase();
    try {
      const company = await this.getById(id);
      if (!company) {
        return null;
      }

      const appCountResult = await db.execute(
        'SELECT COUNT(*) as count FROM applications WHERE company_id = ?',
        [id],
      );
      const application_count = appCountResult.rows[0].count as number;

      const interviewCountResult = await db.execute(
        `SELECT COUNT(*) as count FROM interviews i
         INNER JOIN applications a ON i.application_id = a.id
         WHERE a.company_id = ?`,
        [id],
      );
      const interview_count = interviewCountResult.rows[0].count as number;

      return {
        ...company,
        application_count,
        interview_count,
      };
    } catch (error) {
      if (__DEV__) {
        console.error('CompanyRepository.getWithStats error:', error);
      }
      throw error;
    }
  },
};
