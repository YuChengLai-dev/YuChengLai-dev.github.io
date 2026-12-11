import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, Download, Mail } from 'lucide-react';
import { useState } from 'react';
import {
  DESIGN_ARTWORK,
  PROFILE,
  RESUME_FILES,
  UI_COPY,
  pickText,
} from '@/data/portfolioData';
import type { Locale } from '@/types/portfolio';

interface ContactSectionProps {
  locale: Locale;
  onShowToast: (message: string) => void;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function ContactSection({ locale, onShowToast }: ContactSectionProps) {
  const prefersReduced = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      onShowToast(pickText(UI_COPY.contact.emailCopied, locale));
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      onShowToast(PROFILE.email);
    }
  };

  return (
    <>
      <section className="page-section is-contact" id="contact">
        <div className="section-layout">
          <div className="rail-code">SEC.05 / CONTACT</div>
          <div>
            <div className="contact-top-rule" />
            <div className="contact-grid">
              <div>
                <h2 className="contact-heading">
                  {pickText(UI_COPY.sections.contactHeading, locale)}
                </h2>
                <p className="contact-sub">
                  {pickText(UI_COPY.sections.contactSub, locale)}
                </p>

                <div className="contact-email-row">
                  <a className="contact-email" href={`mailto:${PROFILE.email}`}>
                    <Mail className="icon" strokeWidth={1.5} />
                    <span>{PROFILE.email}</span>
                  </a>
                  <button
                    type="button"
                    className="contact-email"
                    onClick={handleCopyEmail}
                  >
                    {copied ? (
                      <Check className="icon" strokeWidth={1.6} />
                    ) : (
                      <Copy className="icon" strokeWidth={1.5} />
                    )}
                    <span>{pickText(UI_COPY.contact.copyEmail, locale)}</span>
                  </button>
                </div>

                <div className="contact-details">
                  <div>
                    <div className="detail-label">LOCATION</div>
                    <div className="detail-value">
                      {pickText(PROFILE.location, locale)}
                    </div>
                  </div>
                  <div>
                    <div className="detail-label">GITHUB</div>
                    <div className="detail-value">
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        {PROFILE.githubHandle}
                      </a>
                    </div>
                  </div>

                  {RESUME_FILES.map((cv) => (
                    <div key={cv.id}>
                      <div className="detail-label">CV · PDF</div>
                      <a
                        className="cv-link"
                        href={cv.href}
                        download={cv.fileName}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() =>
                          onShowToast(
                            pickText(
                              cv.track === 'ai'
                                ? UI_COPY.contact.cvDownloadToastAi
                                : UI_COPY.contact.cvDownloadToastQuant,
                              locale,
                            ),
                          )
                        }
                      >
                        <Download className="icon" strokeWidth={1.5} />
                        <span>{pickText(cv.label, locale)}</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              <motion.div
                className="contact-sculpture-wrap"
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.9, ease: EASE_OUT }}
              >
                <img
                  src={DESIGN_ARTWORK.contactSculpture}
                  alt="Upright angular frosted glass prisms"
                  loading="lazy"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-top">
          <div className="footer-brand">
            <span className="footer-avatar">CL</span>
            <span>{pickText(PROFILE.footerBrand, locale)}</span>
          </div>
          <div className="footer-links">
            <a href="#about">{pickText(UI_COPY.nav.about, locale)}</a>
            <a href="#experience">{pickText(UI_COPY.nav.experience, locale)}</a>
            <a href="#skills">{pickText(UI_COPY.nav.skills, locale)}</a>
            <a
              href="#certifications"
              aria-label={locale === 'en' ? 'Certifications' : undefined}
            >
              {pickText(UI_COPY.nav.certifications, locale)}
            </a>
            <a href="#projects">{pickText(UI_COPY.nav.projects, locale)}</a>
            <a href="#contact">{pickText(UI_COPY.nav.contact, locale)}</a>
            <a href="#top">Back to top ↑</a>
          </div>
        </div>
        <div className="footer-copy">
          © 2026 Charles Lai (賴宥丞). Built with intention.
        </div>
      </footer>
    </>
  );
}
