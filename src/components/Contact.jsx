import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Github,
  Linkedin,
  Mail,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Info,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState({ state: 'idle', message: '' });

  const { formspreeEndpoint, emailjsServiceId, emailjsTemplateId, emailjsPublicKey } =
    PROFILE.contactConfig;

  const hasFormspree = Boolean(formspreeEndpoint && formspreeEndpoint.trim());
  const hasEmailJS = Boolean(emailjsServiceId && emailjsTemplateId && emailjsPublicKey);
  const isConfigured = hasFormspree || hasEmailJS;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status.state !== 'idle') setStatus({ state: 'idle', message: '' });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus({
        state: 'error',
        message: 'Please fill in your name, email address, and message.',
      });
      return;
    }

    // NEVER show a fake successful submission!
    if (!isConfigured) {
      setStatus({
        state: 'error',
        message:
          'Message delivery is not connected yet. Add VITE_FORMSPREE_ENDPOINT (or EmailJS keys) to your .env file to enable real submissions, or reach out via GitHub.',
      });
      return;
    }

    setStatus({ state: 'submitting', message: '' });

    try {
      if (hasFormspree) {
        const res = await fetch(formspreeEndpoint.trim(), {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim() || 'Portfolio Contact Message',
            message: form.message.trim(),
          }),
        });

        if (!res.ok) {
          const data = await res.json().catch(() => null);
          throw new Error(
            data?.error || `Formspree rejected the submission (HTTP ${res.status}).`
          );
        }
      } else if (hasEmailJS) {
        const res = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            service_id: emailjsServiceId,
            template_id: emailjsTemplateId,
            user_id: emailjsPublicKey,
            template_params: {
              from_name: form.name.trim(),
              reply_to: form.email.trim(),
              subject: form.subject.trim() || 'Portfolio Contact Message',
              message: form.message.trim(),
            },
          }),
        });

        if (!res.ok) {
          throw new Error(`EmailJS delivery failed (HTTP ${res.status}).`);
        }
      }

      setStatus({
        state: 'success',
        message: 'Your message was delivered successfully. Thanks for reaching out!',
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        state: 'error',
        message:
          err?.message ||
          'Something went wrong while sending your message. Please try again later.',
      });
    }
  };

  return (
    <section id="contact" className="relative px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="mb-12 max-w-2xl"
        >
          <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
            07 · Contact
          </span>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
            Let&apos;s build something <span className="gradient-text">meaningful</span>.
          </h2>
          <p className="mt-3 text-sm text-[var(--text-secondary)] sm:text-base">
            Open to software development opportunities, internships, and collaborative technical projects.
          </p>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Contact Channels */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4 lg:col-span-5"
          >
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card glass-card-interactive flex items-center gap-4 rounded-2xl p-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-500 dark:text-cyan-400">
                <Github className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
                  GitHub
                </div>
                <div className="truncate font-mono text-xs text-cyan-600 dark:text-cyan-400">
                  github.com/{PROFILE.githubUsername}
                </div>
              </div>
            </a>

            {PROFILE.linkedinUrl ? (
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-interactive flex items-center gap-4 rounded-2xl p-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 text-blue-500 dark:text-blue-400">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    LinkedIn
                  </div>
                  <div className="truncate text-xs text-[var(--text-secondary)]">
                    {PROFILE.linkedinUrl}
                  </div>
                </div>
              </a>
            ) : (
              <div className="glass-card flex items-center gap-4 rounded-2xl p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-blue-400/30 bg-blue-500/10 text-blue-500 dark:text-blue-400">
                  <Linkedin className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    LinkedIn
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">
                    Add <code className="font-mono">VITE_LINKEDIN_URL</code> in .env
                  </div>
                </div>
              </div>
            )}

            {PROFILE.email ? (
              <a
                href={`mailto:${PROFILE.email}`}
                className="glass-card glass-card-interactive flex items-center gap-4 rounded-2xl p-5"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/10 text-purple-500 dark:text-purple-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    Professional Email
                  </div>
                  <div className="truncate font-mono text-xs text-[var(--text-secondary)]">
                    {PROFILE.email}
                  </div>
                </div>
              </a>
            ) : (
              <div className="glass-card flex items-center gap-4 rounded-2xl p-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-purple-400/30 bg-purple-500/10 text-purple-500 dark:text-purple-400">
                  <Mail className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-sm font-semibold text-[var(--text-primary)]">
                    Professional Email
                  </div>
                  <div className="text-xs text-[var(--text-muted)]">
                    Add <code className="font-mono">VITE_CONTACT_EMAIL</code> in .env
                  </div>
                </div>
              </div>
            )}

            <div className="glass-card rounded-2xl p-5 text-xs leading-relaxed text-[var(--text-secondary)]">
              <div className="mb-1.5 font-semibold text-[var(--text-primary)]">
                Real Message Delivery
              </div>
              Supports both <strong className="text-[var(--text-primary)]">Formspree</strong> and{' '}
              <strong className="text-[var(--text-primary)]">EmailJS</strong> out of the box. See{' '}
              <code className="rounded bg-slate-900/10 px-1 py-0.5 font-mono dark:bg-white/10">
                .env.example
              </code>{' '}
              and <code className="rounded bg-slate-900/10 px-1 py-0.5 font-mono dark:bg-white/10">README.md</code>{' '}
              for 2-minute setup instructions.
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            onSubmit={handleSubmit}
            noValidate
            className="glass-card rounded-3xl p-6 sm:p-8 lg:col-span-7"
          >
            {!isConfigured && (
              <div className="mb-5 flex items-start gap-2.5 rounded-2xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-xs leading-relaxed text-amber-800 dark:text-amber-200">
                <Info className="mt-0.5 h-4 w-4 shrink-0" />
                <span>
                  Form backend not configured yet. Configure{' '}
                  <code className="font-mono font-semibold">VITE_FORMSPREE_ENDPOINT</code> or EmailJS
                  keys in <code className="font-mono font-semibold">.env</code> to enable real message
                  delivery (this form never fakes successful submissions).
                </span>
              </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-slate-300/70 bg-white/70 px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-cyan-400 focus:outline-none dark:border-white/10 dark:bg-white/[0.04]"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-300/70 bg-white/70 px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-cyan-400 focus:outline-none dark:border-white/10 dark:bg-white/[0.04]"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Subject
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                value={form.subject}
                onChange={handleChange}
                placeholder="Opportunity, collaboration, or question"
                className="w-full rounded-xl border border-slate-300/70 bg-white/70 px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-cyan-400 focus:outline-none dark:border-white/10 dark:bg-white/[0.04]"
              />
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-medium text-[var(--text-secondary)]"
              >
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                required
                value={form.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="w-full resize-none rounded-xl border border-slate-300/70 bg-white/70 px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition focus:border-cyan-400 focus:outline-none dark:border-white/10 dark:bg-white/[0.04]"
              />
            </div>

            {status.state === 'error' && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-3 text-xs text-rose-700 dark:text-rose-300"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{status.message}</span>
              </div>
            )}

            {status.state === 'success' && (
              <div
                role="status"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{status.message}</span>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] text-[var(--text-muted)]">
                {hasFormspree
                  ? 'Provider: Formspree'
                  : hasEmailJS
                  ? 'Provider: EmailJS'
                  : 'Provider: Not configured'}
              </span>
              <button
                type="submit"
                disabled={status.state === 'submitting'}
                className="btn-gradient inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold disabled:opacity-65"
              >
                {status.state === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
