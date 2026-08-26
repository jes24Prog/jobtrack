import { getDatabase } from '@database';
import { Offer } from '@types';

function mapRowToOffer(row: Record<string, unknown>): Offer {
  return {
    id: row.id as string,
    application_id: row.application_id as string,
    base_salary: row.base_salary as number | null,
    bonus: row.bonus as number | null,
    equity: row.equity as string | null,
    benefits: row.benefits as string | null,
    start_date: row.start_date ? new Date(row.start_date as string) : null,
    expiration_date: row.expiration_date
      ? new Date(row.expiration_date as string)
      : null,
    status: row.status as Offer['status'],
    notes: row.notes as string,
    created_at: new Date(row.created_at as string),
    updated_at: new Date(row.updated_at as string),
  };
}

export const OfferRepository = {
  async getAll(): Promise<Offer[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM offers ORDER BY created_at DESC',
      );
      const offers: Offer[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        offers.push(mapRowToOffer(results.rows[i]));
      }
      return offers;
    } catch (error) {
      if (__DEV__) {
        console.error('OfferRepository.getAll error:', error);
      }
      throw error;
    }
  },

  async getByApplication(applicationId: string): Promise<Offer[]> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM offers WHERE application_id = ? ORDER BY created_at DESC',
        [applicationId],
      );
      const offers: Offer[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        offers.push(mapRowToOffer(results.rows[i]));
      }
      return offers;
    } catch (error) {
      if (__DEV__) {
        console.error('OfferRepository.getByApplication error:', error);
      }
      throw error;
    }
  },

  async getById(id: string): Promise<Offer | null> {
    const db = await getDatabase();
    try {
      const results = await db.execute(
        'SELECT * FROM offers WHERE id = ?',
        [id],
      );
      if (results.rows.length === 0) {
        return null;
      }
      return mapRowToOffer(results.rows[0]);
    } catch (error) {
      if (__DEV__) {
        console.error('OfferRepository.getById error:', error);
      }
      throw error;
    }
  },

  async create(
    offer: Omit<Offer, 'id' | 'created_at' | 'updated_at'>,
  ): Promise<Offer> {
    const db = await getDatabase();
    try {
      const now = new Date().toISOString();
      const id = crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;

      await db.execute(
        `INSERT INTO offers (id, application_id, base_salary, bonus, equity, benefits, start_date, expiration_date, status, notes, created_at, updated_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          id,
          offer.application_id,
          offer.base_salary,
          offer.bonus,
          offer.equity,
          offer.benefits,
          offer.start_date ? new Date(offer.start_date).toISOString() : null,
          offer.expiration_date
            ? new Date(offer.expiration_date).toISOString()
            : null,
          offer.status,
          offer.notes,
          now,
          now,
        ],
      );

      const created = await this.getById(id);
      if (!created) {
        throw new Error('Failed to retrieve created offer');
      }
      return created;
    } catch (error) {
      if (__DEV__) {
        console.error('OfferRepository.create error:', error);
      }
      throw error;
    }
  },

  async update(id: string, data: Partial<Offer>): Promise<Offer> {
    const db = await getDatabase();
    try {
      const existing = await this.getById(id);
      if (!existing) {
        throw new Error(`Offer ${id} not found`);
      }

      const fieldMap: Record<string, string> = {
        application_id: 'application_id',
        base_salary: 'base_salary',
        bonus: 'bonus',
        equity: 'equity',
        benefits: 'benefits',
        start_date: 'start_date',
        expiration_date: 'expiration_date',
        status: 'status',
        notes: 'notes',
      };

      const setClauses: string[] = [];
      const params: unknown[] = [];

      for (const [key, column] of Object.entries(fieldMap)) {
        if (key in data) {
          const value = (data as Record<string, unknown>)[key];
          if (key === 'start_date' || key === 'expiration_date') {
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
        `UPDATE offers SET ${setClauses.join(', ')} WHERE id = ?`,
        params,
      );

      const updated = await this.getById(id);
      if (!updated) {
        throw new Error('Failed to retrieve updated offer');
      }
      return updated;
    } catch (error) {
      if (__DEV__) {
        console.error('OfferRepository.update error:', error);
      }
      throw error;
    }
  },

  async delete(id: string): Promise<void> {
    const db = await getDatabase();
    try {
      await db.execute('DELETE FROM offers WHERE id = ?', [id]);
    } catch (error) {
      if (__DEV__) {
        console.error('OfferRepository.delete error:', error);
      }
      throw error;
    }
  },
};
