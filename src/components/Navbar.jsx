import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sun, Moon, Github, Search } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certificates', label: 'Certificates' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({ activeSection, isDark, toggleTheme, onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <header className="pointer-events-none fixed left-0 right-0 top-4 z-50 px-4 sm:px-6">
        <nav
          aria-label="Primary Navigation"
          className={`pointer-events-auto mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 rounded-full px-3 sm:px-4 transition-all duration-300 ${
            scrolled
              ? 'glass-card-strong shadow-lg'
              : 'glass-card'
          }`}
        >
          {/* Brand */}
          <a
            href="#home"
            className="flex shrink-0 items-center gap-2.5 pl-1 font-display text-sm font-semibold tracking-tight sm:text-base"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/25 via-indigo-500/25 to-purple-500/25 border border-cyan-400/35 font-mono text-xs font-bold text-cyan-500 dark:text-cyan-300">
              {PROFILE.initials}
            </span>
            <span className="text-[var(--text-primary)]">{PROFILE.shortName}</span>
          </a>

          {/* Desktop Links */}
          <ul className="hidden items-center gap-0.5 lg:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={`relative block rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                      isActive
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-cyan-500/18 via-indigo-500/18 to-purple-500/18 border border-cyan-400/30"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Actions */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette (Ctrl+K)"
              title="Command Palette (Ctrl+K / ⌘K)"
              className="hidden h-9 items-center gap-2 rounded-full border border-slate-300/60 bg-slate-900/5 px-3 text-xs font-medium text-[var(--text-secondary)] transition hover:border-cyan-400/50 hover:text-[var(--text-primary)] dark:border-white/10 dark:bg-white/5 sm:inline-flex"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">Search</span>
              <kbd className="rounded border border-slate-300/70 bg-white/60 px-1.5 py-0.5 font-mono text-[10px] leading-none text-[var(--text-muted)] dark:border-white/10 dark:bg-white/5">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/60 bg-slate-900/5 text-slate-700 transition hover:border-cyan-400/50 hover:text-cyan-600 dark:border-white/10 dark:bg-white/5 dark:text-slate-200 dark:hover:text-cyan-300"
            >
              <AnimatePresence mode="wait" initial={false}>
                {isDark ? (
                  <motion.span
                    key="sun"
                    initial={{ rotate: -60, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: 60, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Sun className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="moon"
                    initial={{ rotate: 60, opacity: 0, scale: 0.6 }}
                    animate={{ rotate: 0, opacity: 1, scale: 1 }}
                    exit={{ rotate: -60, opacity: 0, scale: 0.6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <Moon className="h-4 w-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1.5 rounded-full border border-slate-300/60 bg-slate-900/5 px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-cyan-400/50 hover:bg-cyan-500/10 dark:border-white/10 dark:bg-white/5 sm:inline-flex"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/60 bg-slate-900/5 text-[var(--text-primary)] dark:border-white/10 dark:bg-white/5 lg:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="glass-card-strong fixed left-4 right-4 top-20 z-40 rounded-3xl p-4 shadow-2xl lg:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-xl px-4 py-2.5 text-sm font-medium transition ${
                        isActive
                          ? 'bg-gradient-to-r from-cyan-500/15 via-indigo-500/15 to-purple-500/15 text-cyan-600 dark:text-cyan-300 border border-cyan-400/25'
                          : 'text-[var(--text-secondary)] hover:bg-white/10 hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li className="mt-2 pt-2 border-t border-slate-300/40 dark:border-white/10">
                <a
                  href="#resume"
                  onClick={() => setMobileOpen(false)}
                  className="btn-gradient flex w-full items-center justify-center rounded-xl py-2.5 text-sm font-semibold"
                >
                  Resume &amp; Preview
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
