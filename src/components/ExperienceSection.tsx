import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { TIMELINE, UI_COPY, pickText } from '@/data/portfolioData';
import type { Locale } from '@/types/portfolio';

interface ExperienceSectionProps {
  locale: Locale;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ExperienceSection({ locale }: ExperienceSectionProps) {
  const prefersReduced = useReducedMotion();
  const [openMap, setOpenMap] = useState<Record<string, boolean>>({
    'edu-scu': true,
  });

  const toggleItem = (id: string) => {
    setOpenMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section className="page-section is-experience" id="experience">
      <div className="section-layout">
        <div className="rail-code">SEC.02 / EXPERIENCE</div>
        <div>
          <h2 className="section-heading">
            {pickText(UI_COPY.sections.experience, locale)}
          </h2>
          <div className="section-rule" />

          <div className="timeline-list">
            {TIMELINE.map((entry, idx) => {
              const isOpen = Boolean(openMap[entry.id]);
              return (
                <motion.div
                  key={entry.id}
                  className="timeline-entry"
                  initial={prefersReduced ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.44,
                    delay: idx * 0.05,
                    ease: EASE_OUT,
                  }}
                >
                  <div className="timeline-date">
                    {pickText(entry.dateLabel, locale)}
                  </div>
                  <div>
                    <h3 className="timeline-title">
                      {pickText(entry.title, locale)}
                    </h3>
                    <div className="timeline-org">
                      {pickText(entry.organization, locale)}
                    </div>
                    <p className="timeline-body">
                      {pickText(entry.summary, locale)}
                    </p>

                    <button
                      className="disclosure-btn"
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleItem(entry.id)}
                    >
                      <span className="disclosure-left">
                        <svg
                          className="disclosure-tri"
                          viewBox="0 0 10 10"
                          aria-hidden="true"
                        >
                          <polygon points="2,1 9,5 2,9" />
                        </svg>
                        <span className="disclosure-label">
                          {pickText(entry.disclosureLabel, locale)}
                        </span>
                      </span>
                      <span className="disclosure-sign" aria-hidden="true">
                        {isOpen ? '−' : '+'}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          className="disclosure-panel"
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
                        >
                          <ul className="disclosure-list">
                            {entry.details.map((bullet, bIdx) => (
                              <li key={bIdx}>{pickText(bullet, locale)}</li>
                            ))}
                          </ul>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
