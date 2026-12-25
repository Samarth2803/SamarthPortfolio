import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FileText,
  Download,
  Eye,
  X,
  ExternalLink,
  CheckCircle2,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import TiltCard from './TiltCard';
import MagneticButton from './MagneticButton';

export default function Resume() {
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewOpen]);

  return (
    <section id="resume" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <TiltCard
            maxTilt={2.2}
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
                  Download my official PDF resume or preview it right in the browser — covering my education, technical skills, projects, certifications, and activities.
                </p>

                <div className="mt-7 flex flex-wrap gap-3.5">
                  <MagneticButton>
                    <a
                      href={PROFILE.resumePath}
                      download={PROFILE.resumeFileName}
                      className="btn-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
                    >
                      <Download className="h-4 w-4" />
                      Download Resume
                    </a>
                  </MagneticButton>

                  <MagneticButton strength={0.18}>
                    <button
                      type="button"
                      onClick={() => setPreviewOpen(true)}
                      className="btn-glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium"
                    >
                      <Eye className="h-4 w-4 text-cyan-500 dark:text-cyan-400" />
                      Preview Resume
                    </button>
                  </MagneticButton>
                </div>
              </div>

              {/* Minimal Resume Card Visual */}
              <div className="lg:col-span-5">
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="group mx-auto block w-full max-w-xs rounded-2xl border border-slate-300/60 bg-white/60 p-5 text-left shadow-xl transition hover:-translate-y-1 hover:border-cyan-400/50 dark:border-white/10 dark:bg-slate-950/60"
                >
                  <div className="flex items-center gap-3 border-b border-slate-200/70 pb-4 dark:border-white/8">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400/20 via-indigo-500/20 to-purple-500/20 text-cyan-500 transition-transform duration-300 group-hover:scale-105 dark:text-cyan-300">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate font-display text-sm font-semibold text-[var(--text-primary)]">
                        {PROFILE.resumeFileName}
                      </div>
                      <div className="mt-0.5 inline-flex items-center gap-1 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="h-3 w-3" />
                        {PROFILE.resumeLastUpdated}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 space-y-2.5">
                    <div className="h-2 w-4/5 rounded-full bg-gradient-to-r from-cyan-400/50 to-indigo-500/40" />
                    <div className="h-2 w-full rounded-full bg-slate-300/50 dark:bg-white/10" />
                    <div className="h-2 w-3/4 rounded-full bg-slate-300/40 dark:bg-white/10" />
                    <div className="grid grid-cols-3 gap-2 pt-2">
                      <div className="h-8 rounded-lg bg-slate-300/35 dark:bg-white/5" />
                      <div className="h-8 rounded-lg bg-slate-300/35 dark:bg-white/5" />
                      <div className="h-8 rounded-lg bg-slate-300/35 dark:bg-white/5" />
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>

      {/* Live PDF Preview Modal */}
      <AnimatePresence>
        {previewOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewOpen(false)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-preview-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card-strong flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl"
            >
              {/* Modal header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 px-6 py-4 dark:border-white/10">
                <div>
                  <h3
                    id="resume-preview-title"
                    className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl"
                  >
                    {PROFILE.fullName} — Resume
                  </h3>
                  <p className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                    {PROFILE.resumeFileName}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={PROFILE.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glass hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium sm:inline-flex"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open Tab
                  </a>
                  <a
                    href={PROFILE.resumePath}
                    download={PROFILE.resumeFileName}
                    className="btn-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(false)}
                    aria-label="Close resume preview"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/60 bg-slate-900/5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] dark:border-white/10 dark:bg-white/5"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Embedded real PDF viewer */}
              <div className="relative flex-1 bg-slate-900">
                <iframe
                  src={`${PROFILE.resumePath}#view=FitH`}
                  title={`${PROFILE.fullName} Resume PDF`}
                  className="h-full w-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
