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
import TiltCard from './TiltCard';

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

  const filterOptions = [
    { id: 'all', title: 'All Categories' },
    ...SKILL_CATEGORIES.map((c) => ({ id: c.id, title: c.title })),
  ];

  return (
    <section id="skills" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-10 max-w-xl"
        >
          <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
            02 · Technical Skills
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Skills &amp; <span className="gradient-text">core stack</span>.
          </h2>
          <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
            Organized by domain — featuring technologies I actively use and can demonstrate in code.
          </p>
        </motion.div>

        {/* Liquid-glide Shared Layout Filter Pills */}
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter technical skills"
        >
          {filterOptions.map((opt) => {
            const isActive = selectedId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelectedId(opt.id)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'glass-card text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="btn-gradient absolute inset-0 -z-10 rounded-full"
                  />
                )}
                {opt.title}
              </button>
            );
          })}
        </div>

        {/* 3D Tilt Skill Cards Grid */}
        <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => {
              const Icon = ICON_MAP[category.icon] || Code2;
              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.35, delay: idx * 0.03 }}
                >
                  <TiltCard
                    maxTilt={5.5}
                    className="glass-card glass-card-interactive group flex h-full flex-col rounded-3xl p-6"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-2xl border bg-gradient-to-br transition-transform duration-300 group-hover:scale-110 ${category.accent} ${category.iconColor}`}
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
                        <motion.span
                          key={skill}
                          whileHover={{ y: -2, scale: 1.04 }}
                          className="rounded-xl border border-slate-300/60 bg-slate-900/[0.04] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-cyan-400/55 hover:bg-cyan-500/12 dark:border-white/10 dark:bg-white/[0.04]"
                        >
                          {skill}
                        </motion.span>
                      ))}
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
