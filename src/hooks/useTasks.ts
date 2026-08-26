import { useState, useCallback } from 'react';
import { Task } from '@types';
import { TaskRepository } from '@repositories';

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [incomplete, setIncomplete] = useState<Task[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await TaskRepository.getAll();
      setTasks(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load tasks';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createTask = useCallback(
    async (task: Omit<Task, 'id' | 'created_at' | 'updated_at'>) => {
      setLoading(true);
      setError(null);
      try {
        const created = await TaskRepository.create(task);
        setTasks((prev) => [created, ...prev]);
        if (!created.is_completed) {
          setIncomplete((prev) => [created, ...prev]);
        }
        return created;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create task';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const updateTask = useCallback(
    async (id: string, data: Partial<Task>) => {
      setLoading(true);
      setError(null);
      try {
        const updated = await TaskRepository.update(id, data);
        setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)));
        setIncomplete((prev) => {
          if (updated.is_completed) {
            return prev.filter((t) => t.id !== id);
          }
          return prev.map((t) => (t.id === id ? updated : t));
        });
        return updated;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update task';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const deleteTask = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await TaskRepository.delete(id);
      setTasks((prev) => prev.filter((t) => t.id !== id));
      setIncomplete((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete task';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const completeTask = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      const completed = await TaskRepository.complete(id);
      setTasks((prev) => prev.map((t) => (t.id === id ? completed : t)));
      setIncomplete((prev) => prev.filter((t) => t.id !== id));
      return completed;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to complete task';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    tasks,
    incomplete,
    loading,
    error,
    loadTasks,
    createTask,
    updateTask,
    deleteTask,
    completeTask,
  };
}
