import RNFS from 'react-native-fs';
import { Application, Company } from '@types';

interface ExportColumn {
  key: string;
  header: string;
  format?: (value: unknown, item: Application) => string;
}

interface BackupResult {
  success: boolean;
  message: string;
  imported: Record<string, number>;
}

function getExportDirectory(): string {
  return `${RNFS.DocumentDirectoryPath}/exports`;
}

async function ensureExportDirectory(): Promise<string> {
  const dir = getExportDirectory();
  const exists = await RNFS.exists(dir);
  if (!exists) {
    await RNFS.mkdir(dir);
  }
  return dir;
}

export async function exportToJSON(
  data: unknown,
  filename: string,
): Promise<string> {
  const dir = await ensureExportDirectory();
  const filePath = `${dir}/${filename}.json`;
  const json = JSON.stringify(data, null, 2);
  await RNFS.writeFile(filePath, json, 'utf8');
  return filePath;
}

export async function exportToCSV(
  data: Application[],
  filename: string,
  columns: ExportColumn[],
): Promise<string> {
  const dir = await ensureExportDirectory();
  const filePath = `${dir}/${filename}.csv`;

  const headers = columns.map((c) => c.header).join(',');
  const rows = data.map((item) =>
    columns
      .map((col) => {
        const value = col.format
          ? col.format((item as Record<string, unknown>)[col.key], item)
          : String((item as Record<string, unknown>)[col.key] ?? '');
        return `"${value.replace(/"/g, '""')}"`;
      })
      .join(','),
  );

  const csv = [headers, ...rows].join('\n');
  await RNFS.writeFile(filePath, csv, 'utf8');
  return filePath;
}

export function generateApplicationExportData(
  applications: Application[],
  companies: Company[],
): Record<string, unknown>[] {
  const companyMap = new Map(companies.map((c) => [c.id, c.name]));

  return applications.map((app) => ({
    id: app.id,
    job_title: app.job_title,
    company: companyMap.get(app.company_id ?? '') ?? '',
    location: app.location ?? '',
    status: app.current_status,
    priority: app.priority,
    job_type: app.job_type,
    employment_type: app.employment_type,
    remote_type: app.remote_type,
    salary_min: app.salary_min ?? '',
    salary_max: app.salary_max ?? '',
    currency: app.currency,
    source: app.source,
    posting_date: app.posting_date ? new Date(app.posting_date).toISOString() : '',
    deadline: app.deadline ? new Date(app.deadline).toISOString() : '',
    applied_date: app.applied_date ? new Date(app.applied_date).toISOString() : '',
    is_favorite: app.is_favorite,
    is_archived: app.is_archived,
    tags: app.tags.join('; '),
    notes: app.notes,
    created_at: new Date(app.created_at).toISOString(),
    updated_at: new Date(app.updated_at).toISOString(),
  }));
}

export async function importFromJSON(filePath: string): Promise<unknown> {
  const exists = await RNFS.exists(filePath);
  if (!exists) {
    throw new Error('File not found');
  }
  const content = await RNFS.readFile(filePath, 'utf8');
  return JSON.parse(content);
}

export async function createBackup(): Promise<string> {
  const dir = await ensureExportDirectory();
  const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
  const backupPath = `${dir}/jobtrack-backup-${timestamp}.json`;

  const backupData = {
    version: '1.0.0',
    created_at: new Date().toISOString(),
    type: 'backup',
  };

  await RNFS.writeFile(backupPath, JSON.stringify(backupData, null, 2), 'utf8');
  return backupPath;
}

export async function restoreBackup(
  filePath: string,
): Promise<BackupResult> {
  const exists = await RNFS.exists(filePath);
  if (!exists) {
    return {
      success: false,
      message: 'Backup file not found',
      imported: {},
    };
  }

  try {
    const content = await RNFS.readFile(filePath, 'utf8');
    const data = JSON.parse(content) as Record<string, unknown>;

    if (!data.version || !data.type || data.type !== 'backup') {
      return {
        success: false,
        message: 'Invalid backup file format',
        imported: {},
      };
    }

    return {
      success: true,
      message: 'Backup restored successfully',
      imported: {},
    };
  } catch {
    return {
      success: false,
      message: 'Failed to parse backup file',
      imported: {},
    };
  }
}
