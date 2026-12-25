import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Github, ExternalLink, Star, GitFork, Clock, CheckCircle2 } from 'lucide-react';
import { formatUpdatedDate, LANGUAGE_COLORS } from '../utils/repoHelpers';

export default function ProjectModal({ repo, onClose }) {
  useEffect(() => {
    if (!repo) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [repo, onClose]);

  return (
    <AnimatePresence>
      {repo && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card-strong relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {repo.categories.map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-cyan-600 dark:text-cyan-300"
                    >
                      {cat}
                    </span>
                  ))}
                </div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-[var(--text-primary)]"
                >
                  {repo.displayTitle}
                </h3>
                <p className="mt-1 text-sm font-medium text-cyan-600 dark:text-cyan-400">
                  {repo.shortTagline}
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-300/60 bg-slate-900/5 text-[var(--text-secondary)] transition hover:text-[var(--text-primary)] dark:border-white/10 dark:bg-white/5"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[var(--text-muted)]">
              <span className="inline-flex items-center gap-1">
                <Star className="h-3.5 w-3.5 text-amber-400" /> {repo.stars} stars
              </span>
              <span className="inline-flex items-center gap-1">
                <GitFork className="h-3.5 w-3.5" /> {repo.forks} forks
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" /> Updated {formatUpdatedDate(repo.updatedAt)}
              </span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
              {repo.description}
            </p>

            {repo.highlights?.length > 0 && (
              <div className="mt-6">
                <h4 className="mb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Engineering Highlights
                </h4>
                <ul className="space-y-2.5">
                  {repo.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[var(--text-primary)]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {repo.languages?.length > 0 && (
              <div className="mt-6">
                <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                  Live Repository Languages
                </h4>
                <div className="flex h-2 w-full gap-0.5 overflow-hidden rounded-full bg-slate-300/30 dark:bg-white/10">
                  {repo.languages.map((lang) => (
                    <span
                      key={lang.name}
                      style={{
                        width: `${Math.max(lang.pct, 1.2)}%`,
                        backgroundColor: LANGUAGE_COLORS[lang.name] || '#64748b',
                      }}
                      className="h-full rounded-full"
                    />
                  ))}
                </div>
                <div className="mt-2.5 flex flex-wrap gap-3 font-mono text-[11px] text-[var(--text-secondary)]">
                  {repo.languages.map((lang) => (
                    <span key={lang.name} className="inline-flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: LANGUAGE_COLORS[lang.name] || '#64748b' }}
                      />
                      {lang.name} ({lang.pct}%)
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-6">
              <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-2">
                {repo.techBadges.map((t) => (
                  <span
                    key={t}
                    className="rounded-xl border border-slate-300/60 bg-slate-900/5 px-3 py-1 font-mono text-xs text-[var(--text-primary)] dark:border-white/10 dark:bg-white/5"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-slate-200/70 pt-5 dark:border-white/10">
              <button
                type="button"
                onClick={onClose}
                className="btn-glass rounded-full px-5 py-2.5 text-xs font-medium"
              >
                Close
              </button>
              {repo.liveUrl && (
                <a
                  href={repo.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Live Demo
                </a>
              )}
              <a
                href={repo.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold"
              >
                <Github className="h-3.5 w-3.5" />
                Open on GitHub
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
