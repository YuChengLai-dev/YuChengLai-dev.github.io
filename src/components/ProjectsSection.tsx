import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Maximize2, X } from 'lucide-react';
import { PROJECTS, UI_COPY, pickText } from '@/data/portfolioData';
import type {
  Locale,
  ProjectCategory,
  ProjectItem,
  ProjectVisual,
} from '@/types/portfolio';

interface ProjectsSectionProps {
  locale: Locale;
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  onOpenProject: (projectId: string) => void;
}

interface GalleryEntry {
  projectId: string;
  projectCode: string;
  category: Exclude<ProjectCategory, 'all'>;
  visual: ProjectVisual;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface LedgerRowProps {
  project: ProjectItem;
  locale: Locale;
  onOpen: (id: string) => void;
}

function ProjectLedgerRow({ project, locale, onOpen }: LedgerRowProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.article
      layout={!prefersReduced}
      className="ledger-row"
      tabIndex={0}
      role="button"
      onClick={() => onOpen(project.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpen(project.id);
        }
      }}
      initial={prefersReduced ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
      transition={{ duration: 0.34, ease: EASE_OUT }}
    >
      <motion.div
        className="ledger-row-rule"
        initial={prefersReduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.5, ease: EASE_OUT }}
      />

      <div className="ledger-code-col">
        <span className="ledger-thumb" aria-hidden="true">
          <ArrowDownRight className="icon" strokeWidth={1.5} />
        </span>
        <span className="ledger-code">{project.code}</span>
      </div>

      <div className="ledger-main">
        <h3 className="ledger-title">{pickText(project.title, locale)}</h3>
        <p className="ledger-desc">{pickText(project.summary, locale)}</p>
        <div className="ledger-meta-pills">
          {project.metaPills.map((pill) => (
            <span className="meta-pill" key={pill}>
              {pill}
            </span>
          ))}
        </div>
      </div>

      <div className="ledger-tag-col">
        <span>{project.categoryTag}</span>
        <span className="ledger-open-hint">
          {pickText(UI_COPY.projectOpenHint, locale)}
        </span>
      </div>
    </motion.article>
  );
}

export function ProjectsSection({
  locale,
  activeCategory,
  onSelectCategory,
  onOpenProject,
}: ProjectsSectionProps) {
  const prefersReduced = useReducedMotion();
  const [lightboxItem, setLightboxItem] = useState<GalleryEntry | null>(null);

  useEffect(() => {
    if (!lightboxItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxItem(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxItem]);

  const visibleProjects = PROJECTS.filter(
    (p) => activeCategory === 'all' || p.category === activeCategory,
  );

  // Build compact visual & architecture gallery (up to 2 visuals from Gephi + 1 diagram per core project = 6 cards)
  const galleryItems: GalleryEntry[] = visibleProjects.flatMap((proj) =>
    (proj.visuals ?? [])
      .slice(0, proj.id === 'gephi-network-analysis' ? 2 : 1)
      .map((visual) => ({
        projectId: proj.id,
        projectCode: proj.code,
        category: proj.category,
        visual,
      })),
  );

  return (
    <>
      <section className="page-section" id="projects">
        <div className="section-layout">
          <div className="rail-code">SEC.04 / PROJECTS</div>
          <div>
            <div className="section-header-bar">
              <h2 className="section-heading">
                {pickText(UI_COPY.sections.projects, locale)}
              </h2>
              <div
                className="filter-tabs"
                role="tablist"
                aria-label={locale === 'zh' ? '專案分類篩選' : 'Filter projects'}
              >
                {UI_COPY.projectFilters.map((tab) => {
                  const active = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      className={`filter-tab${active ? ' is-active' : ''}`}
                      onClick={() => onSelectCategory(tab.id)}
                    >
                      {active && (
                        <motion.span
                          layoutId="project-filter-tab-bg"
                          className="filter-tab-bg"
                          transition={
                            prefersReduced
                              ? { duration: 0.01 }
                              : { type: 'spring', stiffness: 440, damping: 36 }
                          }
                        />
                      )}
                      {pickText(tab.label, locale)}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="section-rule" />

            <div className="ledger-wrap">
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project) => (
                  <ProjectLedgerRow
                    key={project.id}
                    project={project}
                    locale={locale}
                    onOpen={onOpenProject}
                  />
                ))}
              </AnimatePresence>
            </div>

            {/* Compact Visual & Architecture Gallery */}
            {galleryItems.length > 0 && (
              <div className="visual-gallery-wrap">
                <div className="visual-gallery-head">
                  <div>
                    <div className="rail-code">
                      {pickText(UI_COPY.visualGallery.eyebrow, locale)}
                    </div>
                    <h3 className="visual-gallery-title">
                      {pickText(UI_COPY.visualGallery.title, locale)}
                    </h3>
                  </div>
                  <span className="visual-gallery-hint">
                    {pickText(UI_COPY.visualGallery.hint, locale)}
                  </span>
                </div>

                <div className="visual-gallery-grid">
                  <AnimatePresence mode="popLayout">
                    {galleryItems.map((entry, idx) => (
                      <motion.div
                        key={entry.visual.id}
                        layout={!prefersReduced}
                        className="visual-gallery-card"
                        initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        exit={prefersReduced ? undefined : { opacity: 0, scale: 0.96 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                          duration: 0.4,
                          delay: idx * 0.04,
                          ease: EASE_OUT,
                        }}
                      >
                        <button
                          type="button"
                          className="visual-gallery-thumb"
                          onClick={() => setLightboxItem(entry)}
                          aria-label={pickText(entry.visual.title, locale)}
                        >
                          <img
                            src={entry.visual.src}
                            alt={pickText(entry.visual.title, locale)}
                            loading="lazy"
                          />
                          <span className="visual-gallery-zoom" aria-hidden="true">
                            <Maximize2 size={14} strokeWidth={1.6} />
                          </span>
                        </button>

                        <div className="visual-gallery-footer">
                          <div className="visual-gallery-meta">
                            <span className="visual-gallery-card-title">
                              {pickText(entry.visual.title, locale)}
                            </span>
                          </div>
                          <button
                            type="button"
                            className="skill-project-chip"
                            onClick={() => onOpenProject(entry.projectId)}
                          >
                            <span>{entry.projectCode}</span>
                            <ArrowUpRight size={12} strokeWidth={1.7} />
                          </button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Top-layer Lightbox for Gallery Diagrams */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {lightboxItem && (
              <motion.div
                key="gallery-lightbox"
                className="lightbox-overlay"
                role="dialog"
                aria-modal="true"
                aria-label={pickText(lightboxItem.visual.title, locale)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                onClick={() => setLightboxItem(null)}
              >
                <button
                  type="button"
                  className="lightbox-close"
                  onClick={() => setLightboxItem(null)}
                  aria-label={locale === 'zh' ? '關閉放大檢視' : 'Close zoom'}
                >
                  <X className="icon" strokeWidth={1.6} />
                </button>
                <motion.img
                  className="lightbox-img"
                  src={lightboxItem.visual.src}
                  alt={pickText(lightboxItem.visual.title, locale)}
                  initial={
                    prefersReduced ? false : { opacity: 0, scale: 0.93, y: 12 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    prefersReduced
                      ? undefined
                      : { opacity: 0, scale: 0.95, y: 8 }
                  }
                  transition={
                    prefersReduced
                      ? { duration: 0.12 }
                      : { type: 'spring', stiffness: 340, damping: 30, mass: 0.8 }
                  }
                  onClick={(e) => e.stopPropagation()}
                />
                <div
                  className="lightbox-caption"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div>
                    <strong>
                      {pickText(lightboxItem.visual.title, locale)}
                    </strong>{' '}
                    — {pickText(lightboxItem.visual.caption, locale)}
                  </div>
                  <button
                    type="button"
                    className="btn btn-sm lightbox-cta"
                    onClick={() => {
                      const pid = lightboxItem.projectId;
                      setLightboxItem(null);
                      onOpenProject(pid);
                    }}
                  >
                    <span>
                      {lightboxItem.projectCode} ·{' '}
                      {pickText(UI_COPY.visualGallery.openCase, locale)}
                    </span>
                    <ArrowUpRight size={14} strokeWidth={1.6} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}
