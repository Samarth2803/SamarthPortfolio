import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Terminal as TerminalIcon } from 'lucide-react';
import { PROFILE, SKILL_CATEGORIES, CERTIFICATES } from '../data/portfolioData';

const QUICK_COMMANDS = ['help', 'whoami', 'skills', 'projects', 'certificates', 'clear'];

/**
 * Lightweight interactive developer terminal embedded inside About section.
 * Grounded exclusively in real portfolio data.
 */
export default function InteractiveTerminal({ repos = [], onToggleTheme, isDark }) {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([
    {
      cmd: 'welcome',
      lines: [
        `Samarth Powar Interactive Console · v2.0`,
        `Type "help" or click a command chip below to explore.`,
      ],
    },
  ]);
  const outputRef = useRef(null);

  const scrollBottom = () => {
    setTimeout(() => {
      if (outputRef.current) {
        outputRef.current.scrollTop = outputRef.current.scrollHeight;
      }
    }, 20);
  };

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === 'clear') {
      setHistory([]);
      setInput('');
      return;
    }

    let lines = [];
    if (cmd === 'help') {
      lines = [
        'Available commands:',
        '  whoami      -> Developer profile summary',
        '  skills      -> Categorized technical toolkit',
        '  projects    -> Live public GitHub repositories',
        '  experience   -> Internship & current focus',
        '  certificates -> Verified certificates & credentials',
        '  theme        -> Toggle dark / light mode',
        '  github      -> Open github.com/Samarth2803',
        '  clear       -> Clear console output',
      ];
    } else if (cmd === 'whoami') {
      lines = [
        `name     : ${PROFILE.fullName}`,
        `role     : ${PROFILE.primaryRole}`,
        `intern   : Cybersecurity Intern @ Walstar Media`,
        `degree   : B.Tech Computer Science Engineering`,
        `location : ${PROFILE.location}`,
        `github   : ${PROFILE.githubUrl}`,
        `linkedin : ${PROFILE.linkedinUrl}`,
        `email    : ${PROFILE.email}`,
      ];
    } else if (cmd === 'skills') {
      lines = SKILL_CATEGORIES.map((c) => `${c.title.padEnd(14, ' ')}: ${c.skills.join(', ')}`);
    } else if (cmd === 'projects') {
      lines =
        repos.length > 0
          ? repos.map((r, i) => `[${i + 1}] ${r.displayTitle} (${r.primaryLanguage}) -> ${r.name}`)
          : ['Fetching live repositories from GitHub API...'];
    } else if (cmd === 'experience') {
      lines = [
        'Cybersecurity Intern — Walstar Media',
        '• Fundamentals, info security & security awareness',
        '• Risk assessment & clear technical documentation',
        '• Practical security learning alongside full-stack dev',
      ];
    } else if (cmd === 'certificates' || cmd === 'certs') {
      lines = CERTIFICATES.map(
        (c, i) => `[${i + 1}] ${c.title} — ${c.issuer}${c.pdfUrl ? ' (PDF ready)' : ''}`
      );
    } else if (cmd === 'theme') {
      onToggleTheme?.();
      lines = [`Switched theme to ${isDark ? 'light' : 'dark'} mode.`];
    } else if (cmd === 'github') {
      window.open(PROFILE.githubUrl, '_blank', 'noopener,noreferrer');
      lines = [`Opening ${PROFILE.githubUrl} ...`];
    } else {
      lines = [`Command not found: "${cmd}". Type "help" to see available commands.`];
    }

    setHistory((prev) => [...prev, { cmd: rawCmd.trim(), lines }]);
    setInput('');
    scrollBottom();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6 }}
      className="glass-card mt-8 overflow-hidden rounded-3xl"
    >
      {/* Window bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 bg-slate-900/[0.04] px-5 py-3 dark:border-white/8 dark:bg-white/[0.03]">
        <div className="flex items-center gap-2.5">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-secondary)]">
            <TerminalIcon className="h-3.5 w-3.5 text-cyan-500 dark:text-cyan-400" />
            samarth@portfolio ~ interactive-shell
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="rounded-full border border-slate-300/60 bg-white/50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-[var(--text-secondary)] transition hover:border-cyan-400/50 hover:text-cyan-600 dark:border-white/10 dark:bg-white/[0.04] dark:hover:text-cyan-300"
            >
              {cmd}
            </button>
          ))}
        </div>
      </div>

      {/* Terminal Output */}
      <div
        ref={outputRef}
        className="max-h-56 space-y-3 overflow-y-auto bg-slate-950/[0.92] px-5 py-4 font-mono text-xs leading-relaxed text-slate-300"
      >
        {history.map((entry, idx) => (
          <div key={`${entry.cmd}-${idx}`}>
            {entry.cmd !== 'welcome' && (
              <div className="flex items-center gap-2">
                <span className="text-emerald-400">➜</span>
                <span className="text-cyan-300">{entry.cmd}</span>
              </div>
            )}
            <div className="mt-1 space-y-0.5 pl-4 text-slate-300/90">
              {entry.lines.map((line, i) => (
                <div key={i} className="whitespace-pre-wrap break-words">
                  {line}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-white/10 bg-slate-950 px-5 py-3 font-mono text-xs"
      >
        <span className="text-emerald-400">➜</span>
        <span className="text-purple-400">~/portfolio</span>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder='type "help" and press Enter...'
          aria-label="Interactive terminal input"
          className="w-full bg-transparent text-slate-100 placeholder:text-slate-500 focus:outline-none"
        />
      </form>
    </motion.div>
  );
}
