import { getDatabase } from '@database';
import { Document } from '@types';

function mapRowToDocument(row: Record<string, unknown>): Document {
  return {
    id: row.id as string,
    application_id: row.application_id as string | null,
    name: row.name as string,
    type: row.type as Document['type'],
    file_uri: row.file_uri as string,
    mime_type: row.mime_type as string,
    file_size: row.file_size as number,
    version: row.version as string | null,
    notes: row.notes as string,
    created_at: new Date(row.created_at as string),
    updated_at: new Date(row.updated_at as string),
  };
}

export const DocumentRepository = {
  async getAll(): Promise<Document[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM documents ORDER BY created_at DESC',
      );
      const documents: Document[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        documents.push(mapRowToDocument(results.rows[i]));
      }
      return documents;
    } catch (error) {
      if (__DEV__) {
        console.error('DocumentRepository.getAll error:', error);
      }
      throw error;
    }
  },

  async getByApplication(applicationId: string): Promise<Document[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM documents WHERE application_id = ? ORDER BY created_at DESC',
        [applicationId],
      );
      const documents: Document[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        documents.push(mapRowToDocument(results.rows[i]));
      }
      return documents;
    } catch (error) {
      if (__DEV__) {
        console.error('DocumentRepository.getByApplication error:', error);
      }
      throw error;
    }
  },

  async getById(id: string): Promise<Document | null> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM documents WHERE id = ?',
        [id],
      );
      if (results.rows.length === 0) {
        return null;
      }
      return mapRowToDocument(results.rows[0]);
    } catch (error) {
      if (__DEV__) {
        console.error('DocumentRepository.getById error:', error);
      }
      throw error;
    }
  },

  async create(
    doc: Omit<Document, 'id' | 'created_at' | 'updated_at'>,
  ): Promise<Document> {
    const db = await getDatabase();
    try {
      const now = new Date().toISOString();
      const id = crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;

      await db.execute(
        `INSERT INTO documents (id, application_id, name, type, file_uri, mime_type, file_size, version, notes, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          doc.application_id,
          doc.name,
          doc.type,
          doc.file_uri,
          doc.mime_type,
          doc.file_size,
          doc.version,
          doc.notes,
          now,
          now,
        ],
      );

      const created = await this.getById(id);
      if (!created) {
        throw new Error('Failed to retrieve created document');
      }
      return created;
    } catch (error) {
      if (__DEV__) {
        console.error('DocumentRepository.create error:', error);
      }
      throw error;
    }
  },

  async update(id: string, data: Partial<Document>): Promise<Document> {
    const db = await getDatabase();
    try {
      const existing = await this.getById(id);
      if (!existing) {
        throw new Error(`Document ${id} not found`);
      }

      const fieldMap: Record<string, string> = {
        application_id: 'application_id',
        name: 'name',
        type: 'type',
        file_uri: 'file_uri',
        mime_type: 'mime_type',
        file_size: 'file_size',
        version: 'version',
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
        `UPDATE documents SET ${setClauses.join(', ')} WHERE id = ?`,
        params,
      );

      const updated = await this.getById(id);
      if (!updated) {
        throw new Error('Failed to retrieve updated document');
      }
      return updated;
    } catch (error) {
      if (__DEV__) {
        console.error('DocumentRepository.update error:', error);
      }
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    try {
      await db.execute('DELETE FROM documents WHERE id = ?', [id]);
    } catch (error) {
      if (__DEV__) {
        console.error('DocumentRepository.delete error:', error);
      }
      throw error;
    }
  },
};
