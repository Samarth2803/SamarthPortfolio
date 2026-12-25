import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

function AnimatedCounter({ value, suffix = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView || typeof value !== 'number' || value <= 0) {
      if (typeof value === 'number') setDisplay(value);
      return;
    }

    const duration = 850;
    const start = performance.now();
    let raf;

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * value));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

const MARQUEE_ITEMS = [
  'Python',
  'JavaScript',
  'React.js',
  'FastAPI',
  'Node.js',
  'Express.js',
  'PostgreSQL',
  'SQLite',
  'MongoDB',
  'SQL',
  'Cybersecurity',
  'Threat Detection',
  'Machine Learning',
  'MediaPipe',
  'OpenCV',
  'scikit-learn',
  'Git & GitHub',
];

export default function ImpactStrip({ repoCount }) {
  const stats = [
    {
      label: 'Live Public Repos',
      value: repoCount > 0 ? <AnimatedCounter value={repoCount} /> : '—',
      sub: 'Synced via GitHub API',
    },
    {
      label: 'Skill Domains',
      value: <AnimatedCounter value={7} />,
      sub: 'Programming · Sec · AI · Web',
    },
    {
      label: 'Current Role',
      value: 'Walstar Media',
      sub: 'Cybersecurity Intern',
    },
    {
      label: 'Bilingual AI Built',
      value: 'EN · मराठी',
      sub: 'SignBridge CV Studio',
    },
  ];

  return (
    <div className="relative z-10 px-4 pb-8 sm:px-6">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Glass Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card grid grid-cols-2 divide-slate-200/60 overflow-hidden rounded-3xl dark:divide-white/[0.06] md:grid-cols-4 md:divide-x"
        >
          {stats.map((stat, idx) => (
            <div
              key={stat.label}
              className={`p-5 sm:p-6 ${idx < 2 ? 'border-b border-slate-200/60 dark:border-white/[0.06] md:border-b-0' : ''} ${
                idx % 2 === 0 ? 'border-r border-slate-200/60 dark:border-white/[0.06] md:border-r-0' : ''
              }`}
            >
              <div className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl">
                {stat.value}
              </div>
              <div className="mt-1 text-xs font-medium text-cyan-600 dark:text-cyan-400">
                {stat.label}
              </div>
              <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">{stat.sub}</div>
            </div>
          ))}
        </motion.div>

        {/* Infinite Smooth Tech Marquee (pauses on hover) */}
        <div
          className="marquee-mask relative overflow-hidden rounded-2xl border border-slate-200/60 bg-white/30 py-3 backdrop-blur-md dark:border-white/[0.06] dark:bg-white/[0.02]"
          aria-label="Technologies marquee"
        >
          <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
              <span
                key={`${item}-${i}`}
                className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[var(--text-secondary)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500" />
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
