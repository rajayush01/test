// Talks to the .NET search API. Everything here fails soft: if the API is down
// or slow, the homepage still works with the hardcoded "Popular" links.
const API_BASE = (import.meta.env.VITE_API_BASE as string | undefined) ?? '/api';

export interface TrendingTerm {
  term: string;
  count: number;
}

// One anonymous id per browser tab session; lets the server count a term once per session.
function sessionId(): string {
  try {
    let id = sessionStorage.getItem('bc_sid');
    if (!id) {
      id = crypto.randomUUID();
      sessionStorage.setItem('bc_sid', id);
    }
    return id;
  } catch {
    return 'anon';
  }
}

export async function fetchTrending(signal?: AbortSignal): Promise<TrendingTerm[]> {
  try {
    const res = await fetch(`${API_BASE}/search/trending?take=6`, { signal });
    if (!res.ok) return [];
    return (await res.json()) as TrendingTerm[];
  } catch {
    return [];
  }
}

// Fire-and-forget. keepalive lets it finish even if the click navigates away.
export function trackSearch(term: string, resultCount: number): void {
  const clean = term.trim();
  if (clean.length < 2) return;
  try {
    fetch(`${API_BASE}/search/track`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ term: clean, resultCount, sessionId: sessionId() }),
      keepalive: true,
    }).catch(() => {});
  } catch {
    /* ignore */
  }
}
