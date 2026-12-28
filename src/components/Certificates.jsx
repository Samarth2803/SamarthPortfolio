import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Award,
  BadgeCheck,
  Calendar,
  Copy,
  Download,
  ExternalLink,
  Eye,
  FileCheck2,
  ShieldCheck,
  X,
} from 'lucide-react';
import { CERTIFICATES, CERTIFICATE_FILTERS } from '../data/portfolioData';
import TiltCard from './TiltCard';
import MagneticButton from './MagneticButton';

export default function Certificates({ onNotify }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [previewCert, setPreviewCert] = useState(null);

  useEffect(() => {
    if (!previewCert) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPreviewCert(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewCert]);

  const filtered =
    activeFilter === 'All'
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === activeFilter);

  const featuredCerts = filtered.filter((c) => c.featured);
  const standardCerts = filtered.filter((c) => !c.featured);

  const handleCopyId = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      onNotify?.(`Copied ${label}: ${value}`);
    } catch {
      onNotify?.(`${label}: ${value}`);
    }
  };

  return (
    <section id="certificates" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
              06 · Certificates
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Verified <span className="gradient-text">certificates</span> &amp; credentials.
            </h2>
            <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
              Industrial training and technical certifications validating Python, SQL, DBMS, Cloud, and Full Stack foundations.
            </p>
          </div>
        </motion.div>

        {/* Filter Pills */}
        <div
          className="mb-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter certificates by category"
        >
          {CERTIFICATE_FILTERS.map((filter) => {
            const isActive = activeFilter === filter;
            const count =
              filter === 'All'
                ? CERTIFICATES.length
                : CERTIFICATES.filter((c) => c.category === filter).length;
            return (
              <button
                key={filter}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(filter)}
                className={`relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? 'text-white'
                    : 'glass-card text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="certs-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="btn-gradient absolute inset-0 -z-10 rounded-full"
                  />
                )}
                <span>{filter}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-slate-900/10 text-[var(--text-muted)] dark:bg-white/10'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Featured Certificate Card(s) with Real PDF */}
        <AnimatePresence mode="popLayout">
          {featuredCerts.map((cert) => (
            <motion.div
              key={cert.id}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6"
            >
              <TiltCard
                maxTilt={2.6}
                spotlightColor="rgba(52, 211, 153, 0.14)"
                className="glass-card glass-card-interactive overflow-hidden rounded-[2rem]"
              >
                <div className="grid items-stretch lg:grid-cols-12">
                  {/* Left: Styled Certificate Emblem / Preview Panel (adapts cleanly to White & Dark mode) */}
                  <div className="relative flex flex-col justify-between border-b border-slate-200/80 bg-gradient-to-br from-white via-sky-50/80 to-indigo-50/80 p-6 text-slate-900 dark:border-white/10 dark:from-slate-950 dark:via-[#0b152a] dark:to-[#120d26] dark:text-white lg:col-span-5 lg:border-b-0 lg:border-r sm:p-7">
                    <div
                      className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-cyan-400/20 blur-3xl dark:bg-cyan-500/20"
                      aria-hidden="true"
                    />
                    <div className="relative flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/12 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-700 dark:border-emerald-400/35 dark:bg-emerald-500/15 dark:text-emerald-300">
                        <FileCheck2 className="h-3.5 w-3.5" />
                        Verified PDF
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500 dark:text-slate-300">
                        {cert.duration}
                      </span>
                    </div>

                    <div className="relative my-6 rounded-2xl border border-slate-200/90 bg-white/80 p-5 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/[0.04] dark:shadow-none">
                      <div className="flex items-center gap-3">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-gradient-to-br from-cyan-400/20 via-indigo-500/20 to-purple-500/20 text-indigo-600 dark:border-cyan-400/35 dark:from-cyan-400/25 dark:via-indigo-500/25 dark:to-purple-500/25 dark:text-cyan-300">
                          <Award className="h-6 w-6" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-700 dark:text-cyan-300">
                            {cert.subtitle || 'Certificate of Internship'}
                          </div>
                          <div className="mt-0.5 truncate font-display text-base font-bold text-slate-900 dark:text-white">
                            {cert.issuer}
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 border-t border-slate-200/80 pt-3 text-xs text-slate-600 dark:border-white/10 dark:text-slate-300">
                        Awarded to <span className="font-semibold text-slate-900 dark:text-white">Samarth Suresh Powar</span>
                      </div>
                    </div>

                    <div className="relative flex items-center gap-2 text-[11px] text-slate-600 dark:text-slate-300">
                      <ShieldCheck className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      <span>{cert.accreditation}</span>
                    </div>
                  </div>

                  {/* Right: Details & Actions */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-cyan-400/30 bg-cyan-500/10 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-300">
                          {cert.category}
                        </span>
                        {cert.grade && (
                          <span className="rounded-full border border-amber-400/35 bg-amber-500/15 px-3 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                            Grade: {cert.grade}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--text-muted)]">
                          <Calendar className="h-3.5 w-3.5 text-indigo-500 dark:text-indigo-400" />
                          {cert.date}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold leading-snug text-[var(--text-primary)]">
                        {cert.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-cyan-600 dark:text-cyan-400">
                        {cert.issuer}
                      </p>

                      <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                        {cert.description}
                      </p>

                      {/* Credential ID Copy Pill(s) */}
                      {(cert.credentialId || cert.studentId) && (
                        <div className="mt-5 flex flex-wrap items-center gap-2">
                          {cert.credentialId && (
                            <button
                              type="button"
                              onClick={() => handleCopyId(cert.credentialLabel, cert.credentialId)}
                              title="Click to copy credential ID"
                              className="inline-flex max-w-full items-center gap-2 rounded-xl border border-slate-300/60 bg-slate-900/[0.04] px-3.5 py-2 font-mono text-[11px] text-[var(--text-primary)] transition hover:border-cyan-400/50 hover:bg-cyan-500/10 dark:border-white/10 dark:bg-white/[0.04]"
                            >
                              <span className="shrink-0 font-semibold text-cyan-600 dark:text-cyan-400">
                                {cert.credentialLabel}:
                              </span>
                              <span className="truncate">{cert.credentialId}</span>
                              <Copy className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                            </button>
                          )}
                          {cert.studentId && (
                            <button
                              type="button"
                              onClick={() => handleCopyId('Student ID', cert.studentId)}
                              title="Click to copy Student ID"
                              className="inline-flex max-w-full items-center gap-2 rounded-xl border border-slate-300/60 bg-slate-900/[0.04] px-3.5 py-2 font-mono text-[11px] text-[var(--text-primary)] transition hover:border-purple-400/50 hover:bg-purple-500/10 dark:border-white/10 dark:bg-white/[0.04]"
                            >
                              <span className="shrink-0 font-semibold text-purple-600 dark:text-purple-400">
                                Student ID:
                              </span>
                              <span className="truncate">{cert.studentId}</span>
                              <Copy className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" />
                            </button>
                          )}
                        </div>
                      )}

                      {cert.signatory && (
                        <p className="mt-3 text-xs text-[var(--text-muted)]">
                          Signed by <span className="text-[var(--text-secondary)]">{cert.signatory}</span>
                        </p>
                      )}

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {cert.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-lg border border-slate-300/60 bg-slate-900/[0.04] px-2.5 py-1 font-mono text-[11px] text-[var(--text-primary)] dark:border-white/8 dark:bg-white/[0.04]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200/70 pt-5 dark:border-white/8">
                      <MagneticButton>
                        <button
                          type="button"
                          onClick={() => setPreviewCert(cert)}
                          className="btn-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold sm:text-sm"
                        >
                          <Eye className="h-4 w-4" />
                          View Certificate
                        </button>
                      </MagneticButton>

                      <MagneticButton strength={0.18}>
                        <a
                          href={cert.pdfUrl}
                          download={cert.fileName}
                          className="btn-glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium sm:text-sm"
                        >
                          <Download className="h-4 w-4 text-cyan-500 dark:text-cyan-400" />
                          Download PDF
                        </a>
                      </MagneticButton>
                    </div>
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Additional Certifications Grid */}
        {standardCerts.length > 0 && (
          <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {standardCerts.map((cert, idx) => (
                <motion.div
                  key={cert.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: idx * 0.04 }}
                >
                  <TiltCard
                    maxTilt={4.5}
                    className="glass-card glass-card-interactive flex h-full flex-col rounded-3xl p-5"
                  >
                    <div className="mb-4 flex items-center justify-between gap-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/30 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 text-indigo-500 dark:text-indigo-300">
                        <BadgeCheck className="h-5 w-5" />
                      </div>
                      <div className="flex items-center gap-1.5">
                        {cert.pdfUrl && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9px] font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-300">
                            <FileCheck2 className="h-3 w-3" /> PDF
                          </span>
                        )}
                        <span className="rounded-full border border-slate-300/60 bg-slate-900/5 px-2.5 py-0.5 font-mono text-[10px] text-[var(--text-muted)] dark:border-white/10 dark:bg-white/[0.04]">
                          {cert.issuer}
                        </span>
                      </div>
                    </div>

                    <h3 className="font-display text-base font-semibold leading-snug text-[var(--text-primary)]">
                      {cert.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-cyan-600 dark:text-cyan-400">
                      {cert.date}
                    </p>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {cert.description}
                    </p>

                    {cert.credentialId && (
                      <button
                        type="button"
                        onClick={() => handleCopyId(cert.credentialLabel || 'ID', cert.credentialId)}
                        title="Click to copy credential ID"
                        className="mt-3 inline-flex w-fit max-w-full items-center gap-1.5 rounded-lg border border-slate-300/60 bg-slate-900/[0.03] px-2.5 py-1 font-mono text-[10px] text-[var(--text-secondary)] transition hover:border-cyan-400/50 hover:text-cyan-600 dark:border-white/10 dark:bg-white/[0.03] dark:hover:text-cyan-300"
                      >
                        <span className="font-semibold text-[var(--text-primary)]">{cert.credentialLabel || 'ID'}:</span>
                        <span className="truncate">{cert.credentialId}</span>
                        <Copy className="h-3 w-3 shrink-0" />
                      </button>
                    )}

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {cert.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-slate-300/60 bg-slate-900/[0.04] px-2 py-0.5 font-mono text-[10px] text-[var(--text-primary)] dark:border-white/8 dark:bg-white/[0.04]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-200/70 pt-3 font-mono text-[11px] text-[var(--text-muted)] dark:border-white/8">
                      {cert.pdfUrl ? (
                        <>
                          <button
                            type="button"
                            onClick={() => setPreviewCert(cert)}
                            className="inline-flex items-center gap-1.5 font-medium text-cyan-600 transition hover:text-cyan-500 dark:text-cyan-400 dark:hover:text-cyan-300"
                          >
                            <Eye className="h-3.5 w-3.5" /> View PDF
                          </button>
                          <a
                            href={cert.pdfUrl}
                            download={cert.fileName}
                            className="inline-flex items-center gap-1 text-[var(--text-secondary)] transition hover:text-[var(--text-primary)]"
                          >
                            <Download className="h-3.5 w-3.5" /> Save
                          </a>
                        </>
                      ) : (
                        <span className="text-[10px]">{cert.date}</span>
                      )}
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      {/* Certificate PDF Preview Modal */}
      <AnimatePresence>
        {previewCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewCert(null)}
            className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-preview-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card-strong flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 px-6 py-4 dark:border-white/10">
                <div>
                  <h3
                    id="certificate-preview-title"
                    className="font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl"
                  >
                    {previewCert.title}
                  </h3>
                  <p className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                    {previewCert.issuer} · {previewCert.date}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={previewCert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-glass hidden items-center gap-1.5 rounded-full px-4 py-2 text-xs font-medium sm:inline-flex"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Open Tab
                  </a>
                  <a
                    href={previewCert.pdfUrl}
                    download={previewCert.fileName || 'certificate.pdf'}
                    className="btn-gradient inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </a>
                  <button
                    type="button"
                    onClick={() => setPreviewCert(null)}
                    aria-label="Close certificate preview"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-300/60 bg-slate-900/5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] dark:border-white/10 dark:bg-white/5"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="relative flex-1 bg-slate-900">
                <iframe
                  src={`${previewCert.pdfUrl}#view=FitH`}
                  title={previewCert.title}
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
