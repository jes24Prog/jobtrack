import { getDatabase } from '@database';
import { Tag } from '@types';

function mapRowToTag(row: Record<string, unknown>): Tag {
  return {
    id: row.id as string,
    name: row.name as string,
    color: row.color as string,
    created_at: new Date(row.created_at as string),
  };
}

export const TagRepository = {
  async getAll(): Promise<Tag[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM tags ORDER BY name ASC',
      );
      const tags: Tag[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        tags.push(mapRowToTag(results.rows[i]));
      }
      return tags;
    } catch (error) {
      if (__DEV__) {
        console.error('TagRepository.getAll error:', error);
      }
      throw error;
    }
  },

  async getById(id: string): Promise<Tag | null> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM tags WHERE id = ?',
        [id],
      );
      if (results.rows.length === 0) {
        return null;
      }
      return mapRowToTag(results.rows[0]);
    } catch (error) {
      if (__DEV__) {
        console.error('TagRepository.getById error:', error);
      }
      throw error;
    }
  },

  async create(tag: Omit<Tag, 'id' | 'created_at'>): Promise<Tag> {
    const db = await getDatabase();
    try {
      const now = new Date().toISOString();
      const id = crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;

      await db.execute(
        `INSERT INTO tags (id, name, color, created_at) VALUES (?, ?, ?, ?)`,
        [id, tag.name, tag.color, now],
      );

      const created = await this.getById(id);
      if (!created) {
        throw new Error('Failed to retrieve created tag');
      }
      return created;
    } catch (error) {
      if (__DEV__) {
        console.error('TagRepository.create error:', error);
      }
      throw error;
    }
  },

  async update(id: string, data: Partial<Tag>): Promise<Tag> {
    const db = await getDatabase();
    try {
      const existing = await this.getById(id);
      if (!existing) {
        throw new Error(`Tag ${id} not found`);
      }

      const setClauses: string[] = [];
      const params: unknown[] = [];

      if (data.name !== undefined) {
        setClauses.push('name = ?');
        params.push(data.name);
      }
      if (data.color !== undefined) {
        setClauses.push('color = ?');
        params.push(data.color);
      }

      if (setClauses.length === 0) {
        return existing;
      }

      params.push(id);

      await db.execute(
        `UPDATE tags SET ${setClauses.join(', ')} WHERE id = ?`,
        params,
      );

      const updated = await this.getById(id);
      if (!updated) {
        throw new Error('Failed to retrieve updated tag');
      }
      return updated;
    } catch (error) {
      if (__DEV__) {
        console.error('TagRepository.update error:', error);
      }
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    try {
      await db.execute('DELETE FROM application_tags WHERE tag_id = ?', [id]);
      await db.execute('DELETE FROM tags WHERE id = ?', [id]);
    } catch (error) {
      if (__DEV__) {
        console.error('TagRepository.delete error:', error);
      }
      throw error;
    }
  },

  async getForApplication(applicationId: string): Promise<Tag[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        `SELECT t.* FROM tags t
         INNER JOIN application_tags at ON t.id = at.tag_id
         WHERE at.application_id = ?
         ORDER BY t.name ASC`,
        [applicationId],
      );
      const tags: Tag[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        tags.push(mapRowToTag(results.rows[i]));
      }
      return tags;
    } catch (error) {
      if (__DEV__) {
        console.error('TagRepository.getForApplication error:', error);
      }
      throw error;
    }
  },

  async addToApplication(applicationId: string, tagId: string): Promise<void> {
    const db = await getDatabase();
    try {
      await db.execute(
        `INSERT OR IGNORE INTO application_tags (application_id, tag_id) VALUES (?, ?)`,
        [applicationId, tagId],
      );
    } catch (error) {
      if (__DEV__) {
        console.error('TagRepository.addToApplication error:', error);
      }
      throw error;
    }
  },

  async removeFromApplication(
    applicationId: string,
    tagId: string,
  ): Promise<void> {
    const db = await getDatabase();
    try {
      await db.execute(
        'DELETE FROM application_tags WHERE application_id = ? AND tag_id = ?',
        [applicationId, tagId],
      );
    } catch (error) {
      if (__DEV__) {
        console.error('TagRepository.removeFromApplication error:', error);
      }
      throw error;
    }
  },
};
