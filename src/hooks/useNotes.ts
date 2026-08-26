import { useState, useCallback } from 'react';
import { Note } from '@types';
import { NoteRepository } from '@repositories';

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadNotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await NoteRepository.getAll();
      setNotes(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load notes';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadByApplication = useCallback(async (applicationId: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await NoteRepository.getByApplication(applicationId);
      setNotes(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load notes';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createNote = useCallback(
    async (note: Omit<Note, 'id' | 'created_at' | 'updated_at'>) => {
      setLoading(true);
      setError(null);
      try {
        const created = await NoteRepository.create(note);
        setNotes((prev) => [created, ...prev]);
        return created;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create note';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const updateNote = useCallback(
    async (id: string, data: Partial<Note>) => {
      setLoading(true);
      setError(null);
      try {
        const updated = await NoteRepository.update(id, data);
        setNotes((prev) => prev.map((n) => (n.id === id ? updated : n)));
        return updated;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update note';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const deleteNote = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await NoteRepository.delete(id);
      setNotes((prev) => prev.filter((n) => n.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete note';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    notes,
    loading,
    error,
    loadNotes,
    loadByApplication,
    createNote,
    updateNote,
    deleteNote,
  };
}
