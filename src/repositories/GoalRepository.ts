import { getDatabase } from '@database';
import { Goal } from '@types';

function mapRowToGoal(row: Record<string, unknown>): Goal {
  return {
    id: row.id as string,
    title: row.title as string,
    target: row.target as number,
    current: row.current as number,
    type: row.type as Goal['type'],
    period: row.period as Goal['period'],
    start_date: new Date(row.start_date as string),
    end_date: row.end_date ? new Date(row.end_date as string) : null,
    created_at: new Date(row.created_at as string),
    updated_at: new Date(row.updated_at as string),
  };
}

export const GoalRepository = {
  async getAll(): Promise<Goal[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM goals ORDER BY created_at DESC',
      );
      const goals: Goal[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        goals.push(mapRowToGoal(results.rows[i]));
      }
      return goals;
    } catch (error) {
      if (__DEV__) {
        console.error('GoalRepository.getAll error:', error);
      }
      throw error;
    }
  },

  async getById(id: string): Promise<Goal | null> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM goals WHERE id = ?',
        [id],
      );
      if (results.rows.length === 0) {
        return null;
      }
      return mapRowToGoal(results.rows[0]);
    } catch (error) {
      if (__DEV__) {
        console.error('GoalRepository.getById error:', error);
      }
      throw error;
    }
  },

  async create(
    goal: Omit<Goal, 'id' | 'created_at' | 'updated_at'>,
  ): Promise<Goal> {
    const db = await getDatabase();
    try {
      const now = new Date().toISOString();
      const id = crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;

      await db.execute(
        `INSERT INTO goals (id, title, target, current, type, period, start_date, end_date, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          goal.title,
          goal.target,
          goal.current,
          goal.type,
          goal.period,
          new Date(goal.start_date).toISOString(),
          goal.end_date ? new Date(goal.end_date).toISOString() : null,
          now,
          now,
        ],
      );

      const created = await this.getById(id);
      if (!created) {
        throw new Error('Failed to retrieve created goal');
      }
      return created;
    } catch (error) {
      if (__DEV__) {
        console.error('GoalRepository.create error:', error);
      }
      throw error;
    }
  },

  async update(id: string, data: Partial<Goal>): Promise<Goal> {
    const db = await getDatabase();
    try {
      const existing = await this.getById(id);
      if (!existing) {
        throw new Error(`Goal ${id} not found`);
      }

      const fieldMap: Record<string, string> = {
        title: 'title',
        target: 'target',
        current: 'current',
        type: 'type',
        period: 'period',
        start_date: 'start_date',
        end_date: 'end_date',
      };

      const setClauses: string[] = [];
      const params: unknown[] = [];

      for (const [key, column] of Object.entries(fieldMap)) {
        if (key in data) {
          const value = (data as Record<string, unknown>)[key];
          if (key === 'start_date' || key === 'end_date') {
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
        `UPDATE goals SET ${setClauses.join(', ')} WHERE id = ?`,
        params,
      );

      const updated = await this.getById(id);
      if (!updated) {
        throw new Error('Failed to retrieve updated goal');
      }
      return updated;
    } catch (error) {
      if (__DEV__) {
        console.error('GoalRepository.update error:', error);
      }
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    try {
      await db.execute('DELETE FROM goals WHERE id = ?', [id]);
    } catch (error) {
      if (__DEV__) {
        console.error('GoalRepository.delete error:', error);
      }
      throw error;
    }
  },

  async incrementProgress(id: string): Promise<Goal> {
    const db = await getDatabase();
    try {
      const now = new Date().toISOString();
      const result = await db.execute(
        `UPDATE goals SET current = current + 1, updated_at = ? WHERE id = ?`,
        [now, id],
      );
      if (result.rowsAffected === 0) {
        throw new Error(`Goal ${id} not found`);
      }
      const goal = await this.getById(id);
      if (!goal) {
        throw new Error('Failed to retrieve updated goal');
      }
      return goal;
    } catch (error) {
      if (__DEV__) {
        console.error('GoalRepository.incrementProgress error:', error);
      }
      throw error;
    }
  },
};
