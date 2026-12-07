import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  DESIGN_ARTWORK,
  PROFILE,
  UI_COPY,
  pickText,
} from '@/data/portfolioData';
import type { Locale, TrackMode } from '@/types/portfolio';

interface HeroSectionProps {
  locale: Locale;
  trackMode: TrackMode;
  onSelectTrack: (track: TrackMode) => void;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function HeroSection({
  locale,
  trackMode,
  onSelectTrack,
}: HeroSectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <section className="hero-section">
      <div className="hero-grid">
        <div className="hero-copy">
          <div
            className="track-switcher"
            role="tablist"
            aria-label={locale === 'zh' ? '雙軌視角切換器' : 'Dual-Track Switcher'}
          >
            {UI_COPY.tracks.map((track) => {
              const active = trackMode === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`track-pill${active ? ' is-active' : ''}`}
                  onClick={() => onSelectTrack(track.id)}
                >
                  {active && (
                    <motion.span
                      layoutId="hero-track-pill-bg"
                      className="track-pill-bg"
                      transition={
                        prefersReduced
                          ? { duration: 0.01 }
                          : { type: 'spring', stiffness: 420, damping: 34 }
                      }
                    />
                  )}
                  {pickText(track.label, locale)}
                </button>
              );
            })}
          </div>

          <h1 className="hero-headline">
            <span className="hero-line-mask">
              <motion.span
                className="hero-line-inner accent-text"
                initial={prefersReduced ? false : { y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: EASE_OUT }}
              >
                {pickText(PROFILE.heroLine1, locale)}
              </motion.span>
            </span>
            <span className="hero-line-mask">
              <motion.span
                className="hero-line-inner"
                initial={prefersReduced ? false : { y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, delay: 0.09, ease: EASE_OUT }}
              >
                ×
              </motion.span>
            </span>
            <span className="hero-line-mask">
              <motion.span
                className="hero-line-inner accent-text"
                initial={prefersReduced ? false : { y: '105%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, delay: 0.18, ease: EASE_OUT }}
              >
                {pickText(PROFILE.heroLine3, locale)}
              </motion.span>
            </span>
          </h1>

          <AnimatePresence mode="wait">
            <motion.p
              key={`${trackMode}-${locale}`}
              className="hero-subline"
              initial={prefersReduced ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: 0.28, ease: EASE_OUT }}
            >
              {pickText(PROFILE.heroSubByTrack[trackMode], locale)}
            </motion.p>
          </AnimatePresence>

          <motion.div
            className="hero-actions"
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.35 }}
          >
            <a className="btn" href="#projects">
              <span>{pickText(UI_COPY.hero.ctaProjects, locale)}</span>
              <ArrowUpRight className="icon btn-arrow" strokeWidth={1.5} />
            </a>
            <a className="btn" href="#contact">
              <span>{pickText(UI_COPY.hero.ctaContact, locale)}</span>
              <ArrowUpRight className="icon btn-arrow" strokeWidth={1.5} />
            </a>
          </motion.div>
        </div>

        <div className="hero-sculpture-well">
          <motion.img
            className="hero-sculpture-img"
            src={DESIGN_ARTWORK.heroSculpture}
            alt="Frosted translucent architectural glass polygons"
            initial={prefersReduced ? false : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 0.9, scale: 1 }}
            transition={{ duration: 0.9, ease: EASE_OUT }}
          />
        </div>
      </div>
    </section>
  );
}
