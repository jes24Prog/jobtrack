import { getDatabase } from '@database';
import { Note } from '@types';

function mapRowToNote(row: Record<string, unknown>): Note {
  return {
    id: row.id as string,
    application_id: row.application_id as string | null,
    content: row.content as string,
    category: row.category as Note['category'],
    is_important: (row.is_important as number) === 1,
    created_at: new Date(row.created_at as string),
    updated_at: new Date(row.updated_at as string),
  };
}

export const NoteRepository = {
  async getAll(): Promise<Note[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM notes ORDER BY created_at DESC',
      );
      const notes: Note[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        notes.push(mapRowToNote(results.rows[i]));
      }
      return notes;
    } catch (error) {
      if (__DEV__) {
        console.error('NoteRepository.getAll error:', error);
      }
      throw error;
    }
  },

  async getByApplication(applicationId: string): Promise<Note[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM notes WHERE application_id = ? ORDER BY created_at DESC',
        [applicationId],
      );
      const notes: Note[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        notes.push(mapRowToNote(results.rows[i]));
      }
      return notes;
    } catch (error) {
      if (__DEV__) {
        console.error('NoteRepository.getByApplication error:', error);
      }
      throw error;
    }
  },

  async getById(id: string): Promise<Note | null> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM notes WHERE id = ?',
        [id],
      );
      if (results.rows.length === 0) {
        return null;
      }
      return mapRowToNote(results.rows[0]);
    } catch (error) {
      if (__DEV__) {
        console.error('NoteRepository.getById error:', error);
      }
      throw error;
    }
  },

  async create(
    note: Omit<Note, 'id' | 'created_at' | 'updated_at'>,
  ): Promise<Note> {
    const db = await getDatabase();
    try {
      const now = new Date().toISOString();
      const id = crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;

      await db.execute(
        `INSERT INTO notes (id, application_id, content, category, is_important, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          note.application_id,
          note.content,
          note.category,
          note.is_important ? 1 : 0,
          now,
          now,
        ],
      );

      const created = await this.getById(id);
      if (!created) {
        throw new Error('Failed to retrieve created note');
      }
      return created;
    } catch (error) {
      if (__DEV__) {
        console.error('NoteRepository.create error:', error);
      }
      throw error;
    }
  },

  async update(id: string, data: Partial<Note>): Promise<Note> {
    const db = await getDatabase();
    try {
      const existing = await this.getById(id);
      if (!existing) {
        throw new Error(`Note ${id} not found`);
      }

      const fieldMap: Record<string, string> = {
        application_id: 'application_id',
        content: 'content',
        category: 'category',
        is_important: 'is_important',
      };

      const setClauses: string[] = [];
      const params: unknown[] = [];

      for (const [key, column] of Object.entries(fieldMap)) {
        if (key in data) {
          const value = (data as Record<string, unknown>)[key];
          if (key === 'is_important') {
            setClauses.push(`${column} = ?`);
            params.push(value ? 1 : 0);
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
        `UPDATE notes SET ${setClauses.join(', ')} WHERE id = ?`,
        params,
      );

      const updated = await this.getById(id);
      if (!updated) {
        throw new Error('Failed to retrieve updated note');
      }
      return updated;
    } catch (error) {
      if (__DEV__) {
        console.error('NoteRepository.update error:', error);
      }
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    try {
      await db.execute('DELETE FROM notes WHERE id = ?', [id]);
    } catch (error) {
      if (__DEV__) {
        console.error('NoteRepository.delete error:', error);
      }
      throw error;
    }
  },
};
