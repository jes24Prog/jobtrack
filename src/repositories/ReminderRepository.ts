import { getDatabase } from '@database';
import { Reminder } from '@types';

function mapRowToReminder(row: Record<string, unknown>): Reminder {
  return {
    id: row.id as string,
    application_id: row.application_id as string | null,
    interview_id: row.interview_id as string | null,
    task_id: row.task_id as string | null,
    title: row.title as string,
    date: new Date(row.date as string),
    time: row.time as string | null,
    is_completed: (row.is_completed as number) === 1,
    notification_id: row.notification_id as string | null,
    created_at: new Date(row.created_at as string),
  };
}

export const ReminderRepository = {
  async getAll(): Promise<Reminder[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM reminders ORDER BY date ASC, time ASC',
      );
      const reminders: Reminder[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        reminders.push(mapRowToReminder(results.rows[i]));
      }
      return reminders;
    } catch (error) {
      if (__DEV__) {
        console.error('ReminderRepository.getAll error:', error);
      }
      throw error;
    }
  },

  async getPending(): Promise<Reminder[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM reminders WHERE is_completed = 0 ORDER BY date ASC, time ASC',
      );
      const reminders: Reminder[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        reminders.push(mapRowToReminder(results.rows[i]));
      }
      return reminders;
    } catch (error) {
      if (__DEV__) {
        console.error('ReminderRepository.getPending error:', error);
      }
      throw error;
    }
  },

  async create(
    reminder: Omit<Reminder, 'id' | 'created_at'>,
  ): Promise<Reminder> {
    const db = await getDatabase();
    try {
      const now = new Date().toISOString();
      const id = crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;

      await db.execute(
        `INSERT INTO reminders (id, application_id, interview_id, task_id, title, date, time, is_completed, notification_id, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          reminder.application_id,
          reminder.interview_id,
          reminder.task_id,
          reminder.title,
          new Date(reminder.date).toISOString(),
          reminder.time,
          reminder.is_completed ? 1 : 0,
          reminder.notification_id,
          now,
        ],
      );

      const created: Reminder = {
        id,
        application_id: reminder.application_id,
        interview_id: reminder.interview_id,
        task_id: reminder.task_id,
        title: reminder.title,
        date: new Date(reminder.date),
        time: reminder.time,
        is_completed: reminder.is_completed,
        notification_id: reminder.notification_id,
        created_at: new Date(now),
      };
      return created;
    } catch (error) {
      if (__DEV__) {
        console.error('ReminderRepository.create error:', error);
      }
      throw error;
    }
  },

  async complete(id: string): Promise<Reminder> {
    const db = await getDatabase();
    try {
      const result = await db.execute(
        'UPDATE reminders SET is_completed = 1 WHERE id = ?',
        [id],
      );
      if (result.rowsAffected === 0) {
        throw new Error(`Reminder ${id} not found`);
      }
      const results = await db.execute(
        'SELECT * FROM reminders WHERE id = ?',
        [id],
      );
      if (results.rows.length === 0) {
        throw new Error(`Reminder ${id} not found after update`);
      }
      return mapRowToReminder(results.rows[0]);
    } catch (error) {
      if (__DEV__) {
        console.error('ReminderRepository.complete error:', error);
      }
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    try {
      await db.execute('DELETE FROM reminders WHERE id = ?', [id]);
    } catch (error) {
      if (__DEV__) {
        console.error('ReminderRepository.delete error:', error);
      }
      throw error;
    }
  },
};
