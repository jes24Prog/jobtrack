import { getDatabase } from '@database';
import { SavedFilter } from '@types';

function mapRowToSavedFilter(row: Record<string, unknown>): SavedFilter {
  return {
    id: row.id as string,
    name: row.name as string,
    filters: row.filters as string,
    order: row.order as number,
    created_at: new Date(row.created_at as string),
  };
}

export const SavedFilterRepository = {
  async getAll(): Promise<SavedFilter[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM saved_filters ORDER BY "order" ASC',
      );
      const filters: SavedFilter[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        filters.push(mapRowToSavedFilter(results.rows[i]));
      }
      return filters;
    } catch (error) {
      if (__DEV__) {
        console.error('SavedFilterRepository.getAll error:', error);
      }
      throw error;
    }
  },

  async create(
    filter: Omit<SavedFilter, 'id' | 'created_at'>,
  ): Promise<SavedFilter> {
    const db = await getDatabase();
    try {
      const now = new Date().toISOString();
      const id = crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;

      await db.execute(
        `INSERT INTO saved_filters (id, name, filters, "order", created_at)
         VALUES (?, ?, ?, ?, ?)`,
        [id, filter.name, filter.filters, filter.order, now],
      );

      const created: SavedFilter = {
        id,
        name: filter.name,
        filters: filter.filters,
        order: filter.order,
        created_at: new Date(now),
      };
      return created;
    } catch (error) {
      if (__DEV__) {
        console.error('SavedFilterRepository.create error:', error);
      }
      throw error;
    }
  },

  async update(id: string, data: Partial<SavedFilter>): Promise<SavedFilter> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM saved_filters WHERE id = ?',
        [id],
      );
      if (results.rows.length === 0) {
        throw new Error(`SavedFilter ${id} not found`);
      }

      const setClauses: string[] = [];
      const params: unknown[] = [];

      if (data.name !== undefined) {
        setClauses.push('name = ?');
        params.push(data.name);
      }
      if (data.filters !== undefined) {
        setClauses.push('filters = ?');
        params.push(data.filters);
      }
      if (data.order !== undefined) {
        setClauses.push('"order" = ?');
        params.push(data.order);
      }

      if (setClauses.length === 0) {
        return mapRowToSavedFilter(results.rows[0]);
      }

      params.push(id);

      await db.execute(
        `UPDATE saved_filters SET ${setClauses.join(', ')} WHERE id = ?`,
        params,
      );

      const updated = await db.execute(
        'SELECT * FROM saved_filters WHERE id = ?',
        [id],
      );
      if (updated.rows.length === 0) {
        throw new Error('Failed to retrieve updated saved filter');
      }
      return mapRowToSavedFilter(updated.rows[0]);
    } catch (error) {
      if (__DEV__) {
        console.error('SavedFilterRepository.update error:', error);
      }
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    try {
      await db.execute('DELETE FROM saved_filters WHERE id = ?', [id]);
    } catch (error) {
      if (__DEV__) {
        console.error('SavedFilterRepository.delete error:', error);
      }
      throw error;
    }
  },
};
