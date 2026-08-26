import { getDatabase } from '@database';
import { Settings } from '@types';

function mapRowToSettings(row: Record<string, unknown>): Settings {
  return {
    theme: row.theme as Settings['theme'],
    default_status: row.default_status as string,
    default_currency: row.default_currency as string,
    default_source: row.default_source as string,
    stale_threshold_days: row.stale_threshold_days as number,
    notification_interviews: (row.notification_interviews as number) === 1,
    notification_follow_ups: (row.notification_follow_ups as number) === 1,
    notification_tasks: (row.notification_tasks as number) === 1,
    notification_deadlines: (row.notification_deadlines as number) === 1,
    biometric_enabled: (row.biometric_enabled as number) === 1,
    onboarding_completed: (row.onboarding_completed as number) === 1,
    created_at: new Date(row.created_at as string),
    updated_at: new Date(row.updated_at as string),
  };
}

const SETTINGS_ID = 'default';

export const SettingsRepository = {
  async get(): Promise<Settings | null> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM settings WHERE id = ?',
        [SETTINGS_ID],
      );
      if (results.rows.length === 0) {
        return null;
      }
      return mapRowToSettings(results.rows[0]);
    } catch (error) {
      if (__DEV__) {
        console.error('SettingsRepository.get error:', error);
      }
      throw error;
    }
  },

  async update(settings: Partial<Settings>): Promise<Settings> {
    const db = await getDatabase();
    try {
      const existing = await this.get();
      if (!existing) {
        return this.createDefault();
      }

      const fieldMap: Record<string, string> = {
        theme: 'theme',
        default_status: 'default_status',
        default_currency: 'default_currency',
        default_source: 'default_source',
        stale_threshold_days: 'stale_threshold_days',
        notification_interviews: 'notification_interviews',
        notification_follow_ups: 'notification_follow_ups',
        notification_tasks: 'notification_tasks',
        notification_deadlines: 'notification_deadlines',
        biometric_enabled: 'biometric_enabled',
        onboarding_completed: 'onboarding_completed',
      };

      const setClauses: string[] = [];
      const params: unknown[] = [];

      for (const [key, column] of Object.entries(fieldMap)) {
        if (key in settings) {
          const value = (settings as Record<string, unknown>)[key];
          if (
            key === 'notification_interviews' ||
            key === 'notification_follow_ups' ||
            key === 'notification_tasks' ||
            key === 'notification_deadlines' ||
            key === 'biometric_enabled' ||
            key === 'onboarding_completed'
          ) {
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
      params.push(SETTINGS_ID);

      await db.execute(
        `UPDATE settings SET ${setClauses.join(', ')} WHERE id = ?`,
        params,
      );

      const updated = await this.get();
      if (!updated) {
        throw new Error('Failed to retrieve updated settings');
      }
      return updated;
    } catch (error) {
      if (__DEV__) {
        console.error('SettingsRepository.update error:', error);
      }
      throw error;
    }
  },

  async createDefault(): Promise<Settings> {
    const db = await getDatabase();
    try {
      const now = new Date().toISOString();
      const defaults: Settings = {
        theme: 'system',
        default_status: 'applied',
        default_currency: 'USD',
        default_source: 'linkedin',
        stale_threshold_days: 14,
        notification_interviews: true,
        notification_follow_ups: true,
        notification_tasks: true,
        notification_deadlines: true,
        biometric_enabled: false,
        onboarding_completed: false,
        created_at: new Date(now),
        updated_at: new Date(now),
      };

      await db.execute(
        `INSERT OR REPLACE INTO settings (
          id, theme, default_status, default_currency, default_source,
          stale_threshold_days, notification_interviews, notification_follow_ups,
          notification_tasks, notification_deadlines, biometric_enabled,
          onboarding_completed, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          SETTINGS_ID,
          defaults.theme,
          defaults.default_status,
          defaults.default_currency,
          defaults.default_source,
          defaults.stale_threshold_days,
          defaults.notification_interviews ? 1 : 0,
          defaults.notification_follow_ups ? 1 : 0,
          defaults.notification_tasks ? 1 : 0,
          defaults.notification_deadlines ? 1 : 0,
          defaults.biometric_enabled ? 1 : 0,
          defaults.onboarding_completed ? 1 : 0,
          now,
          now,
        ],
      );

      const created = await this.get();
      if (!created) {
        throw new Error('Failed to retrieve default settings');
      }
      return created;
    } catch (error) {
      if (__DEV__) {
        console.error('SettingsRepository.createDefault error:', error);
      }
      throw error;
    }
  },
};
