import { useEffect, useMemo, useState } from 'react';
import { PROFILE } from './data/portfolioData';
import { useTheme } from './hooks/useTheme';
import { useActiveSection } from './hooks/useActiveSection';
import { useGitHubRepos } from './hooks/useGitHubRepos';
import LoadingScreen from './components/LoadingScreen';
import CustomCursor from './components/CustomCursor';
import BackgroundFX from './components/BackgroundFX';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

export default function App() {
  const { isDark, toggleTheme } = useTheme();
  const sectionIds = useMemo(
    () => ['home', 'about', 'skills', 'experience', 'projects', 'education', 'resume', 'contact'],
    []
  );
  const activeSection = useActiveSection(sectionIds);
  const { repos, loading, error, lastSynced, refresh } = useGitHubRepos(PROFILE.githubUsername);
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const timer = setTimeout(() => setBooting(false), reduced ? 0 : 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <LoadingScreen visible={booting} />
      <CustomCursor />
      <BackgroundFX isDark={isDark} />

      <Navbar activeSection={activeSection} isDark={isDark} toggleTheme={toggleTheme} />

      <main className="relative z-10">
        <Hero repoCount={repos.length} />
        <About />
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
        <Resume repos={repos} />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}
