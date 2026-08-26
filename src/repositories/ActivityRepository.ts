import { getDatabase } from '@database';
import { Activity } from '@types';

function mapRowToActivity(row: Record<string, unknown>): Activity {
  return {
    id: row.id as string,
    application_id: row.application_id as string | null,
    type: row.type as Activity['type'],
    title: row.title as string,
    description: row.description as string | null,
    metadata: row.metadata as string | null,
    created_at: new Date(row.created_at as string),
  };
}

export const ActivityRepository = {
  async getAll(limit: number = 50): Promise<Activity[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM activities ORDER BY created_at DESC LIMIT ?',
        [limit],
      );
      const activities: Activity[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        activities.push(mapRowToActivity(results.rows[i]));
      }
      return activities;
    } catch (error) {
      if (__DEV__) {
        console.error('ActivityRepository.getAll error:', error);
      }
      throw error;
    }
  },

  async getByApplication(applicationId: string): Promise<Activity[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM activities WHERE application_id = ? ORDER BY created_at DESC',
        [applicationId],
      );
      const activities: Activity[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        activities.push(mapRowToActivity(results.rows[i]));
      }
      return activities;
    } catch (error) {
      if (__DEV__) {
        console.error('ActivityRepository.getByApplication error:', error);
      }
      throw error;
    }
  },

  async create(
    activity: Omit<Activity, 'id' | 'created_at'>,
  ): Promise<Activity> {
    const db = await getDatabase();
    try {
      const now = new Date().toISOString();
      const id = crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;

      await db.execute(
        `INSERT INTO activities (id, application_id, type, title, description, metadata, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          activity.application_id,
          activity.type,
          activity.title,
          activity.description,
          activity.metadata,
          now,
        ],
      );

      const created: Activity = {
        id,
        application_id: activity.application_id,
        type: activity.type,
        title: activity.title,
        description: activity.description,
        metadata: activity.metadata,
        created_at: new Date(now),
      };
      return created;
    } catch (error) {
      if (__DEV__) {
        console.error('ActivityRepository.create error:', error);
      }
      throw error;
    }
  },

  async getByType(type: Activity['type']): Promise<Activity[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM activities WHERE type = ? ORDER BY created_at DESC',
        [type],
      );
      const activities: Activity[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        activities.push(mapRowToActivity(results.rows[i]));
      }
      return activities;
    } catch (error) {
      if (__DEV__) {
        console.error('ActivityRepository.getByType error:', error);
      }
      throw error;
    }
  },
};
