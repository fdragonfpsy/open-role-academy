// Device-level display settings (not learner progress, so not part of the progress export and never synced).
// One key, versioned; invalid or missing data falls back to the defaults.
export const SETTINGS_KEY = 'open-role-academy.settings.v1';

export interface Settings {
  /** "Hide game elements": hides map styling and level-up moments; plain progress text stays. */
  hideGame: boolean;
}

export const DEFAULT_SETTINGS: Settings = { hideGame: false };

export function parseSettings(raw: string | null): Settings {
  if (!raw) return DEFAULT_SETTINGS;
  try {
    const v = JSON.parse(raw) as Partial<Settings> | null;
    return { hideGame: v?.hideGame === true };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function loadSettings(): Settings {
  try {
    return typeof localStorage === 'undefined' ? DEFAULT_SETTINGS : parseSettings(localStorage.getItem(SETTINGS_KEY));
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: Settings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    /* storage blocked: the setting then only lasts for this page view */
  }
}
