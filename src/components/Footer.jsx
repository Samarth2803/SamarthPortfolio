import { Github, Linkedin, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-slate-200/70 px-4 py-10 dark:border-white/[0.06] sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">
        <div className="text-center sm:text-left">
          <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
            {PROFILE.fullName}
          </div>
          <div className="mt-0.5 text-xs text-[var(--text-muted)]">
            © {year} · Built with React, Vite, Tailwind CSS &amp; Framer Motion
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/60 bg-slate-900/5 text-[var(--text-secondary)] transition hover:border-cyan-400/50 hover:text-cyan-500 dark:border-white/10 dark:bg-white/5 dark:hover:text-cyan-300"
          >
            <Github className="h-4 w-4" />
          </a>

          {PROFILE.linkedinUrl && (
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/60 bg-slate-900/5 text-[var(--text-secondary)] transition hover:border-blue-400/50 hover:text-blue-500 dark:border-white/10 dark:bg-white/5 dark:hover:text-blue-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          )}

          {PROFILE.email && (
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/60 bg-slate-900/5 text-[var(--text-secondary)] transition hover:border-purple-400/50 hover:text-purple-500 dark:border-white/10 dark:bg-white/5 dark:hover:text-purple-300"
            >
              <Mail className="h-4 w-4" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
