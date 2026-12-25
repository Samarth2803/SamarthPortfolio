import { REPO_ENRICHMENTS } from '../data/portfolioData';

/**
 * Safely validates external URLs to avoid broken or unsafe links.
 */
export function isValidHttpUrl(url) {
  if (!url || typeof url !== 'string') return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

/**
 * Formats an ISO timestamp into a clean human-readable date string.
 */
export function formatUpdatedDate(isoString) {
  if (!isoString) return 'Unknown';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Unknown';
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

/**
 * Computes percentage breakdown from GitHub /languages byte counts.
 */
export function computeLanguageBreakdown(langBytes = {}) {
  const entries = Object.entries(langBytes).filter(([, bytes]) => bytes > 0);
  const total = entries.reduce((sum, [, bytes]) => sum + bytes, 0);
  if (total === 0) return [];

  return entries
    .sort((a, b) => b[1] - a[1])
    .map(([name, bytes]) => ({
      name,
      bytes,
      pct: Math.round((bytes / total) * 1000) / 10,
    }));
}

export const LANGUAGE_COLORS = {
  JavaScript: '#facc15',
  TypeScript: '#3b82f6',
  Python: '#38bdf8',
  Java: '#f97316',
  HTML: '#fb7185',
  CSS: '#a78bfa',
  PowerShell: '#22d3ee',
  Batchfile: '#94a3b8',
  Shell: '#34d399',
};

/**
 * Automatically infers filter categories for any real public GitHub repo
 * (including future repos pushed by the user that don't yet have manual enrichment).
 */
export function inferCategories(repo, enrichment, langList) {
  if (enrichment?.categories?.length) return enrichment.categories;

  const text = `${repo.name} ${repo.description || ''} ${(repo.topics || []).join(' ')}`.toLowerCase();
  const langs = new Set(langList.map((l) => l.name.toLowerCase()));
  if (repo.language) langs.add(repo.language.toLowerCase());

  const cats = new Set();
  if (
    langs.has('javascript') ||
    langs.has('typescript') ||
    langs.has('html') ||
    langs.has('css') ||
    /web|react|node|express|hospital|estate|portfolio|app/.test(text)
  ) {
    cats.add('Web Development');
  }
  if (langs.has('python') || /python|fastapi|flask|django/.test(text)) {
    cats.add('Python');
  }
  if (/ai|ml|machine|vision|heat|twin|model|neural|sign|predict|data/.test(text)) {
    cats.add('AI/ML');
  }
  if (/cyber|security|threat|siem|soc|log|phish|vuln|pentest/.test(text)) {
    cats.add('Cybersecurity');
  }
  if (cats.size === 0) cats.add('Web Development');
  return Array.from(cats);
}

/**
 * Prioritizes real repositories so requested flagship repos appear first if present on GitHub.
 */
function getPriorityScore(repo, enrichment) {
  const key = repo.name.toLowerCase();
  if (key.includes('urban') && key.includes('heat')) return 0;
  if (enrichment?.priority != null) return enrichment.priority;
  if (key.includes('cyber') && key.includes('threat')) return 1;
  return 10;
}

/**
 * Transforms a raw GitHub repository object + language map into a normalized UI card model.
 */
export function normalizeRepo(repo, langBytes = {}) {
  const key = repo.name.toLowerCase();
  const enrichment = REPO_ENRICHMENTS[key] || null;
  const languages = computeLanguageBreakdown(langBytes);
  const categories = inferCategories(repo, enrichment, languages);
  const branch = repo.default_branch || 'main';

  const bannerUrl = enrichment
    ? `https://raw.githubusercontent.com/${repo.owner?.login || 'Samarth2803'}/${repo.name}/${branch}/docs/assets/banner.svg`
    : null;

  const techBadges =
    enrichment?.techBadges ||
    (languages.length > 0
      ? languages.slice(0, 5).map((l) => l.name)
      : repo.language
      ? [repo.language]
      : ['Repository']);

  return {
    id: repo.id,
    name: repo.name,
    fullName: repo.full_name,
    displayTitle: enrichment?.displayTitle || repo.name.replace(/[-_]+/g, ' '),
    shortTagline: enrichment?.shortTagline || repo.language || 'GitHub Repository',
    description:
      repo.description ||
      enrichment?.description ||
      'Public repository hosted on GitHub. Open the repository to explore the source code and documentation.',
    highlights: enrichment?.highlights || [],
    categories,
    techBadges,
    languages,
    primaryLanguage: repo.language || (languages[0]?.name ?? 'Code'),
    htmlUrl: repo.html_url,
    liveUrl: isValidHttpUrl(repo.homepage) ? repo.homepage.trim() : null,
    stars: repo.stargazers_count ?? 0,
    forks: repo.forks_count ?? 0,
    updatedAt: repo.pushed_at || repo.updated_at,
    bannerUrl,
    theme: enrichment?.theme || 'default',
    priority: getPriorityScore(repo, enrichment),
  };
}
