import { open, type DB } from '@op-engineering/op-sqlite';

const DB_NAME = 'jobtrack.db';

let db: DB | null = null;

export async function getDatabase(): Promise<DB> {
  if (db) {
    return db;
  }
  try {
    db = open({ name: DB_NAME, location: 'default' });
    await db.execute('PRAGMA foreign_keys = ON;');
    return db;
  } catch (error) {
    db = null;
    if (__DEV__) {
      console.error('Failed to open database:', error);
    }
    throw error;
  }
}

export async function closeDatabase(): Promise<void> {
  if (!db) {
    return;
  }
  try {
    await db.closeAsync();
    db = null;
  } catch (error) {
    if (__DEV__) {
      console.error('Failed to close database:', error);
    }
    db = null;
  }
}

export function getDatabaseInstance(): DB | null {
  return db;
}
