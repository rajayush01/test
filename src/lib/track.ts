import { site } from '../content/site';

/**
 * Privacy-friendly usage counts (see site.analytics): no cookies, no user or device IDs,
 * no IP stored by us, and nothing is sent when the browser's Do Not Track is on.
 * Shared by the React app and the static HTML export.
 */
export type TrackEvent = 'download' | 'search' | 'search_no_results' | 'feedback';

declare global {
  interface Window { plausible?: (event: string, opts?: { props?: Record<string, string> }) => void }
}

export function track(event: TrackEvent, props: Record<string, string> = {}) {
  if (typeof window === 'undefined') return;
  if (navigator.doNotTrack === '1') return;
  const data = { ...props, page: location.pathname.replace(/\.html$/, '') };
  if (window.plausible) { window.plausible(event, { props: data }); return; }
  const url = site.analytics.endpoint;
  if (!url) return;
  const body = JSON.stringify({ event, ...data });
  try {
    if (!navigator.sendBeacon?.(url, new Blob([body], { type: 'application/json' }))) {
      fetch(url, { method: 'POST', body, headers: { 'Content-Type': 'application/json' }, keepalive: true }).catch(() => {});
    }
  } catch { /* counts are best-effort */ }
}

/** Search queries are counted once the person stops typing, trimmed and capped so long pastes aren't stored. */
let timer: ReturnType<typeof setTimeout> | undefined;
let last = '';
export function trackSearch(query: string, results: number) {
  clearTimeout(timer);
  const q = query.trim().toLowerCase().slice(0, 60);
  if (q.length < 2) return;
  timer = setTimeout(() => {
    if (q === last) return;
    last = q;
    track(results ? 'search' : 'search_no_results', { q, results: String(results) });
  }, 1200);
}

/** One listener for every download link on the page (guideline PDFs, logo files, templates). */
export function trackDownloads(root: Document = document) {
  root.addEventListener('click', (e) => {
    const a = (e.target as Element | null)?.closest?.('a');
    if (!a) return;
    const href = a.getAttribute('href') ?? '';
    if (a.hasAttribute('download') || /(^|\/)downloads\//.test(href)) {
      track('download', { file: decodeURIComponent(href.split('/').pop() ?? href) });
    }
  });
}
