import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type PanInfo,
} from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import {
  CERTIFICATIONS,
  DESIGN_ARTWORK,
  UI_COPY,
  pickText,
} from '@/data/portfolioData';
import type { Locale, TrackMode } from '@/types/portfolio';

interface HeroCredentialDeckProps {
  locale: Locale;
  trackMode: TrackMode;
  onOpenCert: (certId: string) => void;
}

const TOTAL_SLIDES = 1 + CERTIFICATIONS.length;
const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const DRAG_DISTANCE_THRESHOLD = 55;
const DRAG_VELOCITY_THRESHOLD = 380;

export function HeroCredentialDeck({
  locale,
  trackMode,
  onOpenCert,
}: HeroCredentialDeckProps) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const prevTrackRef = useRef<TrackMode>(trackMode);
  const wasDraggingRef = useRef(false);
  const clearDragTimerRef = useRef<number | null>(null);
  const preloadedSetRef = useRef<Set<string>>(new Set());

  const preloadImage = useCallback((src: string) => {
    if (typeof window === 'undefined' || preloadedSetRef.current.has(src)) {
      return;
    }
    preloadedSetRef.current.add(src);
    const img = new window.Image();
    img.decoding = 'async';
    img.src = src;
  }, []);

  const preloadNextForIndex = useCallback(
    (idx: number) => {
      const nextIdx = (idx + 1) % TOTAL_SLIDES;
      if (nextIdx > 0) {
        const nextCert = CERTIFICATIONS[nextIdx - 1];
        if (nextCert) preloadImage(nextCert.imageSrc);
      }
      const prevIdx = (idx - 1 + TOTAL_SLIDES) % TOTAL_SLIDES;
      if (prevIdx > 0) {
        const prevCert = CERTIFICATIONS[prevIdx - 1];
        if (prevCert) preloadImage(prevCert.imageSrc);
      }
    },
    [preloadImage],
  );

  // Idle-time gentle preload of the first certification so initial Hero LCP stays untouched
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const firstCert = CERTIFICATIONS[0];
    if (!firstCert) return;

    const w = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number },
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof w.requestIdleCallback === 'function') {
      const id = w.requestIdleCallback(
        () => preloadImage(firstCert.imageSrc),
        { timeout: 2400 },
      );
      return () => w.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(
      () => preloadImage(firstCert.imageSrc),
      1600,
    );
    return () => window.clearTimeout(timer);
  }, [preloadImage]);

  // Clear drag-suppression timer on unmount
  useEffect(() => {
    return () => {
      if (clearDragTimerRef.current !== null) {
        window.clearTimeout(clearDragTimerRef.current);
      }
    };
  }, []);

  const goToIndex = useCallback(
    (nextIdx: number, explicitDir?: 1 | -1) => {
      const normalized = ((nextIdx % TOTAL_SLIDES) + TOTAL_SLIDES) % TOTAL_SLIDES;
      setActiveIndex((prev) => {
        if (prev === normalized) return prev;
        setDirection(explicitDir ?? (normalized > prev ? 1 : -1));
        return normalized;
      });
      preloadNextForIndex(normalized);
    },
    [preloadNextForIndex],
  );

  const stepNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((prev) => {
      const next = (prev + 1) % TOTAL_SLIDES;
      preloadNextForIndex(next);
      return next;
    });
  }, [preloadNextForIndex]);

  const stepPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((prev) => {
      const next = (prev - 1 + TOTAL_SLIDES) % TOTAL_SLIDES;
      preloadNextForIndex(next);
      return next;
    });
  }, [preloadNextForIndex]);

  // Sync automatically only when user switches trackMode (without locking manual browsing)
  useEffect(() => {
    if (prevTrackRef.current === trackMode) return;
    prevTrackRef.current = trackMode;

    if (trackMode === 'ai') {
      goToIndex(1, 1);
    } else {
      goToIndex(0, -1);
    }
  }, [trackMode, goToIndex]);

  const handleDragStart = () => {
    if (clearDragTimerRef.current !== null) {
      window.clearTimeout(clearDragTimerRef.current);
      clearDragTimerRef.current = null;
    }
    preloadNextForIndex(activeIndex);
  };

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (Math.abs(info.offset.x) > 8 || Math.abs(info.offset.y) > 8) {
      wasDraggingRef.current = true;
      clearDragTimerRef.current = window.setTimeout(() => {
        wasDraggingRef.current = false;
        clearDragTimerRef.current = null;
      }, 140);
    }

    if (
      info.offset.x < -DRAG_DISTANCE_THRESHOLD ||
      info.velocity.x < -DRAG_VELOCITY_THRESHOLD
    ) {
      stepNext();
    } else if (
      info.offset.x > DRAG_DISTANCE_THRESHOLD ||
      info.velocity.x > DRAG_VELOCITY_THRESHOLD
    ) {
      stepPrev();
    }
  };

  const activeCert = activeIndex > 0 ? CERTIFICATIONS[activeIndex - 1] : null;

  const handleCardActivate = () => {
    if (wasDraggingRef.current) return;
    if (activeCert) {
      onOpenCert(activeCert.id);
    } else {
      stepNext();
    }
  };

  const handleRegionKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepNext();
    }
  };

  const certCount = String(CERTIFICATIONS.length);
  const statusText = activeCert
    ? `${String(activeIndex).padStart(2, '0')} / ${String(
        CERTIFICATIONS.length,
      ).padStart(2, '0')} · ${activeCert.code} · ${activeCert.issuer.en.toUpperCase()}`
    : pickText(UI_COPY.heroDeck.coverStatus, locale).replace('{count}', certCount);
  const coverOpenAriaText = pickText(
    UI_COPY.heroDeck.coverOpenAria,
    locale,
  ).replace('{count}', certCount);

  const isQuantCover = trackMode === 'quant' && activeIndex === 0;

  return (
    <div
      className="hero-folio-wrap"
      role="region"
      aria-roledescription="carousel"
      aria-label={pickText(UI_COPY.heroDeck.regionLabel, locale)}
      onPointerEnter={() => preloadNextForIndex(activeIndex)}
      onFocus={() => preloadNextForIndex(activeIndex)}
      onKeyDown={handleRegionKeyDown}
    >
      <div className="hero-folio-stage">
        {/* Architectural stepped warm-stone backing sheets (no rotation, zero color bleed) */}
        <div className="hero-folio-sheet hero-folio-back-2" aria-hidden="true" />
        <div className="hero-folio-sheet hero-folio-back-1" aria-hidden="true" />

        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          <motion.div
            key={activeCert ? activeCert.id : 'hero-cover'}
            custom={direction}
            className={`hero-folio-card${
              activeCert ? ' is-cert' : ' is-cover'
            }`}
            role="button"
            tabIndex={0}
            aria-label={
              activeCert
                ? `${pickText(activeCert.title, locale)} — ${pickText(
                    UI_COPY.heroDeck.certInspectHint,
                    locale,
                  )}`
                : coverOpenAriaText
            }
            drag={prefersReduced ? false : 'x'}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.22}
            dragDirectionLock
            style={{ touchAction: 'pan-y' }}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onClick={handleCardActivate}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                handleCardActivate();
              }
            }}
            initial={
              prefersReduced
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    x: direction > 0 ? 28 : -28,
                    scale: 0.975,
                  }
            }
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={
              prefersReduced
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    x: direction > 0 ? -48 : 48,
                    scale: 0.985,
                  }
            }
            transition={
              prefersReduced
                ? { duration: 0.14 }
                : { duration: 0.34, ease: EASE_OUT }
            }
          >
            {activeCert ? (
              <>
                <div
                  className={`hero-folio-cert-visual ${
                    activeCert.format === 'certificate'
                      ? 'is-certificate'
                      : 'is-badge'
                  }`}
                >
                  <img
                    src={activeCert.imageSrc}
                    alt={pickText(activeCert.imageAlt, locale)}
                    width={activeCert.imageWidth}
                    height={activeCert.imageHeight}
                    decoding="async"
                    draggable={false}
                  />
                </div>

                <div className="hero-folio-cert-caption">
                  <div className="hero-folio-cert-main">
                    <span className="hero-folio-cert-code">
                      {activeCert.code}
                    </span>
                    <span className="hero-folio-cert-title">
                      {pickText(activeCert.title, locale)}
                    </span>
                  </div>
                  <span className="hero-folio-cert-hint" aria-hidden="true">
                    <span>
                      {pickText(UI_COPY.heroDeck.certInspectHint, locale)}
                    </span>
                    <Maximize2 size={12} strokeWidth={1.6} />
                  </span>
                </div>
              </>
            ) : (
              <motion.img
                className="hero-sculpture-img"
                src={DESIGN_ARTWORK.heroSculpture}
                alt="Frosted translucent architectural glass polygons"
                fetchPriority="high"
                decoding="async"
                draggable={false}
                initial={prefersReduced ? false : { opacity: 0.85, scale: 1.03 }}
                animate={{ opacity: 0.9, scale: 1 }}
                transition={{ duration: 0.75, ease: EASE_OUT }}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Minimal exterior control bar directly underneath — never occludes the sculpture */}
      <div className="hero-folio-bar">
        <div
          className={`hero-folio-status${isQuantCover ? ' is-subtle' : ''}`}
          aria-live="polite"
        >
          {statusText}
        </div>

        <div className="hero-folio-controls">
          <div className="hero-folio-dots">
            {Array.from({ length: TOTAL_SLIDES }, (_, idx) => {
              const isActive = idx === activeIndex;
              const dotCert = idx > 0 ? CERTIFICATIONS[idx - 1] : null;
              const label = dotCert
                ? `${pickText(UI_COPY.heroDeck.dotCertPrefix, locale)} ${
                    dotCert.code
                  }: ${pickText(dotCert.title, locale)}`
                : pickText(UI_COPY.heroDeck.dotCover, locale);

              return (
                <button
                  key={dotCert ? dotCert.id : 'dot-cover'}
                  type="button"
                  className={`hero-folio-dot${isActive ? ' is-active' : ''}`}
                  aria-label={label}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => goToIndex(idx)}
                >
                  <span className="hero-folio-dot-bar" aria-hidden="true" />
                </button>
              );
            })}
          </div>

          <div className="hero-folio-nav">
            <button
              type="button"
              className="hero-folio-nav-btn"
              onClick={stepPrev}
              aria-label={pickText(UI_COPY.heroDeck.prevSlide, locale)}
            >
              <ChevronLeft size={14} strokeWidth={1.6} />
            </button>
            <button
              type="button"
              className="hero-folio-nav-btn"
              onClick={stepNext}
              aria-label={pickText(UI_COPY.heroDeck.nextSlide, locale)}
            >
              <ChevronRight size={14} strokeWidth={1.6} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
