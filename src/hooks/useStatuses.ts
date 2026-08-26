import { useState, useCallback } from 'react';
import { Status } from '@types';
import { StatusRepository } from '@repositories';

export function useStatuses() {
  const [statuses, setStatuses] = useState<Status[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadStatuses = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await StatusRepository.getAll();
      setStatuses(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load statuses';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createStatus = useCallback(
    async (status: Omit<Status, 'id' | 'created_at'>) => {
      setLoading(true);
      setError(null);
      try {
        const created = await StatusRepository.create(status);
        setStatuses((prev) =>
          [...prev, created].sort((a, b) => a.order - b.order),
        );
        return created;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create status';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const updateStatus = useCallback(
    async (id: string, data: Partial<Status>) => {
      setLoading(true);
      setError(null);
      try {
        const updated = await StatusRepository.update(id, data);
        setStatuses((prev) =>
          prev.map((s) => (s.id === id ? updated : s)),
        );
        return updated;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update status';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const deleteStatus = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await StatusRepository.delete(id);
      setStatuses((prev) => prev.filter((s) => s.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete status';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const reorderStatuses = useCallback(
    async (orderedIds: string[]) => {
      setLoading(true);
      setError(null);
      try {
        await StatusRepository.reorder(orderedIds);
        const reordered = orderedIds
          .map((id) => statuses.find((s) => s.id === id))
          .filter((s): s is Status => s != null)
          .map((s, i) => ({ ...s, order: i }));
        setStatuses(reordered);
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to reorder statuses';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [statuses],
  );

  return {
    statuses,
    loading,
    error,
    loadStatuses,
    createStatus,
    updateStatus,
    deleteStatus,
    reorderStatuses,
  };
}
