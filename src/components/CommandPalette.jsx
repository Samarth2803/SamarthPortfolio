import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Home,
  User,
  Code2,
  Briefcase,
  FolderGit2,
  GraduationCap,
  Award,
  FileText,
  Mail,
  Sun,
  Moon,
  Github,
  Copy,
  ExternalLink,
  CornerDownLeft,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

/**
 * Interactive Ctrl/Cmd+K Command Palette for power users & recruiters.
 */
export default function CommandPalette({
  open,
  onClose,
  repos = [],
  isDark,
  toggleTheme,
  onNotify,
}) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  const items = useMemo(() => {
    const nav = [
      { id: 'home', label: 'Go to Home', group: 'Navigate', icon: Home, href: '#home' },
      { id: 'about', label: 'Go to About Me', group: 'Navigate', icon: User, href: '#about' },
      { id: 'skills', label: 'Go to Technical Skills', group: 'Navigate', icon: Code2, href: '#skills' },
      { id: 'experience', label: 'Go to Experience', group: 'Navigate', icon: Briefcase, href: '#experience' },
      { id: 'projects', label: 'Go to Projects', group: 'Navigate', icon: FolderGit2, href: '#projects' },
      { id: 'education', label: 'Go to Education', group: 'Navigate', icon: GraduationCap, href: '#education' },
      { id: 'certificates', label: 'Go to Certificates', group: 'Navigate', icon: Award, href: '#certificates' },
      { id: 'resume', label: 'Go to Resume', group: 'Navigate', icon: FileText, href: '#resume' },
      { id: 'contact', label: 'Go to Contact', group: 'Navigate', icon: Mail, href: '#contact' },
    ];

    const actions = [
      {
        id: 'theme',
        label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
        group: 'Actions',
        icon: isDark ? Sun : Moon,
        run: () => {
          toggleTheme();
          onNotify?.(isDark ? 'Switched to Light Mode' : 'Switched to Dark Mode');
        },
      },
      {
        id: 'copy-gh',
        label: 'Copy GitHub Profile URL',
        group: 'Actions',
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.githubUrl);
            onNotify?.('Copied github.com/Samarth2803');
          } catch {
            onNotify?.(PROFILE.githubUrl);
          }
        },
      },
      {
        id: 'open-gh',
        label: 'Open GitHub Profile',
        group: 'Actions',
        icon: Github,
        external: PROFILE.githubUrl,
      },
      {
        id: 'open-linkedin',
        label: 'Open LinkedIn Profile',
        group: 'Actions',
        icon: ExternalLink,
        external: PROFILE.linkedinUrl,
      },
      {
        id: 'copy-email',
        label: `Copy Email (${PROFILE.email})`,
        group: 'Actions',
        icon: Copy,
        run: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
            onNotify?.(`Copied ${PROFILE.email}`);
          } catch {
            onNotify?.(PROFILE.email);
          }
        },
      },
    ];

    const projectItems = repos.map((repo) => ({
      id: `repo-${repo.id}`,
      label: repo.displayTitle,
      hint: repo.shortTagline,
      group: 'GitHub Projects',
      icon: ExternalLink,
      external: repo.htmlUrl,
    }));

    return [...nav, ...actions, ...projectItems];
  }, [repos, isDark, toggleTheme, onNotify]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const executeItem = (item) => {
    if (!item) return;
    if (item.href) {
      const el = document.querySelector(item.href);
      el?.scrollIntoView({ behavior: 'smooth' });
    } else if (item.external) {
      window.open(item.external, '_blank', 'noopener,noreferrer');
    } else if (item.run) {
      item.run();
    }
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        executeItem(filtered[activeIndex]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  const groups = useMemo(() => {
    const map = new Map();
    filtered.forEach((item, globalIdx) => {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group).push({ ...item, globalIdx });
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-[180] flex items-start justify-center bg-slate-950/70 px-4 pt-[12vh] backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card-strong w-full max-w-xl overflow-hidden rounded-3xl shadow-2xl"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-slate-200/70 px-5 py-4 dark:border-white/10">
              <Search className="h-4 w-4 shrink-0 text-cyan-500 dark:text-cyan-400" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to section, search projects, or run an action..."
                className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <kbd className="hidden rounded-lg border border-slate-300/60 bg-slate-900/5 px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)] dark:border-white/10 dark:bg-white/5 sm:inline">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2.5">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-[var(--text-muted)]">
                  No matching commands or projects found.
                </div>
              ) : (
                groups.map(([groupName, groupItems]) => (
                  <div key={groupName} className="mb-2 last:mb-0">
                    <div className="px-3 pb-1.5 pt-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      {groupName}
                    </div>
                    {groupItems.map((item) => {
                      const Icon = item.icon;
                      const isActive = item.globalIdx === activeIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setActiveIndex(item.globalIdx)}
                          onClick={() => executeItem(item)}
                          className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm transition ${
                            isActive
                              ? 'bg-gradient-to-r from-cyan-500/18 via-indigo-500/18 to-purple-500/18 text-[var(--text-primary)]'
                              : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                          }`}
                        >
                          <div className="flex min-w-0 items-center gap-3">
                            <Icon
                              className={`h-4 w-4 shrink-0 ${
                                isActive ? 'text-cyan-500 dark:text-cyan-300' : 'text-[var(--text-muted)]'
                              }`}
                            />
                            <div className="min-w-0">
                              <div className="truncate font-medium">{item.label}</div>
                              {item.hint && (
                                <div className="truncate text-[11px] text-[var(--text-muted)]">
                                  {item.hint}
                                </div>
                              )}
                            </div>
                          </div>
                          {isActive && (
                            <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-cyan-500 dark:text-cyan-300" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t border-slate-200/70 px-5 py-2.5 font-mono text-[10px] text-[var(--text-muted)] dark:border-white/10">
              <div className="flex items-center gap-3">
                <span>↑↓ Navigate</span>
                <span>↵ Select</span>
              </div>
              <span>⌘K / Ctrl+K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
