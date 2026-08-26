import { getDatabase } from '@database';
import { Status, StatusHistory } from '@types';

function mapRowToStatus(row: Record<string, unknown>): Status {
  return {
    id: row.id as string,
    name: row.name as string,
    color: row.color as string,
    icon: row.icon as string | null,
    order: row.order as number,
    is_custom: (row.is_custom as number) === 1,
    is_system: (row.is_system as number) === 1,
    created_at: new Date(row.created_at as string),
  };
}

function mapRowToStatusHistory(row: Record<string, unknown>): StatusHistory {
  return {
    id: row.id as string,
    application_id: row.application_id as string,
    status_id: row.status_id as string,
    status_name: row.status_name as string,
    timestamp: new Date(row.timestamp as string),
    notes: row.notes as string | null,
  };
}

export const StatusRepository = {
  async getAll(): Promise<Status[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM statuses ORDER BY "order" ASC',
      );
      const statuses: Status[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        statuses.push(mapRowToStatus(results.rows[i]));
      }
      return statuses;
    } catch (error) {
      if (__DEV__) {
        console.error('StatusRepository.getAll error:', error);
      }
      throw error;
    }
  },

  async getById(id: string): Promise<Status | null> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM statuses WHERE id = ?',
        [id],
      );
      if (results.rows.length === 0) {
        return null;
      }
      return mapRowToStatus(results.rows[0]);
    } catch (error) {
      if (__DEV__) {
        console.error('StatusRepository.getById error:', error);
      }
      throw error;
    }
  },

  async create(
    status: Omit<Status, 'id' | 'created_at'>,
  ): Promise<Status> {
    const db = await getDatabase();
    try {
      const now = new Date().toISOString();
      const id = crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;

      await db.execute(
        `INSERT INTO statuses (id, name, color, icon, "order", is_custom, is_system, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          status.name,
          status.color,
          status.icon,
          status.order,
          status.is_custom ? 1 : 0,
          status.is_system ? 1 : 0,
          now,
        ],
      );

      const created = await this.getById(id);
      if (!created) {
        throw new Error('Failed to retrieve created status');
      }
      return created;
    } catch (error) {
      if (__DEV__) {
        console.error('StatusRepository.create error:', error);
      }
      throw error;
    }
  },

  async update(id: string, data: Partial<Status>): Promise<Status> {
    const db = await getDatabase();
    try {
      const existing = await this.getById(id);
      if (!existing) {
        throw new Error(`Status ${id} not found`);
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
      if (data.icon !== undefined) {
        setClauses.push('icon = ?');
        params.push(data.icon);
      }
      if (data.order !== undefined) {
        setClauses.push('"order" = ?');
        params.push(data.order);
      }
      if (data.is_custom !== undefined) {
        setClauses.push('is_custom = ?');
        params.push(data.is_custom ? 1 : 0);
      }
      if (data.is_system !== undefined) {
        setClauses.push('is_system = ?');
        params.push(data.is_system ? 1 : 0);
      }

      if (setClauses.length === 0) {
        return existing;
      }

      params.push(id);

      await db.execute(
        `UPDATE statuses SET ${setClauses.join(', ')} WHERE id = ?`,
        params,
      );

      const updated = await this.getById(id);
      if (!updated) {
        throw new Error('Failed to retrieve updated status');
      }
      return updated;
    } catch (error) {
      if (__DEV__) {
        console.error('StatusRepository.update error:', error);
      }
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    try {
      await db.execute('DELETE FROM statuses WHERE id = ?', [id]);
    } catch (error) {
      if (__DEV__) {
        console.error('StatusRepository.delete error:', error);
      }
      throw error;
    }
  },

  async reorder(orderedIds: string[]): Promise<void> {
    const db = await getDatabase();
    try {
      await db.transaction(async (tx) => {
        for (let i = 0; i < orderedIds.length; i++) {
          await tx.execute(
            'UPDATE statuses SET "order" = ? WHERE id = ?',
            [i, orderedIds[i]],
          );
        }
      });
    } catch (error) {
      if (__DEV__) {
        console.error('StatusRepository.reorder error:', error);
      }
      throw error;
    }
  },

  async getHistory(applicationId: string): Promise<StatusHistory[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM status_history WHERE application_id = ? ORDER BY timestamp DESC',
        [applicationId],
      );
      const history: StatusHistory[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        history.push(mapRowToStatusHistory(results.rows[i]));
      }
      return history;
    } catch (error) {
      if (__DEV__) {
        console.error('StatusRepository.getHistory error:', error);
      }
      throw error;
    }
  },
};
