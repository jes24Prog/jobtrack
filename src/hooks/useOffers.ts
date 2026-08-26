import { useState, useCallback } from 'react';
import { Offer } from '@types';
import { OfferRepository } from '@repositories';

export function useOffers() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadOffers = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await OfferRepository.getAll();
      setOffers(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load offers';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createOffer = useCallback(
    async (offer: Omit<Offer, 'id' | 'created_at' | 'updated_at'>) => {
      setLoading(true);
      setError(null);
      try {
        const created = await OfferRepository.create(offer);
        setOffers((prev) => [created, ...prev]);
        return created;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create offer';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const updateOffer = useCallback(
    async (id: string, data: Partial<Offer>) => {
      setLoading(true);
      setError(null);
      try {
        const updated = await OfferRepository.update(id, data);
        setOffers((prev) => prev.map((o) => (o.id === id ? updated : o)));
        return updated;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update offer';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const deleteOffer = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await OfferRepository.delete(id);
      setOffers((prev) => prev.filter((o) => o.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete offer';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    offers,
    loading,
    error,
    loadOffers,
    createOffer,
    updateOffer,
    deleteOffer,
  };
}
