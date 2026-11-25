import {initializePreferences,restorePreferenceControls} from './account-preferences.js';
// All page entries share one bootstrap promise, before any tool reads its settings.
const key=Symbol.for('vfx.account.preferences.ready');
await (globalThis[key]||=initializePreferences());
const path=new URL(import.meta.url).searchParams.get('entry');
if(path?.startsWith('/')&&!path.startsWith('//')){await import(path);restorePreferenceControls();}
