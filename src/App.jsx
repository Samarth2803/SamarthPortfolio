import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { PROFILE } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { useGitHubRepos } from './hooks/useGitHubRepos';
import LoadingScreen from './components/LoadingScreen';
import ScrollProgress from './components/ScrollProgress';
import CustomCursor from './components/CustomCursor';
import BackgroundFX from './components/BackgroundFX';
import CommandPalette from './components/CommandPalette';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ImpactStrip from './components/ImpactStrip';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Certificates from './components/Certificates';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function App() {
  const { isDark, setTheme, toggleTheme } = useTheme();
  const sectionIds = useMemo(
    () => [
      'home',
      'about',
      'skills',
      'experience',
      'projects',
      'education',
      'certificates',
      'resume',
      'contact',
    ],
    []
  );
  const activeSection = useActiveSection(sectionIds);
  const { repos, loading, error, lastSynced, refresh } = useGitHubRepos(PROFILE.githubUsername);
  const [booting, setBooting] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const notify = useCallback((message) => {
    setToast(message);
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(null), 2600);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => setBooting(false), reduced ? 0 : 600);
    return () => clearTimeout(timer);
  }, []);

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <LoadingScreen visible={booting} />
      <ScrollProgress />
      <CustomCursor />
      <BackgroundFX isDark={isDark} />

      <Navbar
        activeSection={activeSection}
        isDark={isDark}
        setTheme={setTheme}
        toggleTheme={toggleTheme}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        repos={repos}
        isDark={isDark}
        toggleTheme={toggleTheme}
        onNotify={notify}
      />

      <main className="relative z-10">
        <Hero repoCount={repos.length} />
        <ImpactStrip repoCount={repos.length} />
        <About repos={repos} onToggleTheme={toggleTheme} isDark={isDark} />
        <Skills />
        <Experience />
        <Projects
          repos={repos}
          loading={loading}
          error={error}
          lastSynced={lastSynced}
          onRefresh={refresh}
        />
        <Education />
        <Certificates onNotify={notify} />
        <Resume repos={repos} />
        <Contact />
      </main>

      <Footer />
      <BackToTop />

      {/* Floating Glass Toast Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.22 }}
            role="status"
            aria-live="polite"
            className="glass-card-strong fixed bottom-6 left-1/2 z-[200] flex -translate-x-1/2 items-center gap-2 rounded-full border-emerald-400/35 px-4 py-2.5 text-xs font-medium text-[var(--text-primary)] shadow-2xl"
          >
            <CheckCircle2 className="h-4 w-4 text-emerald-500 dark:text-emerald-400" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
