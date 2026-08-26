import { useState, useCallback } from 'react';
import { Goal } from '@types';
import { GoalRepository } from '@repositories';

export function useGoals() {
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadGoals = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await GoalRepository.getAll();
      setGoals(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load goals';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createGoal = useCallback(
    async (goal: Omit<Goal, 'id' | 'created_at' | 'updated_at'>) => {
      setLoading(true);
      setError(null);
      try {
        const created = await GoalRepository.create(goal);
        setGoals((prev) => [created, ...prev]);
        return created;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create goal';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const updateGoal = useCallback(
    async (id: string, data: Partial<Goal>) => {
      setLoading(true);
      setError(null);
      try {
        const updated = await GoalRepository.update(id, data);
        setGoals((prev) => prev.map((g) => (g.id === id ? updated : g)));
        return updated;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update goal';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const deleteGoal = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await GoalRepository.delete(id);
      setGoals((prev) => prev.filter((g) => g.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete goal';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const incrementProgress = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const updated = await GoalRepository.incrementProgress(id);
      setGoals((prev) => prev.map((g) => (g.id === id ? updated : g)));
      return updated;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to increment progress';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    goals,
    loading,
    error,
    loadGoals,
    createGoal,
    updateGoal,
    deleteGoal,
    incrementProgress,
  };
}
