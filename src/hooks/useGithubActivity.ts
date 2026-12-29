import { useEffect, useState } from 'react';

const CACHE_KEY = 'karthik_gh_activity_v1';
const CACHE_TTL_MS = 30 * 60 * 1000;

interface CachedGithubActivity {
  count: number;
  fetchedAt: number;
}

export function useGithubActivity(username: string): number | null {
  const [eventCount, setEventCount] = useState<number | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as CachedGithubActivity;
      if (Date.now() - parsed.fetchedAt < CACHE_TTL_MS && typeof parsed.count === 'number') {
        return parsed.count;
      }
    } catch {
      // Ignore invalid cache
    }
    return null;
  });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as CachedGithubActivity;
          if (Date.now() - parsed.fetchedAt < CACHE_TTL_MS && typeof parsed.count === 'number') {
            if (!cancelled) setEventCount(parsed.count);
            return;
          }
        }
      } catch {
        // Ignore
      }

      try {
        const res = await fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/events/public?per_page=30`
        );
        if (!res.ok) {
          if (!cancelled) setEventCount(null);
          return;
        }
        const data = (await res.json()) as unknown[];
        if (!Array.isArray(data)) {
          if (!cancelled) setEventCount(null);
          return;
        }
        const count = data.length;
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify({ count, fetchedAt: Date.now() }));
        } catch {
          // Ignore storage quota errors
        }
        if (!cancelled) setEventCount(count > 0 ? count : null);
      } catch {
        // Hide effect cleanly if request fails
        if (!cancelled) setEventCount(null);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [username]);

  return eventCount;
}
