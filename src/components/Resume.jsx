import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Download,
  Eye,
  X,
  Info,
  Github,
  ShieldCheck,
  GraduationCap,
} from 'lucide-react';
import { PROFILE, SKILL_CATEGORIES, EXPERIENCE_ITEMS } from '../data/portfolioData';

export default function Resume({ repos }) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const [notice, setNotice] = useState('');
  const [checking, setChecking] = useState(false);

  const handleDownload = async () => {
    setNotice('');
    setChecking(true);
    try {
      const res = await fetch(PROFILE.resumePath, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/pdf')) {
        const link = document.createElement('a');
        link.href = PROFILE.resumePath;
        link.download = 'Samarth_Suresh_Powar_Resume.pdf';
        document.body.appendChild(link);
        link.click();
        link.remove();
        return;
      }
      setNotice(
        'No resume PDF found at public/resume.pdf yet. Add your real PDF file there to enable instant download — showing the placeholder preview below.'
      );
      setPreviewOpen(true);
    } catch {
      setNotice(
        'Could not locate public/resume.pdf yet. Add your real PDF to enable downloads — showing the placeholder preview below.'
      );
      setPreviewOpen(true);
    } finally {
      setChecking(false);
    }
  };

  return (
    <section id="resume" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="glass-card relative overflow-hidden rounded-[2rem] p-8 sm:p-12"
        >
          {/* Ambient glow inside CTA */}
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-gradient-to-br from-purple-500/25 via-indigo-500/20 to-cyan-400/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
                06 · Resume
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Ready for <span className="gradient-text">opportunities</span> &amp; collaborations.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                Preview a structured draft summary of my skills, experience, and live GitHub projects, or download my full PDF resume once uploaded to{' '}
                <code className="rounded bg-slate-900/10 px-1.5 py-0.5 font-mono text-xs dark:bg-white/10">
                  public/resume.pdf
                </code>
                .
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <button
                  type="button"
                  onClick={handleDownload}
                  disabled={checking}
                  className="btn-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold disabled:opacity-65"
                >
                  <Download className="h-4 w-4" />
                  {checking ? 'Checking PDF...' : 'Download Resume'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setNotice('');
                    setPreviewOpen(true);
                  }}
                  className="btn-glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
                >
                  <Eye className="h-4 w-4 text-cyan-500 dark:text-cyan-400" />
                  Preview Resume
                </button>
              </div>
            </div>

            {/* Minimal Resume Card Visual */}
            <div className="lg:col-span-5">
              <div className="mx-auto max-w-xs rounded-2xl border border-slate-300/60 bg-white/60 p-5 shadow-xl dark:border-white/10 dark:bg-slate-950/60">
                <div className="flex items-center gap-3 border-b border-slate-200/70 pb-4 dark:border-white/8">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 via-indigo-500/20 to-purple-500/20 text-cyan-500 dark:text-cyan-300">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
                      Samarth_Powar_Resume.pdf
                    </div>
                    <div className="font-mono text-[11px] text-[var(--text-muted)]">
                      Placeholder until PDF added
                    </div>
                  </div>
                </div>
                <div className="mt-4 space-y-2.5">
                  <div className="h-2 w-4/5 rounded-full bg-gradient-to-r from-cyan-400/40 to-indigo-500/30" />
                  <div className="h-2 w-full rounded-full bg-slate-300/50 dark:bg-white/10" />
                  <div className="h-2 w-3/4 rounded-full bg-slate-300/40 dark:bg-white/10" />
                  <div className="pt-2 grid grid-cols-3 gap-2">
                    <div className="h-8 rounded-lg bg-slate-300/35 dark:bg-white/5" />
                    <div className="h-8 rounded-lg bg-slate-300/35 dark:bg-white/5" />
                    <div className="h-8 rounded-lg bg-slate-300/35 dark:bg-white/5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Resume Preview Modal */}
      <AnimatePresence>
        {previewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewOpen(false)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-preview-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card-strong max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-200/70 pb-4 dark:border-white/10">
                <div>
                  <h3
                    id="resume-preview-title"
                    className="font-display text-2xl font-bold text-[var(--text-primary)]"
                  >
                    {PROFILE.fullName}
                  </h3>
                  <p className="mt-0.5 text-sm text-cyan-600 dark:text-cyan-400">
                    {PROFILE.primaryRole} · B.Tech CSE Student · {PROFILE.location}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close resume preview"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/60 bg-slate-900/5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] dark:border-white/10 dark:bg-white/5"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex items-start gap-2.5 rounded-2xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-800 dark:text-amber-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  {notice ||
                    'Draft Placeholder Preview — Place your official PDF file at public/resume.pdf to replace this preview with a real downloadable resume.'}
                </span>
              </div>

              <div className="mt-6 space-y-6 text-sm">
                <div>
                  <h4 className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                    <ShieldCheck className="h-4 w-4" /> Experience
                  </h4>
                  {EXPERIENCE_ITEMS.map((exp) => (
                    <div key={exp.id} className="rounded-2xl border border-slate-200/70 bg-white/40 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                      <div className="font-semibold text-[var(--text-primary)]">
                        {exp.role} — {exp.organization}
                      </div>
                      <div className="mt-0.5 text-xs text-[var(--text-muted)]">{exp.period}</div>
                      <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-[var(--text-secondary)]">
                        {exp.responsibilities.map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-purple-600 dark:text-purple-400">
                    <GraduationCap className="h-4 w-4" /> Education
                  </h4>
                  <div className="rounded-2xl border border-slate-200/70 bg-white/40 p-4 dark:border-white/10 dark:bg-white/[0.03]">
                    <div className="font-semibold text-[var(--text-primary)]">
                      B.Tech – Computer Science Engineering
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--text-muted)]">
                      [College Name &amp; Academic Period — Editable in portfolioData.js]
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="mb-2 font-mono text-xs uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                    Technical Skills
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {SKILL_CATEGORIES.flatMap((c) => c.skills).map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-slate-300/60 bg-slate-900/5 px-2.5 py-1 text-xs text-[var(--text-primary)] dark:border-white/10 dark:bg-white/5"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {repos?.length > 0 && (
                  <div>
                    <h4 className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      <Github className="h-4 w-4" /> Public GitHub Projects
                    </h4>
                    <ul className="space-y-2">
                      {repos.map((r) => (
                        <li
                          key={r.id}
                          className="rounded-xl border border-slate-200/70 bg-white/40 p-3 text-xs dark:border-white/10 dark:bg-white/[0.03]"
                        >
                          <div className="font-semibold text-[var(--text-primary)]">
                            {r.displayTitle}
                          </div>
                          <div className="mt-0.5 text-[var(--text-secondary)]">
                            {r.shortTagline} · {r.htmlUrl}
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="mt-6 flex justify-end border-t border-slate-200/70 pt-4 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  className="btn-glass rounded-full px-5 py-2 text-xs font-medium"
                >
                  Close Preview
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
