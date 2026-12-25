import { motion } from 'framer-motion';
import { Code2, ShieldCheck, Cpu } from 'lucide-react';
import { ABOUT_HIGHLIGHTS } from '../data/portfolioData';
import TiltCard from './TiltCard';
import InteractiveTerminal from './InteractiveTerminal';

const ICONS = {
  fullstack: Code2,
  security: ShieldCheck,
  'ai-data': Cpu,
};

const ACCENTS = {
  cyan: 'from-cyan-500/20 to-blue-500/20 border-cyan-400/30 text-cyan-500 dark:text-cyan-400',
  purple: 'from-purple-500/20 to-indigo-500/20 border-purple-400/30 text-purple-500 dark:text-purple-400',
  blue: 'from-blue-500/20 to-cyan-500/20 border-blue-400/30 text-blue-500 dark:text-blue-400',
};

export default function About({ repos = [], onToggleTheme, isDark }) {
  return (
    <section id="about" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl"
        >
          <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
            01 · About Me
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Crafting thoughtful software with a{' '}
            <span className="gradient-text">security-first</span> mindset.
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Narrative Card */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7"
          >
            <TiltCard
              maxTilt={3}
              className="glass-card glass-card-interactive h-full rounded-3xl p-7 sm:p-9"
            >
              <p className="text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
                I&apos;m <strong className="font-semibold text-[var(--text-primary)]">Samarth Suresh Powar</strong>, a{' '}
                <strong className="font-semibold text-[var(--text-primary)]">B.Tech Computer Science Engineering student</strong>{' '}
                and currently a <strong className="font-semibold text-[var(--text-primary)]">Cybersecurity Intern at Walstar Media</strong>.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
                I focus on <strong className="font-semibold text-[var(--text-primary)]">secure software development</strong> — combining
                modern full-stack web engineering with defensive security thinking, structured SQL databases, and Python automation.
              </p>
              <p className="mt-4 text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
                I have a strong passion for learning new technologies and turning ideas into{' '}
                <strong className="font-semibold text-[var(--text-primary)]">real-world projects</strong> — from threat-detection log
                analyzers and real-time bilingual computer vision apps to full-stack management platforms and ML-assisted valuation tools.
              </p>

              <div className="mt-7 flex flex-wrap gap-2.5 border-t border-slate-200/70 pt-6 dark:border-white/8">
                {[
                  'Secure Software Development',
                  'Continuous Learner',
                  'Real-World Builder',
                  'Kolhapur, India',
                ].map((pill) => (
                  <span
                    key={pill}
                    className="rounded-full border border-slate-300/60 bg-slate-900/5 px-3.5 py-1.5 text-xs font-medium text-[var(--text-primary)] dark:border-white/10 dark:bg-white/[0.04]"
                  >
                    {pill}
                  </span>
                ))}
              </div>
            </TiltCard>
          </motion.div>

          {/* Pillars Stack */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {ABOUT_HIGHLIGHTS.map((item, idx) => {
              const Icon = ICONS[item.id] || Code2;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                >
                  <TiltCard
                    maxTilt={4.5}
                    className="glass-card glass-card-interactive flex items-start gap-4 rounded-2xl p-5"
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border bg-gradient-to-br ${ACCENTS[item.accent]}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {item.description}
                      </p>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Interactive Console */}
        <InteractiveTerminal repos={repos} onToggleTheme={onToggleTheme} isDark={isDark} />
      </div>
    </section>
  );
}
