import { getDatabase } from '@database';
import { Contact } from '@types';

function mapRowToContact(row: Record<string, unknown>): Contact {
  return {
    id: row.id as string,
    name: row.name as string,
    position: row.position as string | null,
    company_id: row.company_id as string | null,
    email: row.email as string | null,
    phone: row.phone as string | null,
    linkedin: row.linkedin as string | null,
    notes: row.notes as string,
    relationship: row.relationship as string | null,
    created_at: new Date(row.created_at as string),
    updated_at: new Date(row.updated_at as string),
  };
}

export const ContactRepository = {
  async getAll(): Promise<Contact[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM contacts ORDER BY name ASC',
      );
      const contacts: Contact[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        contacts.push(mapRowToContact(results.rows[i]));
      }
      return contacts;
    } catch (error) {
      if (__DEV__) {
        console.error('ContactRepository.getAll error:', error);
      }
      throw error;
    }
  },

  async getByCompany(companyId: string): Promise<Contact[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM contacts WHERE company_id = ? ORDER BY name ASC',
        [companyId],
      );
      const contacts: Contact[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        contacts.push(mapRowToContact(results.rows[i]));
      }
      return contacts;
    } catch (error) {
      if (__DEV__) {
        console.error('ContactRepository.getByCompany error:', error);
      }
      throw error;
    }
  },

  async getById(id: string): Promise<Contact | null> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM contacts WHERE id = ?',
        [id],
      );
      if (results.rows.length === 0) {
        return null;
      }
      return mapRowToContact(results.rows[0]);
    } catch (error) {
      if (__DEV__) {
        console.error('ContactRepository.getById error:', error);
      }
      throw error;
    }
  },

  async create(
    contact: Omit<Contact, 'id' | 'created_at' | 'updated_at'>,
  ): Promise<Contact> {
    const db = await getDatabase();
    try {
      const now = new Date().toISOString();
      const id = crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;

      await db.execute(
        `INSERT INTO contacts (id, name, position, company_id, email, phone, linkedin, notes, relationship, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          contact.name,
          contact.position,
          contact.company_id,
          contact.email,
          contact.phone,
          contact.linkedin,
          contact.notes,
          contact.relationship,
          now,
          now,
        ],
      );

      const created = await this.getById(id);
      if (!created) {
        throw new Error('Failed to retrieve created contact');
      }
      return created;
    } catch (error) {
      if (__DEV__) {
        console.error('ContactRepository.create error:', error);
      }
      throw error;
    }
  },

  async update(id: string, data: Partial<Contact>): Promise<Contact> {
    const db = await getDatabase();
    try {
      const existing = await this.getById(id);
      if (!existing) {
        throw new Error(`Contact ${id} not found`);
      }

      const fieldMap: Record<string, string> = {
        name: 'name',
        position: 'position',
        company_id: 'company_id',
        email: 'email',
        phone: 'phone',
        linkedin: 'linkedin',
        notes: 'notes',
        relationship: 'relationship',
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
        `UPDATE contacts SET ${setClauses.join(', ')} WHERE id = ?`,
        params,
      );

      const updated = await this.getById(id);
      if (!updated) {
        throw new Error('Failed to retrieve updated contact');
      }
      return updated;
    } catch (error) {
      if (__DEV__) {
        console.error('ContactRepository.update error:', error);
      }
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    try {
      await db.execute('DELETE FROM contacts WHERE id = ?', [id]);
    } catch (error) {
      if (__DEV__) {
        console.error('ContactRepository.delete error:', error);
      }
      throw error;
    }
  },
};
