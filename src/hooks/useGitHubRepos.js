import { useCallback, useEffect, useState } from 'react';
import { normalizeRepo } from '../utils/repoHelpers';

const CACHE_TTL_MS = 10 * 60 * 1000; // 10 minutes to respect GitHub API rate limits

/**
 * Fetches REAL public repositories live from the GitHub REST API.
 * Includes per-repo language breakdowns, sessionStorage caching, loading state,
 * error handling, and manual refresh. Never returns fabricated projects.
 */
export function useGitHubRepos(username) {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastSynced, setLastSynced] = useState(null);

  const cacheKey = `gh_repos_v2_${username}`;

  const fetchRepos = useCallback(
    async ({ force = false } = {}) => {
      setLoading(true);
      setError(null);

      if (!force) {
        try {
          const cachedRaw = sessionStorage.getItem(cacheKey);
          if (cachedRaw) {
            const cached = JSON.parse(cachedRaw);
            if (Date.now() - cached.timestamp < CACHE_TTL_MS && Array.isArray(cached.repos)) {
              setRepos(cached.repos);
              setLastSynced(cached.timestamp);
              setLoading(false);
              return;
            }
          }
        } catch {
          // Proceed with live network request
        }
      }

      try {
        const res = await fetch(
          `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=100`,
          {
            headers: {
              Accept: 'application/vnd.github+json',
            },
          }
        );

        if (res.status === 403) {
          throw new Error(
            'GitHub API rate limit reached for this network. Please wait a minute and click Retry.'
          );
        }

        if (!res.ok) {
          throw new Error(`Unable to fetch GitHub repositories (HTTP ${res.status}).`);
        }

        const rawRepos = await res.json();
        const publicNonForks = rawRepos.filter((r) => !r.fork && !r.private);

        // Fetch live language breakdown for each repository in parallel
        const enriched = await Promise.all(
          publicNonForks.map(async (repo) => {
            try {
              const langRes = await fetch(repo.languages_url, {
                headers: { Accept: 'application/vnd.github+json' },
              });
              const langData = langRes.ok ? await langRes.json() : {};
              return normalizeRepo(repo, langData);
            } catch {
              return normalizeRepo(repo, {});
            }
          })
        );

        // Prioritize flagship repos, then sort by latest push date
        enriched.sort((a, b) => {
          if (a.priority !== b.priority) return a.priority - b.priority;
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        });

        const now = Date.now();
        setRepos(enriched);
        setLastSynced(now);

        try {
          sessionStorage.setItem(cacheKey, JSON.stringify({ timestamp: now, repos: enriched }));
        } catch {
          // Ignore storage quota issues
        }
      } catch (err) {
        setError(
          err?.message ||
            'Could not connect to the GitHub API right now. Please check your connection and try again.'
        );
      } finally {
        setLoading(false);
      }
    },
    [username, cacheKey]
  );

  useEffect(() => {
    fetchRepos();
  }, [fetchRepos]);

  return {
    repos,
    loading,
    error,
    lastSynced,
    refresh: () => fetchRepos({ force: true }),
  };
}
