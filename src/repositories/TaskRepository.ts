import { getDatabase } from '@database';
import { Task } from '@types';

function mapRowToTask(row: Record<string, unknown>): Task {
  return {
    id: row.id as string,
    application_id: row.application_id as string | null,
    title: row.title as string,
    description: row.description as string | null,
    due_date: row.due_date ? new Date(row.due_date as string) : null,
    priority: row.priority as Task['priority'],
    is_completed: (row.is_completed as number) === 1,
    completed_at: row.completed_at ? new Date(row.completed_at as string) : null,
    notes: row.notes as string,
    parent_id: row.parent_id as string | null,
    is_recurring: (row.is_recurring as number) === 1,
    recurring_interval: row.recurring_interval as string | null,
    created_at: new Date(row.created_at as string),
    updated_at: new Date(row.updated_at as string),
  };
}

export const TaskRepository = {
  async getAll(): Promise<Task[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM tasks ORDER BY is_completed ASC, due_date ASC, priority DESC',
      );
      const tasks: Task[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        tasks.push(mapRowToTask(results.rows[i]));
      }
      return tasks;
    } catch (error) {
      if (__DEV__) {
        console.error('TaskRepository.getAll error:', error);
      }
      throw error;
    }
  },

  async getIncomplete(): Promise<Task[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM tasks WHERE is_completed = 0 ORDER BY due_date ASC, priority DESC',
      );
      const tasks: Task[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        tasks.push(mapRowToTask(results.rows[i]));
      }
      return tasks;
    } catch (error) {
      if (__DEV__) {
        console.error('TaskRepository.getIncomplete error:', error);
      }
      throw error;
    }
  },

  async getByApplication(applicationId: string): Promise<Task[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM tasks WHERE application_id = ? ORDER BY is_completed ASC, due_date ASC',
        [applicationId],
      );
      const tasks: Task[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        tasks.push(mapRowToTask(results.rows[i]));
      }
      return tasks;
    } catch (error) {
      if (__DEV__) {
        console.error('TaskRepository.getByApplication error:', error);
      }
      throw error;
    }
  },

  async getById(id: string): Promise<Task | null> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM tasks WHERE id = ?',
        [id],
      );
      if (results.rows.length === 0) {
        return null;
      }
      return mapRowToTask(results.rows[0]);
    } catch (error) {
      if (__DEV__) {
        console.error('TaskRepository.getById error:', error);
      }
      throw error;
    }
  },

  async create(
    task: Omit<Task, 'id' | 'created_at' | 'updated_at'>,
  ): Promise<Task> {
    const db = await getDatabase();
    try {
      const now = new Date().toISOString();
      const id = crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;

      await db.execute(
        `INSERT INTO tasks (
          id, application_id, title, description, due_date, priority,
          is_completed, completed_at, notes, parent_id, is_recurring,
          recurring_interval, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          task.application_id,
          task.title,
          task.description,
          task.due_date ? new Date(task.due_date).toISOString() : null,
          task.priority,
          task.is_completed ? 1 : 0,
          task.completed_at ? new Date(task.completed_at).toISOString() : null,
          task.notes,
          task.parent_id,
          task.is_recurring ? 1 : 0,
          task.recurring_interval,
          now,
          now,
        ],
      );

      const created = await this.getById(id);
      if (!created) {
        throw new Error('Failed to retrieve created task');
      }
      return created;
    } catch (error) {
      if (__DEV__) {
        console.error('TaskRepository.create error:', error);
      }
      throw error;
    }
  },

  async update(id: string, data: Partial<Task>): Promise<Task> {
    const db = await getDatabase();
    try {
      const existing = await this.getById(id);
      if (!existing) {
        throw new Error(`Task ${id} not found`);
      }

      const fieldMap: Record<string, string> = {
        application_id: 'application_id',
        title: 'title',
        description: 'description',
        due_date: 'due_date',
        priority: 'priority',
        is_completed: 'is_completed',
        completed_at: 'completed_at',
        notes: 'notes',
        parent_id: 'parent_id',
        is_recurring: 'is_recurring',
        recurring_interval: 'recurring_interval',
      };

      const setClauses: string[] = [];
      const params: unknown[] = [];

      for (const [key, column] of Object.entries(fieldMap)) {
        if (key in data) {
          const value = (data as Record<string, unknown>)[key];
          if (key === 'is_completed' || key === 'is_recurring') {
            setClauses.push(`${column} = ?`);
            params.push(value ? 1 : 0);
          } else if (key === 'due_date' || key === 'completed_at') {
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
        `UPDATE tasks SET ${setClauses.join(', ')} WHERE id = ?`,
        params,
      );

      const updated = await this.getById(id);
      if (!updated) {
        throw new Error('Failed to retrieve updated task');
      }
      return updated;
    } catch (error) {
      if (__DEV__) {
        console.error('TaskRepository.update error:', error);
      }
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    try {
      await db.execute('DELETE FROM tasks WHERE id = ?', [id]);
    } catch (error) {
      if (__DEV__) {
        console.error('TaskRepository.delete error:', error);
      }
      throw error;
    }
  },

  async complete(id: string): Promise<Task> {
    const db = await getDatabase();
    try {
      const now = new Date().toISOString();
      const result = await db.execute(
        `UPDATE tasks SET is_completed = 1, completed_at = ?, updated_at = ? WHERE id = ?`,
        [now, now, id],
      );
      if (result.rowsAffected === 0) {
        throw new Error(`Task ${id} not found`);
      }
      const task = await this.getById(id);
      if (!task) {
        throw new Error('Failed to retrieve completed task');
      }
      return task;
    } catch (error) {
      if (__DEV__) {
        console.error('TaskRepository.complete error:', error);
      }
      throw error;
    }
  },
};
