import { Globe, Search } from 'lucide-react';
import { PROFILE, UI_COPY, pickText } from '@/data/portfolioData';
import type { Locale } from '@/types/portfolio';

interface HeaderProps {
  locale: Locale;
  onToggleLocale: () => void;
  onOpenSearch: () => void;
}

export function Header({ locale, onToggleLocale, onOpenSearch }: HeaderProps) {
  return (
    <header className="site-header" id="top">
      <a className="header-left" href="#top">
        <div className="avatar-wrap">
          <img
            src={PROFILE.avatarUrl}
            alt={`${PROFILE.name.zh} ${PROFILE.name.en}`}
          />
        </div>
        <div className="identity-text">
          <span className="identity-name">{pickText(PROFILE.name, locale)}</span>
          <span className="identity-sub">{pickText(PROFILE.headerRole, locale)}</span>
        </div>
      </a>

      <nav className="header-nav" aria-label="Primary Navigation">
        <a className="nav-link" href="#about">
          {pickText(UI_COPY.nav.about, locale)}
        </a>
        <a className="nav-link" href="#experience">
          {pickText(UI_COPY.nav.experience, locale)}
        </a>
        <a className="nav-link" href="#skills">
          {pickText(UI_COPY.nav.skills, locale)}
        </a>
        <a
          className="nav-link"
          href="#certifications"
          aria-label={locale === 'en' ? 'Certifications' : undefined}
        >
          {pickText(UI_COPY.nav.certifications, locale)}
        </a>
        <a className="nav-link" href="#projects">
          {pickText(UI_COPY.nav.projects, locale)}
        </a>
        <a className="nav-link" href="#contact">
          {pickText(UI_COPY.nav.contact, locale)}
        </a>
      </nav>

      <div className="header-right">
        <button
          className="search-trigger"
          type="button"
          onClick={onOpenSearch}
          aria-label={pickText(UI_COPY.nav.search, locale)}
        >
          <Search className="icon" strokeWidth={1.5} />
          <span>{pickText(UI_COPY.nav.search, locale)}</span>
          <kbd className="search-kbd">⌘K</kbd>
        </button>

        <button
          className="lang-toggle"
          type="button"
          onClick={onToggleLocale}
          aria-label="Switch Language"
        >
          <Globe className="icon" strokeWidth={1.5} />
          <span>{locale === 'zh' ? '繁中' : 'EN'}</span>
          <span className="lang-badge">{locale === 'zh' ? 'EN' : '繁中'}</span>
        </button>

        <a
          className="github-link"
          href={PROFILE.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg className="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2C6.48 2 2 6.58 2 12.26c0 4.54 2.87 8.39 6.84 9.75.5.09.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05a9.35 9.35 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.26 10.26 0 0 0 22 12.26C22 6.58 17.52 2 12 2z" />
          </svg>
          <span>GitHub</span>
        </a>
      </div>
    </header>
  );
}
