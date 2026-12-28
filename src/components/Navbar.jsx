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

function ThemeSegmentedToggle({ isDark, setTheme, compact = false }) {
  return (
    <div
      role="group"
      aria-label="Theme switcher"
      className={`relative inline-flex items-center rounded-full border border-slate-300/70 bg-slate-900/5 p-0.5 dark:border-white/10 dark:bg-white/[0.06] ${
        compact ? 'h-9' : 'h-10 w-full'
      }`}
    >
      <button
        type="button"
        onClick={() => setTheme('dark')}
        aria-pressed={isDark}
        aria-label="Dark theme"
        className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full text-xs font-medium transition-colors ${
          compact ? 'h-8 px-2.5' : 'h-9 flex-1 px-3'
        } ${
          isDark
            ? 'text-white'
            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white'
        }`}
      >
        {isDark && (
          <motion.span
            layoutId={compact ? 'theme-pill-desktop' : 'theme-pill-mobile'}
            transition={{ type: 'spring', stiffness: 460, damping: 34 }}
            className="absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-500 shadow-sm"
          />
        )}
        <Moon className="h-3.5 w-3.5" />
        <span className={compact ? 'hidden xl:inline' : ''}>Dark</span>
      </button>

      <button
        type="button"
        onClick={() => setTheme('light')}
        aria-pressed={!isDark}
        aria-label="White (light) theme"
        className={`relative z-10 inline-flex items-center justify-center gap-1.5 rounded-full text-xs font-medium transition-colors ${
          compact ? 'h-8 px-2.5' : 'h-9 flex-1 px-3'
        } ${
          !isDark
            ? 'text-slate-900'
            : 'text-slate-400 hover:text-white dark:text-slate-300'
        }`}
      >
        {!isDark && (
          <motion.span
            layoutId={compact ? 'theme-pill-desktop' : 'theme-pill-mobile'}
            transition={{ type: 'spring', stiffness: 460, damping: 34 }}
            className="absolute inset-0 -z-10 rounded-full bg-white shadow-sm ring-1 ring-slate-200"
          />
        )}
        <Sun className={`h-3.5 w-3.5 ${!isDark ? 'text-amber-500' : ''}`} />
        <span className={compact ? 'hidden xl:inline' : ''}>White</span>
      </button>
    </div>
  );
}

export default function Navbar({ activeSection, isDark, setTheme, toggleTheme, onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelectTheme = (nextTheme) => {
    if (setTheme) {
      setTheme(nextTheme);
    } else if ((nextTheme === 'dark') !== isDark) {
      toggleTheme();
    }
  };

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
          className={`pointer-events-auto mx-auto flex h-14 max-w-6xl items-center justify-between gap-2.5 rounded-full px-3 sm:px-4 transition-all duration-300 ${
            scrolled ? 'glass-card-strong shadow-lg' : 'glass-card'
          }`}
        >
          {/* Brand */}
          <a
            href="#home"
            className="flex shrink-0 items-center gap-2.5 pl-1 font-display text-sm font-semibold tracking-tight sm:text-base"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-xl border border-cyan-400/35 bg-gradient-to-br from-cyan-400/25 via-indigo-500/25 to-purple-500/25 font-mono text-xs font-bold text-cyan-600 dark:text-cyan-300">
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
                    className={`relative block rounded-full px-2.5 py-1.5 text-[12.5px] font-medium transition-colors xl:px-3 ${
                      isActive
                        ? 'text-[var(--text-primary)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                        className="absolute inset-0 -z-10 rounded-full border border-cyan-400/30 bg-gradient-to-r from-cyan-500/18 via-indigo-500/18 to-purple-500/18"
                      />
                    )}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={onOpenPalette}
              aria-label="Open command palette (Ctrl+K)"
              title="Command Palette (Ctrl+K / ⌘K)"
              className="hidden h-9 items-center gap-1.5 rounded-full border border-slate-300/60 bg-slate-900/5 px-2.5 text-xs font-medium text-[var(--text-secondary)] transition hover:border-cyan-400/50 hover:text-[var(--text-primary)] dark:border-white/10 dark:bg-white/5 sm:inline-flex"
            >
              <Search className="h-3.5 w-3.5" />
              <kbd className="rounded border border-slate-300/70 bg-white/60 px-1.5 py-0.5 font-mono text-[10px] leading-none text-[var(--text-muted)] dark:border-white/10 dark:bg-white/5">
                ⌘K
              </kbd>
            </button>

            <ThemeSegmentedToggle isDark={isDark} setTheme={handleSelectTheme} compact />

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="hidden h-9 items-center gap-1.5 rounded-full border border-slate-300/60 bg-slate-900/5 px-3 text-xs font-medium text-[var(--text-primary)] transition hover:border-cyan-400/50 hover:bg-cyan-500/10 dark:border-white/10 dark:bg-white/5 sm:inline-flex"
            >
              <Github className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">GitHub</span>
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
                          ? 'border border-cyan-400/25 bg-gradient-to-r from-cyan-500/15 via-indigo-500/15 to-purple-500/15 text-cyan-600 dark:text-cyan-300'
                          : 'text-[var(--text-secondary)] hover:bg-slate-900/5 hover:text-[var(--text-primary)] dark:hover:bg-white/10'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
              <li className="mt-2 border-t border-slate-300/40 pt-3 dark:border-white/10">
                <div className="mb-2 px-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Theme (Default: Dark)
                </div>
                <ThemeSegmentedToggle isDark={isDark} setTheme={handleSelectTheme} />
              </li>
              <li className="mt-2">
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
