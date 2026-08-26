import { useState, useCallback } from 'react';
import { Interview } from '@types';
import { InterviewRepository } from '@repositories';

export function useInterviews() {
  const [interviews, setInterviews] = useState<Interview[]>([]);
  const [upcoming, setUpcoming] = useState<Interview[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadInterviews = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await InterviewRepository.getAll();
      setInterviews(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load interviews';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadUpcoming = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await InterviewRepository.getUpcoming();
      setUpcoming(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load upcoming interviews';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createInterview = useCallback(
    async (
      interview: Omit<Interview, 'id' | 'created_at' | 'updated_at'>,
    ) => {
      setLoading(true);
      setError(null);
      try {
        const created = await InterviewRepository.create(interview);
        setInterviews((prev) => [created, ...prev]);
        return created;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create interview';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const updateInterview = useCallback(
    async (id: string, data: Partial<Interview>) => {
      setLoading(true);
      setError(null);
      try {
        const updated = await InterviewRepository.update(id, data);
        setInterviews((prev) =>
          prev.map((i) => (i.id === id ? updated : i)),
        );
        return updated;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update interview';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const deleteInterview = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await InterviewRepository.delete(id);
      setInterviews((prev) => prev.filter((i) => i.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete interview';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getByDateRange = useCallback(
    async (startDate: Date, endDate: Date) => {
      setLoading(true);
      setError(null);
      try {
        const data = await InterviewRepository.getByDateRange(startDate, endDate);
        return data;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to load interviews';
        setError(message);
        return [];
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  return {
    interviews,
    upcoming,
    loading,
    error,
    loadInterviews,
    loadUpcoming,
    createInterview,
    updateInterview,
    deleteInterview,
    getByDateRange,
  };
}
