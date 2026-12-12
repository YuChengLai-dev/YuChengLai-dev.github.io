import { motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, Maximize2 } from 'lucide-react';
import { CERTIFICATIONS, UI_COPY, pickText } from '@/data/portfolioData';
import type { Locale, TrackMode } from '@/types/portfolio';

interface CredentialsShowcaseProps {
  locale: Locale;
  trackMode: TrackMode;
  onOpenCert: (certId: string) => void;
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function CredentialsShowcase({
  locale,
  trackMode,
  onOpenCert,
}: CredentialsShowcaseProps) {
  const prefersReduced = useReducedMotion();
  const isQuantTrack = trackMode === 'quant';
  const hasFeaturedLead =
    CERTIFICATIONS.length % 2 === 1 && CERTIFICATIONS.length > 1;

  return (
    <div className="credentials-wrap" id="certifications">
      <div className="credentials-head">
        <div>
          <div className="rail-code">
            {pickText(UI_COPY.credentials.eyebrow, locale)}
          </div>
          <h3 className="credentials-title">
            {pickText(UI_COPY.credentials.title, locale)}
          </h3>
        </div>
        <span className="credentials-hint">
          {pickText(
            isQuantTrack
              ? UI_COPY.credentials.quantDimmedHint
              : UI_COPY.credentials.hint,
            locale,
          )}
        </span>
      </div>

      <div className="credentials-grid">
        {CERTIFICATIONS.map((cert, idx) => {
          const dimmed =
            trackMode !== 'all' &&
            cert.track !== 'all' &&
            cert.track !== trackMode;
          const isCert = cert.format === 'certificate';
          const isFeatured = hasFeaturedLead && idx === 0;

          return (
            <motion.div
              key={cert.id}
              className={`credential-card-motion${isFeatured ? ' is-featured' : ''}`}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.44,
                delay: idx * 0.05,
                ease: EASE_OUT,
              }}
            >
              <article
                className={`credential-card${dimmed ? ' is-dimmed' : ''}${
                  isFeatured ? ' is-featured' : ''
                }`}
              >
                <button
                  type="button"
                  className={`credential-mat ${isCert ? 'is-certificate' : 'is-badge'}`}
                  onClick={() => onOpenCert(cert.id)}
                  aria-label={`${pickText(cert.title, locale)} — ${pickText(
                    UI_COPY.credentials.inspectDetail,
                    locale,
                  )}`}
                >
                  <img
                    src={cert.imageSrc}
                    alt={pickText(cert.imageAlt, locale)}
                    width={cert.imageWidth}
                    height={cert.imageHeight}
                    loading="lazy"
                    decoding="async"
                  />
                  <span className="visual-gallery-zoom" aria-hidden="true">
                    <Maximize2 size={11} strokeWidth={1.6} />
                  </span>
                </button>

                <div className="credential-footer">
                  <div className="credential-meta-row">
                    <span className="credential-code">
                      {cert.code} · {pickText(cert.issuer, locale)}
                    </span>
                    <span className="credential-date">
                      {cert.issuedDate ? (
                        isFeatured ? (
                          <>
                            <span className="credential-latest-tag">
                              {pickText(UI_COPY.credentials.latestBadge, locale)}
                              <span className="credential-latest-sep" aria-hidden="true">
                                {' · '}
                              </span>
                            </span>
                            {pickText(cert.issuedDate, locale)}
                          </>
                        ) : (
                          pickText(cert.issuedDate, locale)
                        )
                      ) : (
                        pickText(UI_COPY.credentials.badgeShort, locale)
                      )}
                    </span>
                  </div>

                  <h4 className="credential-title">
                    {pickText(cert.title, locale)}
                  </h4>

                  {isFeatured && (
                    <p className="credential-summary">
                      {pickText(cert.summary, locale)}
                    </p>
                  )}

                  <div className="credential-actions">
                    {cert.verifyUrl ? (
                      <a
                        className="credential-verify-link"
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>
                          {pickText(UI_COPY.credentials.verifyShort, locale)}
                        </span>
                        <ExternalLink size={12} strokeWidth={1.7} />
                      </a>
                    ) : (
                      <span className="credential-badge-tag">
                        {pickText(UI_COPY.credentials.badgeTagShort, locale)}
                      </span>
                    )}

                    <button
                      type="button"
                      className="credential-inspect-btn"
                      onClick={() => onOpenCert(cert.id)}
                    >
                      <span>
                        {pickText(UI_COPY.credentials.inspectShort, locale)}
                      </span>
                      <Maximize2 size={11} strokeWidth={1.6} />
                    </button>
                  </div>
                </div>
              </article>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
