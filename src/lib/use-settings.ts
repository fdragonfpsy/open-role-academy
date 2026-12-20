import { useCallback, useState } from 'preact/hooks';
import { loadSettings, saveSettings, type Settings } from './settings';

/** Display settings for an island. Islands render nothing before progress has loaded, so reading storage here is safe. */
export function useSettings() {
  const [settings, setSettings] = useState<Settings>(() => loadSettings());
  const update = useCallback((patch: Partial<Settings>) => {
    setSettings((cur) => {
      const next = { ...cur, ...patch };
      saveSettings(next);
      return next;
    });
  }, []);
  return { settings, update };
}
