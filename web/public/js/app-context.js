// Detect Trusted Web Activity (Google Play) shell for kr.mboxsol.hoadosa.

export const PLAY_APP_PACKAGE = 'kr.mboxsol.hoadosa';
export const PLAY_APP_REFERRER_PREFIX = `android-app://${PLAY_APP_PACKAGE}`;
export const PLAY_APP_STORAGE_KEY = 'hoa_in_play_app';
export const PLAY_APP_HEADER = 'X-Hoa-Play-App';

export function wantTwaPreview(search) {
  try {
    const q = search ?? (typeof location !== 'undefined' ? location.search : '');
    return new URLSearchParams(q).get('twa_preview') === '1';
  } catch {
    return false;
  }
}

export function queryIndicatesTwa(search) {
  const p = new URLSearchParams(String(search || ''));
  if (p.get('src') === 'twa') return true;
  const utm = (p.get('utm_source') || '').toLowerCase();
  return utm === 'twa' || utm === 'play_app';
}

export function referrerIndicatesTwa(referrer) {
  return String(referrer || '').startsWith(PLAY_APP_REFERRER_PREFIX);
}

/** Pure detection for tests and isInPlayApp(). preview simulates in-app without persisting. */
export function computeInPlayApp({
  referrer = '',
  search = '',
  stored = false,
  preview = false,
  displayStandalone = false,
} = {}) {
  if (preview) return true;
  if (stored) return true;
  if (referrerIndicatesTwa(referrer)) return true;
  if (queryIndicatesTwa(search)) return true;
  if (displayStandalone && referrerIndicatesTwa(referrer)) return true;
  return false;
}

function readStoredPlayApp() {
  try {
    return (
      sessionStorage.getItem(PLAY_APP_STORAGE_KEY) === '1' ||
      localStorage.getItem(PLAY_APP_STORAGE_KEY) === '1'
    );
  } catch {
    return false;
  }
}

export function persistPlayAppContext() {
  try {
    sessionStorage.setItem(PLAY_APP_STORAGE_KEY, '1');
    localStorage.setItem(PLAY_APP_STORAGE_KEY, '1');
  } catch {
    /* ignore */
  }
}

export function isInPlayApp() {
  if (typeof window === 'undefined') return false;
  if (wantTwaPreview()) return true;
  let displayStandalone = false;
  try {
    displayStandalone = Boolean(window.matchMedia?.('(display-mode: standalone)')?.matches);
  } catch {
    /* ignore */
  }
  const referrer = document.referrer || '';
  const search = location.search || '';
  const stored = readStoredPlayApp();
  const live = computeInPlayApp({
    referrer,
    search,
    stored: false,
    preview: false,
    displayStandalone,
  });
  if (live) persistPlayAppContext();
  return computeInPlayApp({
    referrer,
    search,
    stored: stored || live,
    preview: false,
    displayStandalone,
  });
}

/** Extra fields/headers for paid API defense in depth. */
export function playAppClientMarkers() {
  if (!isInPlayApp()) return { headers: {}, bodyFields: {} };
  return {
    headers: { [PLAY_APP_HEADER]: '1' },
    bodyFields: { in_play_app: true },
  };
}