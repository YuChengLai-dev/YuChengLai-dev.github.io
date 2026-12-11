import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Search } from 'lucide-react';
import {
  CERTIFICATIONS,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  TIMELINE,
  UI_COPY,
  pickText,
} from '@/data/portfolioData';
import type { Locale } from '@/types/portfolio';

interface CommandPaletteProps {
  isOpen: boolean;
  locale: Locale;
  onClose: () => void;
  onOpenProject: (projectId: string) => void;
  onOpenCert: (certId: string) => void;
  onToggleLocale: () => void;
  onShowToast: (msg: string) => void;
}

interface SearchEntry {
  id: string;
  type: string;
  title: string;
  keywords: string;
  action: () => void;
}

export function CommandPalette({
  isOpen,
  locale,
  onClose,
  onOpenProject,
  onOpenCert,
  onToggleLocale,
  onShowToast,
}: CommandPaletteProps) {
  const prefersReduced = useReducedMotion();
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setActiveIdx(0);
    const t = window.setTimeout(() => inputRef.current?.focus(), 40);
    return () => window.clearTimeout(t);
  }, [isOpen]);

  const items = useMemo<SearchEntry[]>(() => {
    const projectItems: SearchEntry[] = PROJECTS.map((p) => ({
      id: `p-${p.id}`,
      type: p.code,
      title: pickText(p.title, locale),
      keywords: [
        p.title.zh,
        p.title.en,
        p.summary.zh,
        p.summary.en,
        p.tags.join(' '),
        p.metaPills.join(' '),
      ]
        .join(' ')
        .toLowerCase(),
      action: () => onOpenProject(p.id),
    }));

    const skillItems: SearchEntry[] = SKILL_GROUPS.map((s) => ({
      id: `s-${s.id}`,
      type: s.code,
      title: pickText(s.title, locale),
      keywords: `${s.title.zh} ${s.title.en} ${s.stackSummary}`.toLowerCase(),
      action: () => {
        window.location.hash = '#skills';
      },
    }));

    const certItems: SearchEntry[] = CERTIFICATIONS.map((c) => ({
      id: `c-${c.id}`,
      type: c.code,
      title: `${pickText(c.issuer, locale)} · ${pickText(c.title, locale)}`,
      keywords: [
        c.code,
        c.issuer.zh,
        c.issuer.en,
        c.title.zh,
        c.title.en,
        c.summary.zh,
        c.summary.en,
        ...c.keywords,
      ]
        .join(' ')
        .toLowerCase(),
      action: () => {
        const el = document.getElementById('certifications');
        if (el) {
          el.scrollIntoView({
            behavior: prefersReduced ? 'auto' : 'smooth',
            block: 'start',
          });
        } else {
          window.location.hash = '#certifications';
        }
        onOpenCert(c.id);
      },
    }));

    const expItems: SearchEntry[] = TIMELINE.map((t) => ({
      id: `t-${t.id}`,
      type: t.code,
      title: `${pickText(t.organization, locale)} · ${pickText(t.title, locale)}`,
      keywords: `${t.organization.zh} ${t.organization.en} ${t.title.zh} ${t.title.en}`.toLowerCase(),
      action: () => {
        window.location.hash = '#experience';
      },
    }));

    const quickActions: SearchEntry[] = [
      {
        id: 'act-lang',
        type: 'ACTION',
        title:
          locale === 'zh'
            ? '切換語言為 English (EN)'
            : 'Switch Language to 繁體中文',
        keywords: 'language english chinese 語言 切換 繁中 en',
        action: onToggleLocale,
      },
      {
        id: 'act-email',
        type: 'ACTION',
        title:
          locale === 'zh'
            ? `複製聯絡信箱 (${PROFILE.email})`
            : `Copy Email (${PROFILE.email})`,
        keywords: 'email mail contact copy 信箱 聯絡',
        action: () => {
          navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
          onShowToast(pickText(UI_COPY.contact.emailCopied, locale));
        },
      },
    ];

    const aboutItem: SearchEntry = {
      id: 'sec-about',
      type: 'SEC.01',
      title:
        locale === 'zh'
          ? '自我介紹（跨界定位・解題哲學・團隊日常）'
          : 'About Me (Identity · Problem Solving · Beyond Code)',
      keywords: 'about bio intro 自我介紹 關於我 賴宥丞 charles 羽球',
      action: () => {
        window.location.hash = '#about';
      },
    };

    return [
      aboutItem,
      ...projectItems,
      ...certItems,
      ...skillItems,
      ...expItems,
      ...quickActions,
    ];
  }, [locale, onOpenCert, onOpenProject, onToggleLocale, onShowToast, prefersReduced]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) || item.keywords.includes(q),
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIdx((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0,
        );
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault();
        onClose();
        filtered[activeIdx].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, filtered, activeIdx, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="search-backdrop"
            className="drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
          />
          <motion.div
            key="search-modal"
            className="search-modal"
            role="dialog"
            aria-modal="true"
            aria-label={pickText(UI_COPY.nav.search, locale)}
            initial={
              prefersReduced
                ? { opacity: 0, x: '-50%' }
                : { opacity: 0, x: '-50%', scale: 0.96, y: -6 }
            }
            animate={{ opacity: 1, x: '-50%', scale: 1, y: 0 }}
            exit={
              prefersReduced
                ? { opacity: 0, x: '-50%' }
                : { opacity: 0, x: '-50%', scale: 0.96, y: -6 }
            }
            transition={{ duration: 0.18 }}
          >
            <div className="search-input-row">
              <Search className="icon" strokeWidth={1.5} />
              <input
                ref={inputRef}
                className="search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={pickText(UI_COPY.search.placeholder, locale)}
              />
            </div>

            <div className="search-results">
              {filtered.length === 0 ? (
                <div className="search-empty">
                  {pickText(UI_COPY.search.empty, locale)}
                </div>
              ) : (
                filtered.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`search-item${
                      idx === activeIdx ? ' is-active' : ''
                    }`}
                    onMouseEnter={() => setActiveIdx(idx)}
                    onClick={() => {
                      onClose();
                      item.action();
                    }}
                  >
                    <span>{item.title}</span>
                    <span className="rail-code">{item.type}</span>
                  </button>
                ))
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
