import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ABOUT_DATA,
  CERTIFICATIONS,
  PROFILE,
  PROJECTS,
  RESUME_FILES,
  SKILL_GROUPS,
  TIMELINE,
  UI_COPY,
} from '@/data/portfolioData';

const PUBLIC_DIR = path.resolve(__dirname, '../../../public');

function assertBilingualObject(value: unknown, trail = 'root') {
  if (!value || typeof value !== 'object') return;
  if (Array.isArray(value)) {
    value.forEach((item, idx) => assertBilingualObject(item, `${trail}[${idx}]`));
    return;
  }
  const obj = value as Record<string, unknown>;
  if ('zh' in obj && 'en' in obj) {
    expect(typeof obj.zh, `${trail}.zh`).toBe('string');
    expect(typeof obj.en, `${trail}.en`).toBe('string');
    expect((obj.zh as string).trim().length, `${trail}.zh non-empty`).toBeGreaterThan(0);
    expect((obj.en as string).trim().length, `${trail}.en non-empty`).toBeGreaterThan(0);
    return;
  }
  for (const [k, v] of Object.entries(obj)) {
    assertBilingualObject(v, `${trail}.${k}`);
  }
}

describe('Portfolio Data Integrity & Privacy', () => {
  it('has complete non-empty Traditional Chinese and English copy everywhere', () => {
    assertBilingualObject(PROFILE, 'PROFILE');
    assertBilingualObject(ABOUT_DATA, 'ABOUT_DATA');
    assertBilingualObject(UI_COPY, 'UI_COPY');
    assertBilingualObject(PROJECTS, 'PROJECTS');
    assertBilingualObject(SKILL_GROUPS, 'SKILL_GROUPS');
    assertBilingualObject(TIMELINE, 'TIMELINE');
    assertBilingualObject(RESUME_FILES, 'RESUME_FILES');
    assertBilingualObject(CERTIFICATIONS, 'CERTIFICATIONS');
  });

  it('links every About CTA and Skill Group to valid Project IDs', () => {
    const validIds = new Set(PROJECTS.map((p) => p.id));
    expect(validIds.size).toBe(PROJECTS.length);

    for (const angle of ABOUT_DATA.angles) {
      if (angle.proofCta.projectId) {
        expect(validIds.has(angle.proofCta.projectId), `about ${angle.id}`).toBe(true);
      }
    }

    for (const group of SKILL_GROUPS) {
      expect(group.relatedProjectIds.length).toBeGreaterThan(0);
      for (const pid of group.relatedProjectIds) {
        expect(validIds.has(pid), `skill ${group.id} -> ${pid}`).toBe(true);
      }
    }

    for (const cert of CERTIFICATIONS) {
      expect(cert.relatedProjectIds.length).toBeGreaterThan(0);
      for (const pid of cert.relatedProjectIds) {
        expect(validIds.has(pid), `cert ${cert.id} -> ${pid}`).toBe(true);
      }
    }
  });

  it('maintains factual, non-fabricated certification records and valid verify URLs', () => {
    expect(CERTIFICATIONS).toHaveLength(5);
    expect(CERTIFICATIONS.map((c) => c.code)).toEqual(
      CERTIFICATIONS.map((_, idx) => `CRT-${String(idx + 1).padStart(2, '0')}`),
    );
    expect(new Set(CERTIFICATIONS.map((c) => c.id)).size).toBe(
      CERTIFICATIONS.length,
    );

    // Ensure Hero Deck status / aria copy uses dynamic {count} placeholder instead of hardcoded digits
    expect(UI_COPY.heroDeck.coverStatus.zh).toContain('{count}');
    expect(UI_COPY.heroDeck.coverStatus.en).toContain('{count}');
    expect(UI_COPY.heroDeck.coverOpenAria.zh).toContain('{count}');
    expect(UI_COPY.heroDeck.coverOpenAria.en).toContain('{count}');

    for (const cert of CERTIFICATIONS) {
      expect(cert.imageWidth).toBeGreaterThan(0);
      expect(cert.imageHeight).toBeGreaterThan(0);

      if (cert.verifyUrl !== undefined) {
        expect(cert.verifyUrl.startsWith('https://')).toBe(true);
        expect(() => new URL(cert.verifyUrl!)).not.toThrow();
      }

      if (cert.issuerKey === 'claude') {
        expect(cert.format).toBe('certificate');
        expect(cert.recipient).toBe('YuCheng Lai');
        expect(cert.issuedDate).toBeDefined();
        expect(cert.issuedDateFull).toBeDefined();
        expect(cert.verifyUrl).toMatch(/^https:\/\/academy\.claude\.com\/verify\/[a-f0-9]{32}$/);
        expect(cert.pdfSrc).toBeDefined();
      } else if (cert.issuerKey === 'openai') {
        expect(cert.format).toBe('badge');
        expect(cert.recipient).toBeUndefined();
        expect(cert.issuedDate).toBeUndefined();
        expect(cert.issuedDateFull).toBeUndefined();
        expect(cert.verifyUrl).toBeUndefined();
        expect(cert.pdfSrc).toBeUndefined();
      }
    }
  });

  it('references existing local asset and resume PDF files in public/', () => {
    const localPaths: string[] = [
      PROFILE.avatarUrl,
      ...RESUME_FILES.map((r) => r.href),
      ...PROJECTS.flatMap((p) => (p.visuals ?? []).map((v) => v.src)),
      ...CERTIFICATIONS.map((c) => c.imageSrc),
      ...CERTIFICATIONS.flatMap((c) => (c.pdfSrc ? [c.pdfSrc] : [])),
    ];

    for (const rel of localPaths) {
      const normalized = rel.replace(/^\.\//, '');
      const fullPath = path.join(PUBLIC_DIR, normalized);
      expect(fs.existsSync(fullPath), `Missing asset: ${fullPath}`).toBe(true);
    }
  });

  it('never leaks private phone number or unverified high school claims', () => {
    const serialized = JSON.stringify({
      PROFILE,
      ABOUT_DATA,
      PROJECTS,
      SKILL_GROUPS,
      TIMELINE,
      RESUME_FILES,
      CERTIFICATIONS,
      UI_COPY,
    });

    expect(serialized).not.toContain('0971');
    expect(serialized).not.toContain('363-149');
    expect(serialized).not.toContain('薇閣');
  });
});
