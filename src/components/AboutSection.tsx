import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { ABOUT_DATA, PROFILE, UI_COPY, pickText } from '@/data/portfolioData';
import type { AboutAngle, Locale } from '@/types/portfolio';

interface AboutSectionProps {
  locale: Locale;
  onOpenProject: (projectId: string) => void;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function AboutSection({ locale, onOpenProject }: AboutSectionProps) {
  const prefersReduced = useReducedMotion();
  const [activeAngleId, setActiveAngleId] =
    useState<AboutAngle['id']>('identity');
  const [activeTraitId, setActiveTraitId] = useState<string>(
    ABOUT_DATA.traits[0].id,
  );

  const activeAngle =
    ABOUT_DATA.angles.find((a) => a.id === activeAngleId) ??
    ABOUT_DATA.angles[0];

  const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section className="page-section is-about" id="about">
      <div className="section-layout">
        <div className="rail-code">SEC.01 / ABOUT</div>
        <div>
          <div className="section-header-bar">
            <h2 className="section-heading">
              {pickText(UI_COPY.sections.about, locale)}
            </h2>

            <div
              className="filter-tabs"
              role="tablist"
              aria-label={locale === 'zh' ? '自我介紹切角切換' : 'About Perspectives'}
            >
              {ABOUT_DATA.angles.map((angle) => {
                const active = angle.id === activeAngleId;
                return (
                  <button
                    key={angle.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    className={`filter-tab${active ? ' is-active' : ''}`}
                    onClick={() => setActiveAngleId(angle.id)}
                  >
                    {active && (
                      <motion.span
                        layoutId="about-angle-tab-bg"
                        className="filter-tab-bg"
                        transition={
                          prefersReduced
                            ? { duration: 0.01 }
                            : { type: 'spring', stiffness: 440, damping: 36 }
                        }
                      />
                    )}
                    {pickText(angle.tabLabel, locale)}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="section-rule" />

          <div className="about-grid">
            {/* Left: Interactive Narrative Card */}
            <motion.div
              className="about-narrative-col"
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.48, ease: EASE_OUT }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeAngle.id}-${locale}`}
                  className="about-story-card"
                  initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReduced ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.24, ease: EASE_OUT }}
                >
                  <div className="about-angle-code">{activeAngle.code}</div>

                  <blockquote className="about-quote">
                    {locale === 'zh' ? '「' : '“'}
                    {pickText(activeAngle.quote, locale)}
                    {locale === 'zh' ? '」' : '”'}
                  </blockquote>

                  <div className="about-paragraphs">
                    {activeAngle.paragraphs.map((para, idx) => (
                      <p key={idx}>{pickText(para, locale)}</p>
                    ))}
                  </div>

                  <div className="about-proof-wrap">
                    {activeAngle.proofCta.projectId ? (
                      <button
                        type="button"
                        className="about-proof-link"
                        onClick={() =>
                          onOpenProject(activeAngle.proofCta.projectId!)
                        }
                      >
                        <span>
                          {pickText(activeAngle.proofCta.label, locale)}
                        </span>
                        <ArrowUpRight className="icon" strokeWidth={1.6} />
                      </button>
                    ) : (
                      <a
                        className="about-proof-link"
                        href={activeAngle.proofCta.href ?? '#experience'}
                      >
                        <span>
                          {pickText(activeAngle.proofCta.label, locale)}
                        </span>
                        <ArrowDownRight className="icon" strokeWidth={1.6} />
                      </a>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Interactive Quick Facts Strip */}
              <div className="about-facts-grid">
                {ABOUT_DATA.quickFacts.map((fact, idx) => (
                  <div className="about-fact-item" key={idx}>
                    <div className="detail-label">
                      {pickText(fact.label, locale)}
                    </div>
                    <div className="about-fact-val">
                      {pickText(fact.value, locale)}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Frosted Glass Profile Snapshot & Clickable Trait Micro-Stories */}
            <motion.div
              className="about-glass-card"
              onMouseMove={handleCardMouseMove}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.52, delay: 0.08, ease: EASE_OUT }}
            >
              <div className="about-card-head">
                <div className="about-portrait">
                  <img
                    src={PROFILE.avatarUrl}
                    alt={`${PROFILE.name.zh} ${PROFILE.name.en}`}
                  />
                </div>
                <div className="about-card-id">
                  <div className="about-status-pill">
                    <span className="about-status-dot" aria-hidden="true" />
                    <span>{pickText(ABOUT_DATA.statusPill, locale)}</span>
                  </div>
                  <div className="about-card-name">
                    {PROFILE.name.zh} · {PROFILE.name.en}
                  </div>
                  <div className="about-card-role">
                    {pickText(ABOUT_DATA.roleLine, locale)}
                  </div>
                </div>
              </div>

              <div className="about-traits-heading">
                {locale === 'zh'
                  ? '點擊標籤查看背後的真實案例'
                  : 'CLICK A TRAIT TO REVEAL REAL EVIDENCE'}
              </div>

              <div className="about-traits-list">
                {ABOUT_DATA.traits.map((trait) => {
                  const isOpen = activeTraitId === trait.id;
                  return (
                    <button
                      key={trait.id}
                      type="button"
                      className={`about-trait-item${isOpen ? ' is-open' : ''}`}
                      aria-expanded={isOpen}
                      onClick={() =>
                        setActiveTraitId(isOpen ? '' : trait.id)
                      }
                    >
                      <div className="about-trait-top">
                        <span className="about-trait-badge">
                          {pickText(trait.badge, locale)}
                        </span>
                        <span className="about-trait-title">
                          {pickText(trait.title, locale)}
                        </span>
                        <span className="skill-expand-hint" aria-hidden="true">
                          {isOpen ? '−' : '+'}
                        </span>
                      </div>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            className="about-trait-story"
                            initial={
                              prefersReduced
                                ? false
                                : { opacity: 0, height: 0, y: -6 }
                            }
                            animate={{ opacity: 1, height: 'auto', y: 0 }}
                            exit={
                              prefersReduced
                                ? undefined
                                : { opacity: 0, height: 0, y: -4 }
                            }
                            transition={{
                              duration: 0.36,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                          >
                            {pickText(trait.story, locale)}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
