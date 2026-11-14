/**
 * Client for the backend's online product search (GET /search?q=...).
 * Set EXPO_PUBLIC_API_URL in mobile/.env, e.g. http://192.168.1.13:3000
 * (your Mac's address on the same Wi-Fi as the phone).
 */

export type OnlineCategory =
  | 'tops'
  | 'bottoms'
  | 'dresses'
  | 'outerwear'
  | 'shoes'
  | 'bags'
  | 'accessories'
  | 'other';

export type OnlineResult = {
  name: string;
  store: string;
  category: OnlineCategory;
  price: { amount: number; currency: string } | null;
  url: string;
  /** Sizes the store page lists; empty means unknown. */
  sizes: string[];
  note: string | null;
};

export type SearchFilterParams = {
  stores: string[];
  categories: OnlineCategory[];
  sizes: string[];
};

export type OnlineSearchResponse = {
  query: string;
  interpreted: {
    category: string | null;
    color: string | null;
    size: string | null;
    maxBudgetTnd: number | null;
  };
  results: OnlineResult[];
  droppedUnverified: number;
  searchedAt: string;
};

const API_URL = process.env.EXPO_PUBLIC_API_URL;

/** Searches can take a while: the backend runs several web searches. */
const TIMEOUT_MS = 90_000;

export class SearchError extends Error {}

/** Thrown when the caller cancelled the search (e.g. a newer search started). */
export class SearchCancelled extends Error {}

export async function searchOnline(
  query: string,
  filters: SearchFilterParams,
  signal?: AbortSignal,
): Promise<OnlineSearchResponse> {
  if (!API_URL) throw new SearchError('Online search is not set up yet (EXPO_PUBLIC_API_URL is missing).');

  // Plain AbortController + timer: AbortSignal.timeout/any aren't guaranteed in React Native.
  const controller = new AbortController();
  let timedOut = false;
  const timer = setTimeout(() => {
    timedOut = true;
    controller.abort();
  }, TIMEOUT_MS);
  const onCancel = () => controller.abort();
  signal?.addEventListener('abort', onCancel);

  let res: Response;
  try {
    const params = new URLSearchParamsLite({ q: query });
    if (filters.stores.length) params.set('stores', filters.stores.join(','));
    if (filters.categories.length) params.set('categories', filters.categories.join(','));
    if (filters.sizes.length) params.set('sizes', filters.sizes.join(','));
    res = await fetch(`${API_URL}/search?${params.toString()}`, { signal: controller.signal });
  } catch {
    if (timedOut) throw new SearchError('The search took too long. Try again or be more specific.');
    if (signal?.aborted) throw new SearchCancelled();
    throw new SearchError("Can't reach the server. Is the backend running and on the same Wi-Fi?");
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', onCancel);
  }

  if (!res.ok) {
    const body = (await res.json().catch(() => null)) as { message?: string | string[] } | null;
    const message = Array.isArray(body?.message) ? body.message[0] : body?.message;
    throw new SearchError(message ?? `Search failed (${res.status}).`);
  }
  return (await res.json()) as OnlineSearchResponse;
}

/** Minimal query-string builder (React Native's URLSearchParams is incomplete). */
class URLSearchParamsLite {
  private readonly entries: [string, string][] = [];
  constructor(init: Record<string, string>) {
    for (const [k, v] of Object.entries(init)) this.entries.push([k, v]);
  }
  set(key: string, value: string) {
    this.entries.push([key, value]);
  }
  toString() {
    return this.entries.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join('&');
  }
}
