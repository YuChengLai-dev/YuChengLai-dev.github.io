import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CredentialsShowcase } from '@/components/CredentialsShowcase';
import { PROJECTS, SKILL_GROUPS, UI_COPY, pickText } from '@/data/portfolioData';
import type { Locale, TrackMode } from '@/types/portfolio';

interface SkillsSectionProps {
  locale: Locale;
  trackMode: TrackMode;
  onOpenProject: (projectId: string) => void;
  onOpenCert: (certId: string) => void;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function SkillsSection({
  locale,
  trackMode,
  onOpenProject,
  onOpenCert,
}: SkillsSectionProps) {
  const prefersReduced = useReducedMotion();
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleSkill = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReduced) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const projectById = new Map(PROJECTS.map((p) => [p.id, p]));

  return (
    <section className="page-section" id="skills">
      <div className="section-layout">
        <div className="rail-code">SEC.03 / SKILLS</div>
        <div>
          <h2 className="section-heading">
            {pickText(UI_COPY.sections.skills, locale)}
          </h2>
          <div className="section-rule" />

          <div className="skills-grid">
            {SKILL_GROUPS.map((group, idx) => {
              const expanded = Boolean(expandedIds[group.id]);
              const dimmed =
                trackMode !== 'all' &&
                group.track !== 'all' &&
                group.track !== trackMode;

              return (
                <motion.div
                  key={group.id}
                  className={`skill-tile${expanded ? ' is-expanded' : ''}${
                    dimmed ? ' is-dimmed' : ''
                  }`}
                  tabIndex={0}
                  role="button"
                  aria-expanded={expanded}
                  onMouseMove={handleMouseMove}
                  onClick={() => toggleSkill(group.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleSkill(group.id);
                    }
                  }}
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: dimmed ? 0.48 : 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.48,
                    delay: idx * 0.05,
                    ease: EASE_OUT,
                  }}
                >
                  <div className="skill-tile-top">
                    <span className="skill-code">{group.code}</span>
                    <span className="skill-expand-hint" aria-hidden="true">
                      {expanded ? '−' : '+'}
                    </span>
                  </div>

                  <div className="skill-content">
                    <h3 className="skill-title">{pickText(group.title, locale)}</h3>
                    <p className="skill-desc">{group.stackSummary}</p>

                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.div
                          className="skill-extra"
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
                            duration: 0.38,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ul className="skill-detail-list">
                            {group.skills.map((item) => (
                              <li className="skill-detail-item" key={item.name}>
                                <strong>{item.name}：</strong>
                                {pickText(item.detail, locale)}
                              </li>
                            ))}
                          </ul>

                          <p>{pickText(group.applicationCase, locale)}</p>

                          <div className="skill-project-links">
                            {group.relatedProjectIds.map((pid) => {
                              const proj = projectById.get(pid);
                              if (!proj) return null;
                              return (
                                <button
                                  key={pid}
                                  type="button"
                                  className="skill-project-chip"
                                  onClick={() => onOpenProject(pid)}
                                >
                                  <span>{proj.code}</span>
                                  <ArrowUpRight size={12} strokeWidth={1.7} />
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <CredentialsShowcase
            locale={locale}
            trackMode={trackMode}
            onOpenCert={onOpenCert}
          />
        </div>
      </div>
    </section>
  );
}
