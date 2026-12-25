import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Code2,
  Layout,
  Server,
  Database,
  ShieldCheck,
  BrainCircuit,
  Wrench,
} from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

const ICON_MAP = {
  Code2,
  Layout,
  Server,
  Database,
  ShieldCheck,
  BrainCircuit,
  Wrench,
};

export default function Skills() {
  const [selectedId, setSelectedId] = useState('all');

  const visibleCategories =
    selectedId === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedId);

  return (
    <section id="skills" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-xl">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
              02 · Technical Skills
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Skills &amp; <span className="gradient-text">core stack</span>.
            </h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
              Organized by domain — featuring technologies I actively use and can demonstrate in code.
            </p>
          </div>
        </motion.div>

        {/* Interactive Category Pills */}
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter technical skills"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedId === 'all'}
            onClick={() => setSelectedId('all')}
            className={`rounded-full px-4 py-2 text-xs font-medium transition ${
              selectedId === 'all'
                ? 'btn-gradient'
                : 'glass-card text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
            }`}
          >
            All Categories
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedId === cat.id}
              onClick={() => setSelectedId(cat.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition ${
                selectedId === cat.id
                  ? 'btn-gradient'
                  : 'glass-card text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Skill Cards Grid */}
        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => {
              const Icon = ICON_MAP[category.icon] || Code2;
              return (
                <motion.article
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: idx * 0.03 }}
                  whileHover={{ y: -4 }}
                  className="glass-card glass-card-interactive group flex flex-col rounded-3xl p-6"
                >
                  <div className="mb-4 flex items-center justify-between">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl border bg-gradient-to-br transition-transform duration-300 group-hover:scale-105 ${category.accent} ${category.iconColor}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-[11px] text-[var(--text-muted)]">
                      {category.skills.length} {category.skills.length === 1 ? 'skill' : 'skills'}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {category.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {category.note}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-xl border border-slate-300/60 bg-slate-900/[0.04] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition hover:border-cyan-400/50 hover:bg-cyan-500/10 dark:border-white/10 dark:bg-white/[0.04]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
