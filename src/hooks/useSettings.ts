import { useState, useCallback } from 'react';
import { Settings } from '@types';
import { SettingsRepository } from '@repositories';

export function useSettings() {
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(false);

  const loadSettings = useCallback(async () => {
    setLoading(true);
    try {
      let data = await SettingsRepository.get();
      if (!data) {
        data = await SettingsRepository.createDefault();
      }
      setSettings(data);
    } catch (err) {
      if (__DEV__) {
        console.error('useSettings.loadSettings error:', err);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const updateSettings = useCallback(
    async (updates: Partial<Settings>) => {
      setLoading(true);
      try {
        const updated = await SettingsRepository.update(updates);
        setSettings(updated);
        return updated;
      } catch (err) {
        if (__DEV__) {
          console.error('useSettings.updateSettings error:', err);
        }
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  return {
    settings,
    loading,
    loadSettings,
    updateSettings,
  };
}
