import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  X,
} from 'lucide-react';
import { PROJECTS, UI_COPY, pickText } from '@/data/portfolioData';
import type { Locale, ProjectItem, ProjectVisual } from '@/types/portfolio';

type DrawerTabId = (typeof UI_COPY.drawer.tabs)[number]['id'];

interface ProjectDetailDrawerProps {
  project: ProjectItem | null;
  locale: Locale;
  onClose: () => void;
  onSelectProject: (projectId: string) => void;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
const DRAWER_SPRING = {
  type: 'spring' as const,
  stiffness: 200,
  damping: 28,
  mass: 1.05,
};
const LIGHTBOX_SPRING = {
  type: 'spring' as const,
  stiffness: 240,
  damping: 26,
  mass: 0.9,
};

export function ProjectDetailDrawer({
  project,
  locale,
  onClose,
  onSelectProject,
}: ProjectDetailDrawerProps) {
  const prefersReduced = useReducedMotion();
  const [activeTab, setActiveTab] = useState<DrawerTabId>('overview');
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [lightboxVisual, setLightboxVisual] = useState<ProjectVisual | null>(
    null,
  );

  // Reset tab and select first architecture node whenever project changes
  useEffect(() => {
    if (!project) return;
    setActiveTab('overview');
    setSelectedNodeId(project.architecture[0]?.id ?? null);
    setLightboxVisual(null);
  }, [project?.id]);

  // Keyboard navigation: Esc, Left/Right project switching
  useEffect(() => {
    if (!project) return;
    const idx = PROJECTS.findIndex((p) => p.id === project.id);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (lightboxVisual) {
          setLightboxVisual(null);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowLeft' && !lightboxVisual) {
        const prev = PROJECTS[(idx - 1 + PROJECTS.length) % PROJECTS.length];
        onSelectProject(prev.id);
      } else if (e.key === 'ArrowRight' && !lightboxVisual) {
        const next = PROJECTS[(idx + 1) % PROJECTS.length];
        onSelectProject(next.id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, lightboxVisual, onClose, onSelectProject]);

  // Lock body scroll while drawer is open
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [project]);

  const currentIdx = project
    ? PROJECTS.findIndex((p) => p.id === project.id)
    : -1;
  const prevProject =
    currentIdx >= 0
      ? PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length]
      : null;
  const nextProject =
    currentIdx >= 0 ? PROJECTS[(currentIdx + 1) % PROJECTS.length] : null;

  return (
    <>
      <AnimatePresence>
        {project && (
          <>
            <motion.div
              key="drawer-backdrop"
              className="drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.26, ease: EASE_OUT }}
              onClick={onClose}
            />

            <motion.aside
              key="detail-drawer"
              className="detail-drawer"
              role="dialog"
              aria-modal="true"
              aria-label={pickText(project.title, locale)}
              initial={
                prefersReduced
                  ? { opacity: 0 }
                  : { x: '100%', opacity: 0.65, scale: 0.985 }
              }
              animate={
                prefersReduced
                  ? { opacity: 1 }
                  : { x: 0, opacity: 1, scale: 1 }
              }
              exit={
                prefersReduced
                  ? { opacity: 0 }
                  : { x: '102%', opacity: 0.5, scale: 0.985 }
              }
              transition={prefersReduced ? { duration: 0.12 } : DRAWER_SPRING}
            >
              <div className="drawer-head">
                <span className="rail-code">
                  {project.code} / {project.categoryTag}
                </span>

                <div className="drawer-head-actions">
                  {prevProject && (
                    <button
                      type="button"
                      className="drawer-nav-btn"
                      onClick={() => onSelectProject(prevProject.id)}
                      aria-label={pickText(UI_COPY.drawer.prev, locale)}
                    >
                      <ChevronLeft size={14} strokeWidth={1.6} />
                      <span>{pickText(UI_COPY.drawer.prev, locale)}</span>
                    </button>
                  )}
                  {nextProject && (
                    <button
                      type="button"
                      className="drawer-nav-btn"
                      onClick={() => onSelectProject(nextProject.id)}
                      aria-label={pickText(UI_COPY.drawer.next, locale)}
                    >
                      <span>{pickText(UI_COPY.drawer.next, locale)}</span>
                      <ChevronRight size={14} strokeWidth={1.6} />
                    </button>
                  )}
                  <button
                    className="drawer-close"
                    type="button"
                    onClick={onClose}
                    aria-label={locale === 'zh' ? '關閉詳情' : 'Close details'}
                  >
                    <X className="icon" strokeWidth={1.5} />
                  </button>
                </div>
              </div>

              <div className="drawer-body">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={project.id}
                    initial={prefersReduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                    transition={{ duration: 0.24, ease: EASE_OUT }}
                  >
                    <h3 className="drawer-title">
                      {pickText(project.title, locale)}
                    </h3>
                    <div className="drawer-period">
                      <span>{pickText(project.period, locale)}</span>
                      {project.repoUrl && (
                        <a
                          className="drawer-repo-link"
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>{pickText(UI_COPY.drawer.openRepo, locale)}</span>
                          <ExternalLink size={12} strokeWidth={1.7} />
                        </a>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* 4 Interactive Sub-Tabs */}
                <div className="drawer-tabs" role="tablist">
                  {UI_COPY.drawer.tabs.map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        className={`drawer-tab-btn${active ? ' is-active' : ''}`}
                        onClick={() => setActiveTab(tab.id)}
                      >
                        {active && (
                          <motion.span
                            layoutId="drawer-active-tab-bg"
                            className="drawer-tab-bg"
                            transition={
                              prefersReduced
                                ? { duration: 0.01 }
                                : { type: 'spring', stiffness: 420, damping: 34 }
                            }
                          />
                        )}
                        {pickText(tab.label, locale)}
                      </button>
                    );
                  })}
                </div>

                <AnimatePresence mode="wait">
                  {activeTab === 'overview' && (
                    <motion.div
                      key="tab-overview"
                      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                    >
                      <p className="drawer-summary">
                        {pickText(project.summary, locale)}
                      </p>

                      <div className="drawer-metrics">
                        {project.featuredMetrics.map((m, i) => (
                          <motion.div
                            className="drawer-metric-card"
                            key={i}
                            initial={
                              prefersReduced ? false : { opacity: 0, y: 14 }
                            }
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: 0.36,
                              delay: 0.08 + i * 0.06,
                              ease: EASE_OUT,
                            }}
                          >
                            <div className="drawer-metric-val">
                              {pickText(m.value, locale)}
                            </div>
                            <div className="drawer-metric-lbl">
                              {pickText(m.label, locale)}
                            </div>
                            {m.delta && (
                              <div className="drawer-metric-delta">
                                {pickText(m.delta, locale)}
                              </div>
                            )}
                          </motion.div>
                        ))}
                      </div>

                      <div className="drawer-section-title">
                        {pickText(UI_COPY.drawer.challenge, locale)}
                      </div>
                      <p className="drawer-prose">
                        {pickText(project.overview.challenge, locale)}
                      </p>

                      <div className="drawer-section-title">
                        {pickText(UI_COPY.drawer.solution, locale)}
                      </div>
                      <p className="drawer-prose">
                        {pickText(project.overview.solution, locale)}
                      </p>

                      <div className="drawer-section-title">
                        {pickText(UI_COPY.drawer.impact, locale)}
                      </div>
                      <ul className="drawer-bullets">
                        {project.overview.impactBullets.map((b, i) => (
                          <li key={i}>{pickText(b, locale)}</li>
                        ))}
                      </ul>

                      <div className="drawer-section-title">
                        {pickText(UI_COPY.drawer.stack, locale)}
                      </div>
                      <div className="drawer-stack">
                        {project.tags.map((tag) => (
                          <span className="meta-pill is-accent" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'architecture' && (
                    <motion.div
                      key="tab-architecture"
                      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                    >
                      <p className="arch-hint">
                        {pickText(UI_COPY.drawer.archHint, locale)}
                      </p>

                      <div className="arch-pipeline">
                        {project.architecture.map((node) => {
                          const selected = selectedNodeId === node.id;
                          return (
                            <button
                              key={node.id}
                              type="button"
                              className={`arch-node${
                                selected ? ' is-selected' : ''
                              }`}
                              aria-expanded={selected}
                              onClick={() =>
                                setSelectedNodeId(selected ? null : node.id)
                              }
                            >
                              <div className="arch-node-head">
                                <span className="arch-step-badge">
                                  {node.step}
                                </span>
                                <div>
                                  <div className="arch-node-title">
                                    {pickText(node.title, locale)}
                                  </div>
                                  <div className="arch-node-summary">
                                    {pickText(node.summary, locale)}
                                  </div>
                                </div>
                              </div>

                              <AnimatePresence initial={false}>
                                {selected && (
                                  <motion.div
                                    className="arch-node-expanded"
                                    initial={
                                      prefersReduced
                                        ? false
                                        : { opacity: 0, height: 0 }
                                    }
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={
                                      prefersReduced
                                        ? undefined
                                        : { opacity: 0, height: 0 }
                                    }
                                    transition={{ duration: 0.22, ease: EASE_OUT }}
                                  >
                                    <p>{pickText(node.detail, locale)}</p>
                                    {node.io && (
                                      <div className="arch-meta-row">
                                        <strong>
                                          {pickText(UI_COPY.drawer.ioLabel, locale)}
                                          :{' '}
                                        </strong>
                                        {pickText(node.io, locale)}
                                      </div>
                                    )}
                                    {node.guardrail && (
                                      <div className="arch-meta-row is-guardrail">
                                        <strong>
                                          {pickText(
                                            UI_COPY.drawer.guardrailLabel,
                                            locale,
                                          )}
                                          :{' '}
                                        </strong>
                                        {pickText(node.guardrail, locale)}
                                      </div>
                                    )}
                                  </motion.div>
                                )}
                              </AnimatePresence>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'deepDive' && (
                    <motion.div
                      key="tab-deepdive"
                      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                    >
                      <div className="deepdive-list">
                        {project.deepDive.map((item) => (
                          <div className="deepdive-card" key={item.id}>
                            <span className="deepdive-badge">
                              {pickText(item.badge, locale)}
                            </span>
                            <h4 className="deepdive-title">
                              {pickText(item.title, locale)}
                            </h4>
                            <p className="deepdive-desc">
                              {pickText(item.description, locale)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {activeTab === 'evidence' && (
                    <motion.div
                      key="tab-evidence"
                      initial={prefersReduced ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.2, ease: EASE_OUT }}
                    >
                      <div className="benchmark-list">
                        {project.benchmarks.map((bm) => (
                          <div className="benchmark-card" key={bm.id}>
                            <div className="benchmark-header">
                              <span className="benchmark-title">
                                {pickText(bm.label, locale)}
                              </span>
                              <span className="benchmark-highlight">
                                {pickText(bm.highlight, locale)}
                              </span>
                            </div>

                            <div className="benchmark-bars">
                              <div className="benchmark-bar-row">
                                <span className="benchmark-bar-label">
                                  {pickText(bm.beforeLabel, locale)}
                                </span>
                                <div className="benchmark-track">
                                  <motion.div
                                    className="benchmark-fill"
                                    style={{
                                      width: `${bm.beforePct}%`,
                                      transformOrigin: 'left center',
                                    }}
                                    initial={prefersReduced ? false : { scaleX: 0 }}
                                    animate={{ scaleX: 1 }}
                                    transition={{ duration: 0.42, ease: EASE_OUT }}
                                  />
                                </div>
                              </div>

                              <div className="benchmark-bar-row">
                                <span className="benchmark-bar-label">
                                  {pickText(bm.afterLabel, locale)}
                                </span>
                                <div className="benchmark-track">
                                  <motion.div
                                    className="benchmark-fill is-accent"
                                    style={{
                                      width: `${bm.afterPct}%`,
                                      transformOrigin: 'left center',
                                    }}
                                    initial={prefersReduced ? false : { scaleX: 0 }}
                                    animate={{ scaleX: 1 }}
                                    transition={{
                                      duration: 0.48,
                                      delay: 0.08,
                                      ease: EASE_OUT,
                                    }}
                                  />
                                </div>
                              </div>
                            </div>

                            <p className="benchmark-note">
                              {pickText(bm.note, locale)}
                            </p>
                          </div>
                        ))}
                      </div>

                      {project.visuals && project.visuals.length > 0 && (
                        <>
                          <div className="drawer-section-title">
                            VISUAL ARTIFACTS ({project.visuals.length})
                          </div>
                          <div className="visual-grid">
                            {project.visuals.map((vis) => (
                              <button
                                key={vis.id}
                                type="button"
                                className="visual-card"
                                onClick={() => setLightboxVisual(vis)}
                              >
                                <img
                                  src={vis.src}
                                  alt={pickText(vis.title, locale)}
                                  loading="lazy"
                                />
                                <div className="visual-card-meta">
                                  <div className="visual-card-title">
                                    <span>{pickText(vis.title, locale)}</span>
                                    <Maximize2 size={14} strokeWidth={1.6} />
                                  </div>
                                  <p className="visual-card-caption">
                                    {pickText(vis.caption, locale)}
                                  </p>
                                </div>
                              </button>
                            ))}
                          </div>
                        </>
                      )}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Fullscreen Lightbox rendered at document.body top layer */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxVisual && (
              <motion.div
                key="lightbox"
                className="lightbox-overlay"
                role="dialog"
                aria-modal="true"
                aria-label={pickText(lightboxVisual.title, locale)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setLightboxVisual(null)}
              >
                <button
                  type="button"
                  className="lightbox-close"
                  onClick={() => setLightboxVisual(null)}
                  aria-label={locale === 'zh' ? '關閉放大檢視' : 'Close zoom'}
                >
                  <X className="icon" strokeWidth={1.6} />
                </button>
                <motion.img
                  className="lightbox-img"
                  src={lightboxVisual.src}
                  alt={pickText(lightboxVisual.title, locale)}
                  initial={
                    prefersReduced ? false : { opacity: 0, scale: 0.93, y: 12 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, scale: 0.95, y: 8 }
                  }
                  transition={prefersReduced ? { duration: 0.12 } : LIGHTBOX_SPRING}
                  onClick={(e) => e.stopPropagation()}
                />
                <div className="lightbox-caption">
                  <strong>{pickText(lightboxVisual.title, locale)}</strong> —{' '}
                  {pickText(lightboxVisual.caption, locale)}
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
