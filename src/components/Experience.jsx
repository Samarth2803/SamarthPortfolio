import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ShieldCheck, MapPin, Calendar, CheckCircle2, Briefcase } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function Experience() {
  const railRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 80%', 'end 60%'],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="experience" aria-labelledby="experience-heading" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl"
        >
          <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
            03 · Experience
          </span>
          <h2
            id="experience-heading"
            className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl"
          >
            Hands-on <span className="gradient-text">industry experience</span>.
          </h2>
          <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
            Focused on practical security learning and responsible software practices — editable descriptions maintained in{' '}
            <code className="rounded bg-slate-900/10 px-1.5 py-0.5 font-mono text-xs dark:bg-white/10">
              src/data/portfolioData.js
            </code>
            .
          </p>
        </motion.div>

        <div ref={railRef} className="relative">
          {/* Background rail */}
          <div
            className="absolute bottom-4 left-[11px] top-4 w-[2px] rounded-full bg-slate-300/35 dark:bg-white/10 sm:left-[13px]"
            aria-hidden="true"
          />
          {/* Scroll-linked animated beam */}
          <motion.div
            style={{ scaleY }}
            className="absolute bottom-4 left-[11px] top-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-cyan-400 via-indigo-500 to-purple-500 shadow-[0_0_12px_rgba(56,189,248,0.6)] sm:left-[13px]"
            aria-hidden="true"
          />

          <ol aria-label="Professional experience" className="space-y-6 pl-7 sm:pl-9">
            {EXPERIENCE_ITEMS.map((item, idx) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, x: -18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Glowing Node */}
                <motion.span
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.15 }}
                  className="absolute -left-[25px] top-9 flex h-5 w-5 items-center justify-center rounded-full border-2 border-cyan-400 bg-[var(--bg-base)] shadow-[0_0_18px_rgba(56,189,248,0.75)] sm:-left-[31px]"
                  aria-hidden="true"
                >
                  <span className="h-2 w-2 animate-pulse rounded-full bg-cyan-400" />
                </motion.span>

                <TiltCard maxTilt={2.5} className="glass-card glass-card-interactive rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/30 bg-gradient-to-br from-emerald-400/20 to-cyan-500/20 text-emerald-500 dark:text-emerald-400">
                        <ShieldCheck className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                          {item.role}
                        </h3>
                        <p className="mt-0.5 text-sm font-semibold text-cyan-600 dark:text-cyan-400">
                          {item.organization}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 text-xs text-[var(--text-secondary)]">
                      {item.type && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-medium text-emerald-700 dark:text-emerald-300">
                          <Briefcase className="h-3.5 w-3.5" />
                          {item.type}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300/60 bg-slate-900/5 px-3 py-1 dark:border-white/10 dark:bg-white/[0.04]">
                        <Calendar className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
                        {item.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300/60 bg-slate-900/5 px-3 py-1 dark:border-white/10 dark:bg-white/[0.04]">
                        <MapPin className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                    {item.summary}
                  </p>

                  <ul className="mt-5 grid gap-2.5 sm:grid-cols-2">
                    {item.responsibilities.map((point, pIdx) => (
                      <motion.li
                        key={point}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.4, delay: pIdx * 0.05 }}
                        className="flex items-start gap-2.5 rounded-xl border border-slate-200/70 bg-white/40 px-3.5 py-2.5 text-xs leading-relaxed text-[var(--text-primary)] dark:border-white/[0.06] dark:bg-white/[0.025] sm:text-[13px]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" />
                        <span>{point}</span>
                      </motion.li>
                    ))}
                  </ul>
                </TiltCard>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
