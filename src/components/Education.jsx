import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GraduationCap, Calendar, MapPin, BookOpen } from 'lucide-react';
import { EDUCATION_ITEMS } from '../data/portfolioData';
import TiltCard from './TiltCard';

export default function Education() {
  const railRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: railRef,
    offset: ['start 80%', 'end 60%'],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="education" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl"
        >
          <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
            05 · Education
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Academic <span className="gradient-text">foundation</span>.
          </h2>
          <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
            Replace the bracketed institution and period placeholders inside{' '}
            <code className="rounded bg-slate-900/10 px-1.5 py-0.5 font-mono text-xs dark:bg-white/10">
              src/data/portfolioData.js
            </code>{' '}
            with your exact college details.
          </p>
        </motion.div>

        <div ref={railRef} className="relative space-y-6 pl-7 sm:pl-9">
          <div
            className="absolute bottom-4 left-[11px] top-4 w-[2px] rounded-full bg-slate-300/35 dark:bg-white/10 sm:left-[13px]"
            aria-hidden="true"
          />
          <motion.div
            style={{ scaleY }}
            className="absolute bottom-4 left-[11px] top-4 w-[2px] origin-top rounded-full bg-gradient-to-b from-purple-500 via-indigo-500 to-cyan-400 shadow-[0_0_12px_rgba(168,85,247,0.6)] sm:left-[13px]"
            aria-hidden="true"
          />

          {EDUCATION_ITEMS.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="relative"
            >
              <motion.span
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 320, damping: 20, delay: 0.15 }}
                className="absolute -left-[25px] top-9 flex h-5 w-5 items-center justify-center rounded-full border-2 border-purple-400 bg-[var(--bg-base)] shadow-[0_0_18px_rgba(168,85,247,0.75)] sm:-left-[31px]"
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-purple-400" />
              </motion.span>

              <TiltCard maxTilt={2.5} className="glass-card glass-card-interactive rounded-3xl p-6 sm:p-8">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-purple-400/30 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 text-purple-500 dark:text-purple-400">
                      <GraduationCap className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
                        {edu.degree}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-indigo-600 dark:text-indigo-300">
                        {edu.institution}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300/60 bg-slate-900/5 px-3 py-1 dark:border-white/10 dark:bg-white/[0.04]">
                      <Calendar className="h-3.5 w-3.5 text-cyan-500 dark:text-cyan-400" />
                      {edu.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-300/60 bg-slate-900/5 px-3 py-1 dark:border-white/10 dark:bg-white/[0.04]">
                      <MapPin className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
                      {edu.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {edu.focus.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                    >
                      <BookOpen className="mt-1 h-4 w-4 shrink-0 text-indigo-500 dark:text-indigo-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
