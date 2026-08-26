import { useState, useCallback } from 'react';
import { Application } from '@types';
import { ApplicationRepository } from '@repositories';

interface ApplicationFilters {
  status?: string;
  company_id?: string;
  priority?: string;
  source?: string;
  is_favorite?: boolean;
  is_archived?: boolean;
  search?: string;
  tags?: string[];
}

interface SortOptions {
  field: string;
  direction: 'asc' | 'desc';
}

interface ApplicationStats {
  total: number;
  active: number;
  interviews: number;
  offers: number;
  rejections: number;
  withdrawn: number;
  this_month: number;
}

interface FunnelEntry {
  status: string;
  count: number;
}

export function useApplications() {
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<ApplicationStats | null>(null);
  const [funnel, setFunnel] = useState<FunnelEntry[]>([]);

  const loadApplications = useCallback(
    async (filters?: ApplicationFilters, sort?: SortOptions) => {
      setLoading(true);
      setError(null);
      try {
        const data = await ApplicationRepository.getAll(filters, sort);
        setApplications(data);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to load applications';
        setError(message);
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const createApplication = useCallback(
    async (app: Omit<Application, 'id' | 'created_at' | 'updated_at'>) => {
      setLoading(true);
      setError(null);
      try {
        const created = await ApplicationRepository.create(app);
        setApplications((prev) => [created, ...prev]);
        return created;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create application';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const updateApplication = useCallback(
    async (id: string, updates: Partial<Application>) => {
      setLoading(true);
      setError(null);
      try {
        const updated = await ApplicationRepository.update(id, updates);
        setApplications((prev) =>
          prev.map((a) => (a.id === id ? updated : a)),
        );
        return updated;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update application';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const deleteApplication = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await ApplicationRepository.delete(id);
      setApplications((prev) => prev.filter((a) => a.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete application';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const toggleFavorite = useCallback(
    async (id: string) => {
      try {
        const app = applications.find((a) => a.id === id);
        if (!app) return;
        const updated = await ApplicationRepository.update(id, {
          is_favorite: !app.is_favorite,
        });
        setApplications((prev) =>
          prev.map((a) => (a.id === id ? updated : a)),
        );
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to toggle favorite';
        setError(message);
      }
    },
    [applications],
  );

  const archiveApplication = useCallback(
    async (id: string) => {
      try {
        const updated = await ApplicationRepository.update(id, {
          is_archived: true,
        });
        setApplications((prev) =>
          prev.map((a) => (a.id === id ? updated : a)),
        );
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to archive application';
        setError(message);
      }
    },
    [],
  );

  const changeStatus = useCallback(
    async (id: string, newStatus: string) => {
      try {
        const updated = await ApplicationRepository.update(id, {
          current_status: newStatus,
        });
        setApplications((prev) =>
          prev.map((a) => (a.id === id ? updated : a)),
        );
        return updated;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to change status';
        setError(message);
        throw err;
      }
    },
    [],
  );

  const searchApplications = useCallback(async (query: string) => {
    setLoading(true);
    setError(null);
    try {
      const results = await ApplicationRepository.search(query);
      setApplications(results);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to search applications';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadStats = useCallback(async () => {
    try {
      const data = await ApplicationRepository.getStats();
      setStats(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load stats';
      setError(message);
    }
  }, []);

  const loadFunnel = useCallback(async () => {
    try {
      const data = await ApplicationRepository.getFunnel();
      setFunnel(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load funnel';
      setError(message);
    }
  }, []);

  return {
    applications,
    loading,
    error,
    stats,
    funnel,
    loadApplications,
    createApplication,
    updateApplication,
    deleteApplication,
    toggleFavorite,
    archiveApplication,
    changeStatus,
    searchApplications,
    loadStats,
    loadFunnel,
  };
}
