import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'framer-motion';
import { AboutSection } from '@/components/AboutSection';
import { CertificationLightbox } from '@/components/CertificationLightbox';
import { CommandPalette } from '@/components/CommandPalette';
import { ContactSection } from '@/components/ContactSection';
import { ExperienceSection } from '@/components/ExperienceSection';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { ProjectDetailDrawer } from '@/components/ProjectDetailDrawer';
import { ProjectsSection } from '@/components/ProjectsSection';
import { SkillsSection } from '@/components/SkillsSection';
import { CERTIFICATIONS, PROJECTS } from '@/data/portfolioData';
import type { Locale, ProjectCategory, TrackMode } from '@/types/portfolio';

const PROJECT_HASH_PREFIX = '#project/';

function parseProjectHash(hash: string): string | null {
  if (!hash.startsWith(PROJECT_HASH_PREFIX)) return null;
  const id = hash.slice(PROJECT_HASH_PREFIX.length);
  return PROJECTS.some((p) => p.id === id) ? id : null;
}

export function App() {
  const prefersReduced = useReducedMotion();
  const [locale, setLocale] = useState<Locale>('zh');
  const [trackMode, setTrackMode] = useState<TrackMode>('all');
  const [projectCategory, setProjectCategory] =
    useState<ProjectCategory>('all');
  const [activeProjectId, setActiveProjectId] = useState<string | null>(() =>
    parseProjectHash(window.location.hash),
  );
  const [activeCertId, setActiveCertId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Sync HTML lang attribute
  useEffect(() => {
    document.documentElement.lang = locale === 'zh' ? 'zh-Hant' : 'en';
  }, [locale]);

  // Listen to URL hash changes for deep linking (#project/<id>)
  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseProjectHash(window.location.hash);
      if (parsed) {
        setActiveCertId(null);
        setActiveProjectId(parsed);
      }
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global Cmd/Ctrl + K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setActiveProjectId(null);
        setActiveCertId(null);
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  const handleToggleLocale = useCallback(() => {
    setLocale((prev) => (prev === 'zh' ? 'en' : 'zh'));
  }, []);

  const handleSelectTrack = useCallback((track: TrackMode) => {
    setTrackMode(track);
    if (track === 'ai') setProjectCategory('ai-agent');
    else if (track === 'quant') setProjectCategory('quant-finance');
    else setProjectCategory('all');
  }, []);

  const handleOpenProject = useCallback((projectId: string) => {
    setSearchOpen(false);
    setActiveCertId(null);
    setActiveProjectId(projectId);
    if (window.location.hash !== `${PROJECT_HASH_PREFIX}${projectId}`) {
      window.history.replaceState(
        null,
        '',
        `${PROJECT_HASH_PREFIX}${projectId}`,
      );
    }
  }, []);

  const handleCloseProject = useCallback(() => {
    setActiveProjectId(null);
    if (window.location.hash.startsWith(PROJECT_HASH_PREFIX)) {
      window.history.replaceState(null, '', '#projects');
    }
  }, []);

  const handleOpenCert = useCallback((certId: string) => {
    setSearchOpen(false);
    setActiveProjectId(null);
    setActiveCertId(certId);
  }, []);

  const handleCloseCert = useCallback(() => {
    setActiveCertId(null);
  }, []);

  const handleOpenSearch = useCallback(() => {
    setActiveProjectId(null);
    setActiveCertId(null);
    setSearchOpen(true);
  }, []);

  const activeProject = useMemo(
    () => PROJECTS.find((p) => p.id === activeProjectId) ?? null,
    [activeProjectId],
  );

  const activeCert = useMemo(
    () => CERTIFICATIONS.find((c) => c.id === activeCertId) ?? null,
    [activeCertId],
  );

  return (
    <>
      {!prefersReduced && (
        <motion.div
          className="scroll-progress-bar"
          style={{ scaleX: smoothProgress }}
        />
      )}

      <motion.div
        className="container"
        animate={
          prefersReduced
            ? undefined
            : activeProject
              ? { scale: 0.982, opacity: 0.82 }
              : { scale: 1, opacity: 1 }
        }
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: 'center top', willChange: 'transform, opacity' }}
      >
        <Header
          locale={locale}
          onToggleLocale={handleToggleLocale}
          onOpenSearch={handleOpenSearch}
        />

        <main>
          <HeroSection
            locale={locale}
            trackMode={trackMode}
            onSelectTrack={handleSelectTrack}
            onOpenCert={handleOpenCert}
          />

          <AboutSection locale={locale} onOpenProject={handleOpenProject} />

          <ExperienceSection locale={locale} />

          <SkillsSection
            locale={locale}
            trackMode={trackMode}
            onOpenProject={handleOpenProject}
            onOpenCert={handleOpenCert}
          />

          <ProjectsSection
            locale={locale}
            activeCategory={projectCategory}
            onSelectCategory={setProjectCategory}
            onOpenProject={handleOpenProject}
          />

          <ContactSection locale={locale} onShowToast={showToast} />
        </main>
      </motion.div>

      <ProjectDetailDrawer
        project={activeProject}
        locale={locale}
        onClose={handleCloseProject}
        onSelectProject={handleOpenProject}
      />

      <CertificationLightbox
        cert={activeCert}
        locale={locale}
        onClose={handleCloseCert}
        onSelectCert={handleOpenCert}
        onOpenProject={handleOpenProject}
      />

      <CommandPalette
        isOpen={searchOpen}
        locale={locale}
        onClose={() => setSearchOpen(false)}
        onOpenProject={handleOpenProject}
        onOpenCert={handleOpenCert}
        onToggleLocale={handleToggleLocale}
        onShowToast={showToast}
      />

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            key="toast"
            className="toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, x: '-50%', y: 14 }}
            animate={{ opacity: 1, x: '-50%', y: 0 }}
            exit={{ opacity: 0, x: '-50%', y: 10 }}
            transition={{ duration: 0.2 }}
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
