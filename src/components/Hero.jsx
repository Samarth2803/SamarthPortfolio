import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowRight,
  ChevronDown,
  Cpu,
  Download,
  Github,
  Linkedin,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import TiltCard from './TiltCard';
import MagneticButton from './MagneticButton';

/**
 * Minimal smooth typing role rotator.
 */
function TypingRole({ roles }) {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setDisplayed(roles[0]);
      return;
    }

    const current = roles[roleIdx];
    const delay = deleting ? 38 : displayed === current ? 1850 : 68;

    const timer = setTimeout(() => {
      if (!deleting) {
        if (displayed.length < current.length) {
          setDisplayed(current.slice(0, displayed.length + 1));
        } else {
          setDeleting(true);
        }
      } else {
        if (displayed.length > 0) {
          setDisplayed(current.slice(0, displayed.length - 1));
        } else {
          setDeleting(false);
          setRoleIdx((i) => (i + 1) % roles.length);
        }
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [displayed, deleting, roleIdx, roles]);

  return (
    <span className="inline-flex min-h-[1.6em] items-center font-display text-xl font-medium sm:text-2xl">
      <span className="gradient-text">{displayed}</span>
      <span
        className="ml-1 inline-block h-[1.1em] w-[2.5px] animate-pulse rounded-full bg-cyan-400"
        aria-hidden="true"
      />
    </span>
  );
}

const wordContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
};

const wordItem = {
  hidden: { opacity: 0, y: 26, filter: 'blur(6px)' },
  show: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero({ repoCount }) {
  const [avatarFailed, setAvatarFailed] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle depth parallax on scroll
  const cardY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const cueOpacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);
  const floatBadgeA = useTransform(scrollYProgress, [0, 1], [0, -34]);
  const floatBadgeB = useTransform(scrollYProgress, [0, 1], [0, 42]);

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative flex min-h-screen flex-col justify-center px-4 pb-16 pt-28 sm:px-6 sm:pt-32"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy */}
        <motion.div style={{ y: copyY }} className="lg:col-span-7">
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-700 backdrop-blur-md dark:text-emerald-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Cybersecurity Intern at Walstar Media
          </motion.div>

          {/* Staggered Kinetic Headline */}
          <motion.h1
            variants={wordContainer}
            initial="hidden"
            animate="show"
            className="font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl"
          >
            <motion.span variants={wordItem} className="mr-3 inline-block text-[var(--text-primary)]">
              Hi,
            </motion.span>
            <motion.span variants={wordItem} className="mr-3 inline-block text-[var(--text-primary)]">
              I&apos;m
            </motion.span>
            <br className="hidden sm:block" />
            <motion.span variants={wordItem} className="mr-3 inline-block gradient-text-hero">
              Samarth
            </motion.span>
            <motion.span variants={wordItem} className="inline-block gradient-text-hero">
              Powar
            </motion.span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-4"
          >
            <TypingRole roles={PROFILE.typingRoles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg"
          >
            {PROFILE.bio}
          </motion.p>

          {/* Magnetic Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.54 }}
            className="mt-8 flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton>
              <a
                href="#projects"
                className="btn-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                View Projects
                <ArrowRight className="h-4 w-4" />
              </a>
            </MagneticButton>

            <MagneticButton strength={0.18}>
              <a
                href="#resume"
                className="btn-glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
              >
                <Download className="h-4 w-4 text-cyan-500 dark:text-cyan-400" />
                Download Resume
              </a>
            </MagneticButton>
          </motion.div>

          {/* Social Row */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.64 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="glass-card glass-card-interactive inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <Github className="h-4 w-4 text-cyan-500 dark:text-cyan-400" />
              GitHub
            </a>

            {PROFILE.linkedinUrl ? (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="glass-card glass-card-interactive inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <Linkedin className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                LinkedIn
              </a>
            ) : (
              <a
                href="#contact"
                title="Add your LinkedIn URL in src/data/portfolioData.js"
                className="glass-card glass-card-interactive inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                <Linkedin className="h-4 w-4 text-blue-500 dark:text-blue-400" />
                LinkedIn (Add URL)
              </a>
            )}

            <span className="inline-flex items-center gap-1.5 px-2 text-xs text-[var(--text-muted)]">
              <MapPin className="h-3.5 w-3.5" />
              {PROFILE.location}
            </span>
          </motion.div>
        </motion.div>

        {/* Right 3D Tilt Profile Card */}
        <motion.div
          style={{ y: cardY }}
          initial={{ opacity: 0, scale: 0.92, y: 24 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center lg:col-span-5 lg:justify-end"
        >
          {/* Floating parallax micro-chips */}
          <motion.div
            style={{ y: floatBadgeA }}
            className="glass-card-strong pointer-events-none absolute -left-3 top-10 z-20 hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium text-[var(--text-primary)] shadow-xl lg:flex"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
            Threat Detection
          </motion.div>

          <motion.div
            style={{ y: floatBadgeB }}
            className="glass-card-strong pointer-events-none absolute -right-2 bottom-20 z-20 hidden items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium text-[var(--text-primary)] shadow-xl lg:flex"
          >
            <Cpu className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
            AI &amp; Python
          </motion.div>

          <TiltCard
            maxTilt={7}
            spotlightColor="rgba(129, 140, 248, 0.2)"
            className="glass-card w-full max-w-sm rounded-[2rem] p-6 sm:p-7"
          >
            {/* Subtle top glow */}
            <div className="pointer-events-none absolute -top-12 left-1/2 h-28 w-52 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/35 via-indigo-500/35 to-purple-500/35 blur-3xl" />

            {/* Profile Photo with Animated Glowing Gradient Border */}
            <div className="relative mx-auto w-fit" style={{ transform: 'translateZ(26px)' }}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-1 rounded-[1.8rem] bg-gradient-to-tr from-cyan-400 via-indigo-500 to-purple-500 opacity-85 blur-[2px]"
                aria-hidden="true"
              />
              <div className="relative h-40 w-40 overflow-hidden rounded-[1.6rem] bg-slate-900 p-1 sm:h-48 sm:w-48">
                {!avatarFailed ? (
                  <img
                    src={PROFILE.avatarUrl}
                    alt={`${PROFILE.fullName} profile photo`}
                    onError={() => setAvatarFailed(true)}
                    className="h-full w-full rounded-[1.35rem] object-cover"
                    loading="eager"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center rounded-[1.35rem] bg-gradient-to-br from-slate-800 via-indigo-950 to-purple-950 font-display text-4xl font-bold text-cyan-300">
                    {PROFILE.initials}
                  </div>
                )}
              </div>

              {/* Floating badge */}
              <div className="glass-card-strong absolute -bottom-3 -right-4 flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-medium text-[var(--text-primary)] shadow-lg">
                <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
                Sec · Dev · AI
              </div>
            </div>

            <div className="mt-7 text-center" style={{ transform: 'translateZ(18px)' }}>
              <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                {PROFILE.fullName}
              </h2>
              <p className="mt-1 font-mono text-xs text-cyan-600 dark:text-cyan-400">
                @{PROFILE.githubUsername}
              </p>
            </div>

            {/* Clean Real Metrics */}
            <div className="mt-6 grid grid-cols-2 gap-3" style={{ transform: 'translateZ(14px)' }}>
              <div className="rounded-2xl border border-slate-200/70 bg-white/50 p-3.5 text-center dark:border-white/8 dark:bg-white/[0.03]">
                <div className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {repoCount > 0 ? repoCount : '—'}
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">Public Repos</div>
              </div>
              <div className="rounded-2xl border border-slate-200/70 bg-white/50 p-3.5 text-center dark:border-white/8 dark:bg-white/[0.03]">
                <div className="flex items-center justify-center gap-1 font-display text-sm font-bold leading-7 text-[var(--text-primary)]">
                  <Sparkles className="h-3.5 w-3.5 text-purple-500 dark:text-purple-400" />
                  B.Tech CSE
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">Engineering</div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap justify-center gap-1.5">
              {['Cybersecurity', 'Python', 'SQL', 'AI', 'React'].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-slate-300/60 bg-slate-900/5 px-2.5 py-1 font-mono text-[11px] text-[var(--text-secondary)] dark:border-white/10 dark:bg-white/[0.04]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </TiltCard>
        </motion.div>
      </div>

      {/* Subtle animated scroll cue */}
      <motion.a
        href="#about"
        style={{ opacity: cueOpacity }}
        aria-label="Scroll to About section"
        className="mx-auto mt-12 flex flex-col items-center gap-1 text-[11px] font-mono uppercase tracking-[0.2em] text-[var(--text-muted)] transition hover:text-cyan-500 lg:mt-14"
      >
        <span>Scroll</span>
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.a>
    </section>
  );
}
