import { useState, useCallback } from 'react';
import { Contact } from '@types';
import { ContactRepository } from '@repositories';

export function useContacts() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadContacts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await ContactRepository.getAll();
      setContacts(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load contacts';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadByCompany = useCallback(async (companyId: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await ContactRepository.getByCompany(companyId);
      setContacts(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load contacts';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createContact = useCallback(
    async (contact: Omit<Contact, 'id' | 'created_at' | 'updated_at'>) => {
      setLoading(true);
      setError(null);
      try {
        const created = await ContactRepository.create(contact);
        setContacts((prev) => [...prev, created]);
        return created;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create contact';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const updateContact = useCallback(
    async (id: string, data: Partial<Contact>) => {
      setLoading(true);
      setError(null);
      try {
        const updated = await ContactRepository.update(id, data);
        setContacts((prev) =>
          prev.map((c) => (c.id === id ? updated : c)),
        );
        return updated;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update contact';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const deleteContact = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await ContactRepository.delete(id);
      setContacts((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete contact';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    contacts,
    loading,
    error,
    loadContacts,
    loadByCompany,
    createContact,
    updateContact,
    deleteContact,
  };
}
