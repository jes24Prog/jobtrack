import { useState, useCallback, useRef } from 'react';
import { Application } from '@types';
import { ApplicationRepository } from '@repositories';

const MAX_HISTORY = 10;

export function useSearch() {
  const [results, setResults] = useState<Application[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const search = useCallback((searchQuery: string) => {
    setQuery(searchQuery);

    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }

    if (searchQuery.trim().length === 0) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);

    timerRef.current = setTimeout(async () => {
      try {
        const data = await ApplicationRepository.search(searchQuery.trim());
        setResults(data);

        setHistory((prev) => {
          const filtered = prev.filter((h) => h !== searchQuery.trim());
          const updated = [searchQuery.trim(), ...filtered];
          return updated.slice(0, MAX_HISTORY);
        });
      } catch (err) {
        if (__DEV__) {
          console.error('useSearch.search error:', err);
        }
        setResults([]);
      } finally {
        setLoading(false);
      }
    }, 300);
  }, []);

  const clearSearch = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    setQuery('');
    setResults([]);
    setLoading(false);
  }, []);

  return {
    results,
    loading,
    query,
    history,
    search,
    clearSearch,
  };
}
