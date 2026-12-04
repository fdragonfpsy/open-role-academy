// Browser launch options shared by all e2e scripts.
// Uses Playwright's own browser when installed (CI). Otherwise falls back to a system Chrome/Chromium,
// because cloud agent sessions cannot download Playwright browsers. Override with E2E_CHROME_PATH.
import { existsSync } from 'node:fs';

export function launchOptions(chromium) {
  const custom = process.env.E2E_CHROME_PATH;
  if (custom) return { executablePath: custom, args: ['--no-sandbox'] };
  try {
    if (existsSync(chromium.executablePath())) return {};
  } catch {
    /* no bundled browser */
  }
  for (const p of ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser']) {
    if (existsSync(p)) return { executablePath: p, args: ['--no-sandbox'] };
  }
  return {};
}
