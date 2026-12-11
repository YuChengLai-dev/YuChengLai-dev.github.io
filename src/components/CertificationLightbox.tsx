import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  X,
} from 'lucide-react';
import { CERTIFICATIONS, PROJECTS, UI_COPY, pickText } from '@/data/portfolioData';
import type { CertificationItem, Locale } from '@/types/portfolio';

interface CertificationLightboxProps {
  cert: CertificationItem | null;
  locale: Locale;
  onClose: () => void;
  onSelectCert: (certId: string) => void;
  onOpenProject: (projectId: string) => void;
}

const LIGHTBOX_SPRING = {
  type: 'spring' as const,
  stiffness: 300,
  damping: 28,
  mass: 0.85,
};

export function CertificationLightbox({
  cert,
  locale,
  onClose,
  onSelectCert,
  onOpenProject,
}: CertificationLightboxProps) {
  const prefersReduced = useReducedMotion();
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const skipRestoreFocusRef = useRef(false);
  const wasOpenRef = useRef(false);

  // Manage focus entry & restoration when opening/closing lightbox
  useEffect(() => {
    if (cert && !wasOpenRef.current) {
      wasOpenRef.current = true;
      skipRestoreFocusRef.current = false;
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      const timer = window.setTimeout(() => {
        closeBtnRef.current?.focus();
      }, 30);
      return () => window.clearTimeout(timer);
    }

    if (!cert && wasOpenRef.current) {
      wasOpenRef.current = false;
      const toRestore = previousFocusRef.current;
      previousFocusRef.current = null;
      if (!skipRestoreFocusRef.current && toRestore && toRestore.isConnected) {
        toRestore.focus();
      }
      skipRestoreFocusRef.current = false;
    }
  }, [cert]);

  // Lock body scroll while open
  useEffect(() => {
    if (!cert) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [cert]);

  // Keyboard navigation: Esc, ArrowLeft, ArrowRight
  useEffect(() => {
    if (!cert) return;
    const idx = CERTIFICATIONS.findIndex((c) => c.id === cert.id);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        const prev =
          CERTIFICATIONS[(idx - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length];
        onSelectCert(prev.id);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        const next = CERTIFICATIONS[(idx + 1) % CERTIFICATIONS.length];
        onSelectCert(next.id);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [cert, onClose, onSelectCert]);

  if (typeof document === 'undefined') return null;

  const currentIdx = cert
    ? CERTIFICATIONS.findIndex((c) => c.id === cert.id)
    : -1;
  const prevCert =
    currentIdx >= 0
      ? CERTIFICATIONS[
          (currentIdx - 1 + CERTIFICATIONS.length) % CERTIFICATIONS.length
        ]
      : null;
  const nextCert =
    currentIdx >= 0
      ? CERTIFICATIONS[(currentIdx + 1) % CERTIFICATIONS.length]
      : null;

  const projectById = new Map(PROJECTS.map((p) => [p.id, p]));

  return createPortal(
    <AnimatePresence>
      {cert && (
        <motion.div
          key="cert-lightbox"
          className="lightbox-overlay cert-lightbox-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cert-lightbox-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
        >
          <button
            ref={closeBtnRef}
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label={pickText(UI_COPY.credentials.closeLightbox, locale)}
          >
            <X className="icon" strokeWidth={1.6} />
          </button>

          <div
            className="cert-lightbox-shell"
            onClick={(e) => e.stopPropagation()}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={cert.id}
                className="cert-lightbox-stage"
                initial={
                  prefersReduced ? false : { opacity: 0, scale: 0.96, y: 10 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  prefersReduced
                    ? undefined
                    : { opacity: 0, scale: 0.97, y: -6 }
                }
                transition={
                  prefersReduced ? { duration: 0.12 } : LIGHTBOX_SPRING
                }
              >
                {cert.format === 'certificate' ? (
                  <img
                    className="lightbox-img cert-lightbox-cert-img"
                    src={cert.imageSrc}
                    alt={pickText(cert.imageAlt, locale)}
                    width={cert.imageWidth}
                    height={cert.imageHeight}
                  />
                ) : (
                  <div className="cert-lightbox-badge-stage">
                    <img
                      className="cert-lightbox-badge-img"
                      src={cert.imageSrc}
                      alt={pickText(cert.imageAlt, locale)}
                      width={cert.imageWidth}
                      height={cert.imageHeight}
                    />
                  </div>
                )}

                <div className="cert-lightbox-panel">
                  <div className="cert-lightbox-topbar">
                    <div className="cert-lightbox-index">
                      <span>
                        {String(currentIdx + 1).padStart(2, '0')} /{' '}
                        {String(CERTIFICATIONS.length).padStart(2, '0')}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{cert.code}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pickText(cert.issuer, locale)}</span>
                    </div>

                    <div className="cert-lightbox-nav">
                      {prevCert && (
                        <button
                          type="button"
                          className="cert-lightbox-nav-btn"
                          onClick={() => onSelectCert(prevCert.id)}
                          aria-label={pickText(UI_COPY.credentials.prev, locale)}
                        >
                          <ChevronLeft size={14} strokeWidth={1.6} />
                          <span>{pickText(UI_COPY.credentials.prev, locale)}</span>
                        </button>
                      )}
                      {nextCert && (
                        <button
                          type="button"
                          className="cert-lightbox-nav-btn"
                          onClick={() => onSelectCert(nextCert.id)}
                          aria-label={pickText(UI_COPY.credentials.next, locale)}
                        >
                          <span>{pickText(UI_COPY.credentials.next, locale)}</span>
                          <ChevronRight size={14} strokeWidth={1.6} />
                        </button>
                      )}
                    </div>
                  </div>

                  <h3 id="cert-lightbox-title" className="cert-lightbox-title">
                    {pickText(cert.title, locale)}
                  </h3>
                  {locale === 'zh' && cert.title.en !== cert.title.zh && (
                    <div className="cert-lightbox-en-sub">{cert.title.en}</div>
                  )}

                  <p className="cert-lightbox-summary">
                    {pickText(cert.summary, locale)}
                  </p>

                  <div className="cert-lightbox-facts">
                    <span className="cert-lightbox-fact">
                      {cert.issuedDateFull
                        ? `${pickText(UI_COPY.credentials.issuedLabel, locale)}: ${pickText(
                            cert.issuedDateFull,
                            locale,
                          )}`
                        : `${pickText(UI_COPY.credentials.badgeLabel, locale)} · ${pickText(
                            UI_COPY.credentials.badgeLabelFull,
                            locale,
                          )}`}
                    </span>
                    {cert.recipient && (
                      <span className="cert-lightbox-fact">
                        {pickText(UI_COPY.credentials.recipientLabel, locale)}:{' '}
                        {cert.recipient}
                      </span>
                    )}
                  </div>

                  <div className="cert-lightbox-actions">
                    <div className="cert-lightbox-ext-group">
                      {cert.verifyUrl && (
                        <a
                          className="btn btn-sm cert-lightbox-verify-btn"
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <span>
                            {pickText(
                              UI_COPY.credentials.verifyOfficial,
                              locale,
                            )}
                          </span>
                          <ExternalLink size={13} strokeWidth={1.7} />
                        </a>
                      )}
                      {cert.pdfSrc && (
                        <a
                          className="btn btn-sm cert-lightbox-pdf-btn"
                          href={cert.pdfSrc}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FileText size={13} strokeWidth={1.6} />
                          <span>
                            {pickText(UI_COPY.credentials.openPdf, locale)}
                          </span>
                        </a>
                      )}
                    </div>

                    {cert.relatedProjectIds.length > 0 && (
                      <div className="cert-lightbox-projects">
                        <span className="cert-lightbox-projects-lbl">
                          {pickText(
                            UI_COPY.credentials.relatedProjectsLabel,
                            locale,
                          )}
                        </span>
                        <div className="cert-lightbox-project-chips">
                          {cert.relatedProjectIds.map((pid) => {
                            const proj = projectById.get(pid);
                            if (!proj) return null;
                            return (
                              <button
                                key={pid}
                                type="button"
                                className="skill-project-chip"
                                onClick={() => {
                                  skipRestoreFocusRef.current = true;
                                  onClose();
                                  onOpenProject(pid);
                                }}
                              >
                                <span>{proj.code}</span>
                                <ArrowUpRight size={12} strokeWidth={1.7} />
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
