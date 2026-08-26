import { useState, useCallback } from 'react';
import { Company } from '@types';
import { CompanyRepository } from '@repositories';

interface CompanyStats {
  application_count: number;
  interview_count: number;
}

export function useCompanies() {
  const [companies, setCompanies] = useState<Company[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadCompanies = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await CompanyRepository.getAll();
      setCompanies(data);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load companies';
      setError(message);
    } finally {
      setLoading(false);
    }
  }, []);

  const createCompany = useCallback(
    async (company: Omit<Company, 'id' | 'created_at' | 'updated_at'>) => {
      setLoading(true);
      setError(null);
      try {
        const created = await CompanyRepository.create(company);
        setCompanies((prev) => [...prev, created].sort((a, b) => a.name.localeCompare(b.name)));
        return created;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create company';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const updateCompany = useCallback(
    async (id: string, data: Partial<Company>) => {
      setLoading(true);
      setError(null);
      try {
        const updated = await CompanyRepository.update(id, data);
        setCompanies((prev) =>
          prev.map((c) => (c.id === id ? updated : c)),
        );
        return updated;
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to update company';
        setError(message);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  const deleteCompany = useCallback(async (id: string) => {
    setLoading(true);
    setError(null);
    try {
      await CompanyRepository.delete(id);
      setCompanies((prev) => prev.filter((c) => c.id !== id));
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to delete company';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const getCompanyStats = useCallback(
    async (id: string): Promise<CompanyStats | null> => {
      try {
        const data = await CompanyRepository.getWithStats(id);
        if (!data) return null;
        return {
          application_count: data.application_count,
          interview_count: data.interview_count,
        };
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to load company stats';
        setError(message);
        return null;
      }
    },
    [],
  );

  return {
    companies,
    loading,
    error,
    loadCompanies,
    createCompany,
    updateCompany,
    deleteCompany,
    getCompanyStats,
  };
}
