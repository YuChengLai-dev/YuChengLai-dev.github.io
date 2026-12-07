import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  ABOUT_DATA,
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
  });

  it('references existing local asset and resume PDF files in public/', () => {
    const localPaths: string[] = [
      PROFILE.avatarUrl,
      ...RESUME_FILES.map((r) => r.href),
      ...PROJECTS.flatMap((p) => (p.visuals ?? []).map((v) => v.src)),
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
      UI_COPY,
    });

    expect(serialized).not.toContain('0971');
    expect(serialized).not.toContain('363-149');
    expect(serialized).not.toContain('薇閣');
  });
});
