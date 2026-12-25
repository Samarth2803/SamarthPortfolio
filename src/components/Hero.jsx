import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, MapPin, ShieldCheck, Sparkles } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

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

export default function Hero({ repoCount }) {
  const [avatarFailed, setAvatarFailed] = useState(false);

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center px-4 pb-16 pt-28 sm:px-6 sm:pt-32"
    >
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          {/* Status Badge */}
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-medium text-emerald-700 backdrop-blur-md dark:text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Cybersecurity Intern at Walstar Media
          </div>

          <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight sm:text-5xl lg:text-6xl">
            <span className="text-[var(--text-primary)]">Hi, I&apos;m </span>
            <span className="gradient-text-hero">Samarth Powar</span>
          </h1>

          <div className="mt-4">
            <TypingRole roles={PROFILE.typingRoles} />
          </div>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {PROFILE.bio}
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#projects"
              className="btn-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#resume"
              className="btn-glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
            >
              <Download className="h-4 w-4 text-cyan-500 dark:text-cyan-400" />
              Download Resume
            </a>
          </div>

          {/* Social Row */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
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
          </div>
        </motion.div>

        {/* Right Profile Visual Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative flex justify-center lg:col-span-5 lg:justify-end"
        >
          <div className="glass-card relative w-full max-w-sm rounded-[2rem] p-6 sm:p-7">
            {/* Subtle top glow */}
            <div className="pointer-events-none absolute -top-12 left-1/2 h-28 w-52 -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-500/35 via-indigo-500/35 to-purple-500/35 blur-3xl" />

            {/* Profile Photo with Animated Glowing Gradient Border */}
            <div className="relative mx-auto w-fit">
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

            <div className="mt-7 text-center">
              <h2 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                {PROFILE.fullName}
              </h2>
              <p className="mt-1 font-mono text-xs text-cyan-600 dark:text-cyan-400">
                @{PROFILE.githubUsername}
              </p>
            </div>

            {/* Clean Real Metrics */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-slate-200/70 bg-white/50 p-3.5 text-center dark:border-white/8 dark:bg-white/[0.03]">
                <div className="font-display text-lg font-bold text-[var(--text-primary)]">
                  {repoCount > 0 ? repoCount : '—'}
                </div>
                <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">Public Repos</div>
              </div>
              <div className="rounded-2xl border border-slate-200/70 bg-white/50 p-3.5 text-center dark:border-white/8 dark:bg-white/[0.03]">
                <div className="flex items-center justify-center gap-1 font-display text-sm font-bold text-[var(--text-primary)] leading-7">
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
          </div>
        </motion.div>
      </div>
    </section>
  );
}
