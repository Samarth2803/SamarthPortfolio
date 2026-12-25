import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  ExternalLink,
  Star,
  Clock,
  RefreshCw,
  AlertCircle,
  Sparkles,
  ChevronRight,
  GitFork,
  LayoutGrid,
  List,
} from 'lucide-react';
import { PROFILE, PROJECT_FILTERS } from '../data/portfolioData';
import { formatUpdatedDate, LANGUAGE_COLORS } from '../utils/repoHelpers';
import ProjectModal from './ProjectModal';
import TiltCard from './TiltCard';

function FallbackThumbnail({ theme, title }) {
  const gradients = {
    cyber: 'from-cyan-500/30 via-slate-900 to-emerald-500/25',
    ai: 'from-indigo-500/35 via-slate-900 to-purple-500/25',
    estate: 'from-emerald-500/30 via-slate-900 to-cyan-500/20',
    hospital: 'from-blue-500/30 via-slate-900 to-indigo-500/25',
    default: 'from-purple-500/25 via-slate-900 to-cyan-500/25',
  };

  return (
    <div
      className={`flex h-full w-full items-center justify-center bg-gradient-to-br p-6 text-center ${
        gradients[theme] || gradients.default
      }`}
    >
      <div>
        <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-cyan-300/80">
          GitHub Repository
        </div>
        <div className="mt-1.5 line-clamp-1 font-display text-lg font-bold text-white/95">
          {title}
        </div>
      </div>
    </div>
  );
}

function ProjectThumbnail({ repo, compact = false }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div
      className={`relative overflow-hidden bg-slate-950 ${
        compact
          ? 'h-36 w-full shrink-0 border-b border-slate-200/70 dark:border-white/8 md:h-auto md:w-64 md:border-b-0 md:border-r'
          : 'h-44 w-full border-b border-slate-200/70 dark:border-white/8 sm:h-48'
      }`}
    >
      {repo.bannerUrl && !imgFailed ? (
        <img
          src={repo.bannerUrl}
          alt={`${repo.displayTitle} project banner`}
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        />
      ) : (
        <FallbackThumbnail theme={repo.theme} title={repo.displayTitle} />
      )}

      {/* Overlay category pills */}
      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {repo.categories.slice(0, 2).map((cat) => (
            <span
              key={cat}
              className="rounded-full border border-white/15 bg-slate-950/75 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-slate-100 backdrop-blur-md"
            >
              {cat}
            </span>
          ))}
        </div>

        <span className="inline-flex items-center gap-1 rounded-full border border-cyan-400/30 bg-slate-950/75 px-2.5 py-0.5 font-mono text-[10px] text-cyan-300 backdrop-blur-md">
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
          {repo.stars}
        </span>
      </div>
    </div>
  );
}

function ProjectSkeleton() {
  return (
    <div className="glass-card overflow-hidden rounded-3xl">
      <div className="h-44 animate-pulse bg-slate-300/30 dark:bg-white/5 sm:h-48" />
      <div className="space-y-3.5 p-6">
        <div className="h-5 w-2/3 animate-pulse rounded-lg bg-slate-300/40 dark:bg-white/10" />
        <div className="h-3.5 w-1/2 animate-pulse rounded-lg bg-slate-300/30 dark:bg-white/5" />
        <div className="space-y-2 pt-1">
          <div className="h-3 w-full animate-pulse rounded bg-slate-300/30 dark:bg-white/5" />
          <div className="h-3 w-5/6 animate-pulse rounded bg-slate-300/30 dark:bg-white/5" />
        </div>
        <div className="flex gap-2 pt-2">
          <div className="h-6 w-16 animate-pulse rounded-lg bg-slate-300/30 dark:bg-white/5" />
          <div className="h-6 w-16 animate-pulse rounded-lg bg-slate-300/30 dark:bg-white/5" />
          <div className="h-6 w-20 animate-pulse rounded-lg bg-slate-300/30 dark:bg-white/5" />
        </div>
      </div>
    </div>
  );
}

export default function Projects({ repos, loading, error, lastSynced, onRefresh }) {
  const [activeFilter, setActiveFilter] = useState('All Projects');
  const [viewMode, setViewMode] = useState('grid');
  const [selectedRepo, setSelectedRepo] = useState(null);

  const filteredRepos =
    activeFilter === 'All Projects'
      ? repos
      : repos.filter((repo) => repo.categories.includes(activeFilter));

  const getFilterCount = (filter) =>
    filter === 'All Projects'
      ? repos.length
      : repos.filter((r) => r.categories.includes(filter)).length;

  return (
    <section id="projects" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
              04 · Projects
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Live repositories from <span className="gradient-text">GitHub</span>.
            </h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
              Fetched dynamically via the GitHub REST API from{' '}
              <a
                href={`${PROFILE.githubUrl}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-cyan-600 underline decoration-cyan-400/40 underline-offset-4 hover:text-cyan-500 dark:text-cyan-400"
              >
                github.com/{PROFILE.githubUsername}
              </a>
              . Only real public repositories are shown.
            </p>
          </div>

          <button
            type="button"
            onClick={onRefresh}
            disabled={loading}
            className="btn-glass inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-medium disabled:opacity-60"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} />
            {loading ? 'Syncing...' : 'Refresh from GitHub'}
          </button>
        </motion.div>

        {/* Category Filter Bar + View Switcher */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              const count = getFilterCount(filter);
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                    isActive
                      ? 'text-white'
                      : 'glass-card text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="btn-gradient absolute inset-0 -z-10 rounded-full"
                    />
                  )}
                  <span>{filter}</span>
                  {!loading && !error && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-900/10 text-[var(--text-muted)] dark:bg-white/10'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3">
            {lastSynced && !error && (
              <span className="hidden items-center gap-1.5 font-mono text-[11px] text-[var(--text-muted)] sm:inline-flex">
                <Sparkles className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
                Live API synced
              </span>
            )}

            {/* Grid / List View Switcher */}
            <div className="glass-card inline-flex rounded-full p-1" role="group" aria-label="Project layout view">
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
                className={`flex h-7 w-8 items-center justify-center rounded-full transition ${
                  viewMode === 'grid'
                    ? 'bg-gradient-to-r from-cyan-500/25 to-purple-500/25 text-cyan-600 dark:text-cyan-300'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                aria-label="List view"
                aria-pressed={viewMode === 'list'}
                className={`flex h-7 w-8 items-center justify-center rounded-full transition ${
                  viewMode === 'list'
                    ? 'bg-gradient-to-r from-cyan-500/25 to-purple-500/25 text-cyan-600 dark:text-cyan-300'
                    : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                }`}
              >
                <List className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid gap-6 md:grid-cols-2" aria-label="Loading repositories">
            <ProjectSkeleton />
            <ProjectSkeleton />
            <ProjectSkeleton />
            <ProjectSkeleton />
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="glass-card rounded-3xl p-8 text-center sm:p-10">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-rose-400/30 bg-rose-500/10 text-rose-500 dark:text-rose-400">
              <AlertCircle className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-display text-lg font-semibold text-[var(--text-primary)]">
              Unable to load live GitHub repositories
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[var(--text-secondary)]">{error}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={onRefresh}
                className="btn-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Retry Fetch
              </button>
              <a
                href={`${PROFILE.githubUrl}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium"
              >
                <Github className="h-3.5 w-3.5" />
                View directly on GitHub
              </a>
            </div>
          </div>
        )}

        {/* Empty Filter State */}
        {!loading && !error && filteredRepos.length === 0 && (
          <div className="glass-card rounded-3xl p-10 text-center">
            <p className="text-sm text-[var(--text-secondary)]">
              No public repositories currently match the{' '}
              <strong className="text-[var(--text-primary)]">{activeFilter}</strong> filter.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter('All Projects')}
              className="btn-glass mt-4 rounded-full px-5 py-2 text-xs font-medium"
            >
              Show All Projects
            </button>
          </div>
        )}

        {/* Real Repositories Grid / List */}
        {!loading && !error && filteredRepos.length > 0 && (
          <motion.div
            layout
            className={viewMode === 'grid' ? 'grid gap-6 md:grid-cols-2' : 'flex flex-col gap-5'}
          >
            <AnimatePresence mode="popLayout">
              {filteredRepos.map((repo, idx) => (
                <motion.div
                  key={repo.id}
                  layout
                  initial={{ opacity: 0, y: 22, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                >
                  <TiltCard
                    maxTilt={viewMode === 'grid' ? 4 : 2}
                    className={`glass-card glass-card-interactive group flex h-full overflow-hidden rounded-3xl ${
                      viewMode === 'list' ? 'flex-col md:flex-row' : 'flex-col'
                    }`}
                  >
                    <ProjectThumbnail repo={repo} compact={viewMode === 'list'} />

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-xl font-bold leading-snug text-[var(--text-primary)]">
                            {repo.displayTitle}
                          </h3>
                          <p className="mt-0.5 text-xs font-medium text-cyan-600 dark:text-cyan-400">
                            {repo.shortTagline}
                          </p>
                        </div>
                        <span className="shrink-0 font-mono text-[11px] text-[var(--text-muted)]">
                          {repo.name}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {repo.description}
                      </p>

                      {/* Animated Live Language Distribution Bar */}
                      {repo.languages.length > 0 && (
                        <div className="mt-4">
                          <motion.div
                            initial={{ scaleX: 0 }}
                            whileInView={{ scaleX: 1 }}
                            viewport={{ once: true, amount: 0.5 }}
                            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                            className="flex h-1.5 w-full origin-left gap-0.5 overflow-hidden rounded-full bg-slate-300/40 dark:bg-white/10"
                          >
                            {repo.languages.map((lang) => (
                              <span
                                key={lang.name}
                                title={`${lang.name}: ${lang.pct}%`}
                                style={{
                                  width: `${Math.max(lang.pct, 1.2)}%`,
                                  backgroundColor: LANGUAGE_COLORS[lang.name] || '#64748b',
                                }}
                                className="h-full rounded-full"
                              />
                            ))}
                          </motion.div>
                          <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] text-[var(--text-muted)]">
                            {repo.languages.slice(0, 4).map((lang) => (
                              <span key={lang.name} className="inline-flex items-center gap-1">
                                <span
                                  className="h-2 w-2 rounded-full"
                                  style={{
                                    backgroundColor: LANGUAGE_COLORS[lang.name] || '#64748b',
                                  }}
                                />
                                {lang.name} {lang.pct}%
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Tech Badges */}
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {repo.techBadges.slice(0, 6).map((badge) => (
                          <span
                            key={badge}
                            className="rounded-lg border border-slate-300/60 bg-slate-900/[0.04] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)] dark:border-white/8 dark:bg-white/[0.04]"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>

                      {/* Meta row: stars, forks, updated date */}
                      <div className="mb-5 mt-4 flex flex-wrap items-center gap-4 text-[11px] text-[var(--text-muted)]">
                        <span className="inline-flex items-center gap-1">
                          <Star className="h-3.5 w-3.5" /> {repo.stars} stars
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <GitFork className="h-3.5 w-3.5" /> {repo.forks} forks
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" /> Updated {formatUpdatedDate(repo.updatedAt)}
                        </span>
                      </div>

                      {/* Action Footer */}
                      <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-4 dark:border-white/8">
                        <div className="flex flex-wrap items-center gap-2">
                          <a
                            href={repo.htmlUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                          >
                            <Github className="h-3.5 w-3.5" />
                            GitHub
                          </a>

                          {repo.liveUrl && (
                            <a
                              href={repo.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="btn-glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium"
                            >
                              <ExternalLink className="h-3.5 w-3.5 text-cyan-500 dark:text-cyan-400" />
                              Live Demo
                            </a>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => setSelectedRepo(repo)}
                          className="inline-flex items-center gap-0.5 text-xs font-medium text-[var(--text-secondary)] transition hover:text-cyan-600 dark:hover:text-cyan-300"
                        >
                          Details
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Detailed Modal */}
      <ProjectModal repo={selectedRepo} onClose={() => setSelectedRepo(null)} />
    </section>
  );
}
