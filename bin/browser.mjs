import { existsSync } from 'node:fs';
import { chromium } from 'playwright-core';
export function browserOptions() {
  if (process.env.BROWSER_PATH) return { executablePath: process.env.BROWSER_PATH };
  if (existsSync(chromium.executablePath())) return {};
  // Existing Linux installs can keep using a system browser without a second download.
  if (process.platform === 'linux' && existsSync('/usr/bin/chromium')) return { executablePath: '/usr/bin/chromium' };
  throw new Error('Chromium is not installed. Run npm run setup, or set BROWSER_PATH to your browser executable.');
}
