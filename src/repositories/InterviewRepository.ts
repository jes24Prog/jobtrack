import { getDatabase } from '@database';
import { Interview } from '@types';

function mapRowToInterview(row: Record<string, unknown>): Interview {
  return {
    id: row.id as string,
    application_id: row.application_id as string,
    type: row.type as Interview['type'],
    date: new Date(row.date as string),
    time: row.time as string,
    duration_minutes: row.duration_minutes as number | null,
    interviewer: row.interviewer as string | null,
    location: row.location as string | null,
    meeting_url: row.meeting_url as string | null,
    phone_number: row.phone_number as string | null,
    notes: row.notes as string,
    preparation_notes: row.preparation_notes as string,
    outcome: row.outcome as string | null,
    created_at: new Date(row.created_at as string),
    updated_at: new Date(row.updated_at as string),
  };
}

export const InterviewRepository = {
  async getAll(): Promise<Interview[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM interviews ORDER BY date DESC, time DESC',
      );
      const interviews: Interview[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        interviews.push(mapRowToInterview(results.rows[i]));
      }
      return interviews;
    } catch (error) {
      if (__DEV__) {
        console.error('InterviewRepository.getAll error:', error);
      }
      throw error;
    }
  },

  async getUpcoming(): Promise<Interview[]> {
    const db = await getDatabase();
    try {
      const now = new Date().toISOString();
      const results = await db.execute(
        `SELECT * FROM interviews
         WHERE date >= date(?) OR (date = date(?) AND time >= time(?))
         ORDER BY date ASC, time ASC`,
        [now, now, now],
      );
      const interviews: Interview[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        interviews.push(mapRowToInterview(results.rows[i]));
      }
      return interviews;
    } catch (error) {
      if (__DEV__) {
        console.error('InterviewRepository.getUpcoming error:', error);
      }
      throw error;
    }
  },

  async getByApplication(applicationId: string): Promise<Interview[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM interviews WHERE application_id = ? ORDER BY date DESC, time DESC',
        [applicationId],
      );
      const interviews: Interview[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        interviews.push(mapRowToInterview(results.rows[i]));
      }
      return interviews;
    } catch (error) {
      if (__DEV__) {
        console.error('InterviewRepository.getByApplication error:', error);
      }
      throw error;
    }
  },

  async getById(id: string): Promise<Interview | null> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM interviews WHERE id = ?',
        [id],
      );
      if (results.rows.length === 0) {
        return null;
      }
      return mapRowToInterview(results.rows[0]);
    } catch (error) {
      if (__DEV__) {
        console.error('InterviewRepository.getById error:', error);
      }
      throw error;
    }
  },

  async create(
    interview: Omit<Interview, 'id' | 'created_at' | 'updated_at'>,
  ): Promise<Interview> {
    const db = await getDatabase();
    try {
      const now = new Date().toISOString();
      const id = crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;

      await db.execute(
        `INSERT INTO interviews (
          id, application_id, type, date, time, duration_minutes,
          interviewer, location, meeting_url, phone_number, notes,
          preparation_notes, outcome, created_at, updated_at
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          interview.application_id,
          interview.type,
          new Date(interview.date).toISOString(),
          interview.time,
          interview.duration_minutes,
          interview.interviewer,
          interview.location,
          interview.meeting_url,
          interview.phone_number,
          interview.notes,
          interview.preparation_notes,
          interview.outcome,
          now,
          now,
        ],
      );

      const created = await this.getById(id);
      if (!created) {
        throw new Error('Failed to retrieve created interview');
      }
      return created;
    } catch (error) {
      if (__DEV__) {
        console.error('InterviewRepository.create error:', error);
      }
      throw error;
    }
  },

  async update(id: string, data: Partial<Interview>): Promise<Interview> {
    const db = await getDatabase();
    try {
      const existing = await this.getById(id);
      if (!existing) {
        throw new Error(`Interview ${id} not found`);
      }

      const fieldMap: Record<string, string> = {
        application_id: 'application_id',
        type: 'type',
        date: 'date',
        time: 'time',
        duration_minutes: 'duration_minutes',
        interviewer: 'interviewer',
        location: 'location',
        meeting_url: 'meeting_url',
        phone_number: 'phone_number',
        notes: 'notes',
        preparation_notes: 'preparation_notes',
        outcome: 'outcome',
      };

      const setClauses: string[] = [];
      const params: unknown[] = [];

      for (const [key, column] of Object.entries(fieldMap)) {
        if (key in data) {
          const value = (data as Record<string, unknown>)[key];
          if (key === 'date') {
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
        `UPDATE interviews SET ${setClauses.join(', ')} WHERE id = ?`,
        params,
      );

      const updated = await this.getById(id);
      if (!updated) {
        throw new Error('Failed to retrieve updated interview');
      }
      return updated;
    } catch (error) {
      if (__DEV__) {
        console.error('InterviewRepository.update error:', error);
      }
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    try {
      await db.execute('DELETE FROM interviews WHERE id = ?', [id]);
    } catch (error) {
      if (__DEV__) {
        console.error('InterviewRepository.delete error:', error);
      }
      throw error;
    }
  },

  async getByDateRange(
    startDate: Date,
    endDate: Date,
  ): Promise<Interview[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        `SELECT * FROM interviews
         WHERE date >= ? AND date <= ?
         ORDER BY date ASC, time ASC`,
        [startDate.toISOString(), endDate.toISOString()],
      );
      const interviews: Interview[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        interviews.push(mapRowToInterview(results.rows[i]));
      }
      return interviews;
    } catch (error) {
      if (__DEV__) {
        console.error('InterviewRepository.getByDateRange error:', error);
      }
      throw error;
    }
  },
};
