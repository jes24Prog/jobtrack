import { useState, useCallback } from 'react';
import { Tag } from '@types';
import { TagRepository } from '@repositories';

export function useTags() {
  const [tags, setTags] = useState<Tag[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadTags = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await TagRepository.getAll();
      setTags(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load tags';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createTag = useCallback(
    async (tag: Omit<Tag, 'id' | 'created_at'>) => {
      setLoading(true);
      setError(null);
      try {
        const created = await TagRepository.create(tag);
        setTags((prev) => [...prev, created].sort((a, b) => a.name.localeCompare(b.name)));
        return created;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create tag';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const updateTag = useCallback(
    async (id: string, data: Partial<Tag>) => {
      setLoading(true);
      setError(null);
      try {
        const updated = await TagRepository.update(id, data);
        setTags((prev) =>
          prev.map((t) => (t.id === id ? updated : t)),
        );
        return updated;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update tag';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const deleteTag = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await TagRepository.delete(id);
      setTags((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete tag';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    tags,
    loading,
    error,
    loadTags,
    createTag,
    updateTag,
    deleteTag,
  };
}
