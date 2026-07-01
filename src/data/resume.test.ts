import { describe, it, expect } from 'vitest';
import { resume } from './resume';

describe('resume data', () => {
  it('has core identity fields', () => {
    expect(resume.name).toBe('Himanshu Gupta');
    expect(resume.email).toMatch(/@/);
    expect(resume.tagline.length).toBeGreaterThan(0);
  });

  it('has at least one experience entry with bullets', () => {
    expect(resume.experience.length).toBeGreaterThan(0);
    for (const job of resume.experience) {
      expect(job.role.length).toBeGreaterThan(0);
      expect(job.bullets.length).toBeGreaterThan(0);
    }
  });

  it('has projects and skills', () => {
    expect(resume.projects.length).toBeGreaterThan(0);
    expect(resume.skillGroups.length).toBeGreaterThan(0);
  });

  it('every social link has a label and url', () => {
    for (const link of resume.socials) {
      expect(link.label.length).toBeGreaterThan(0);
      expect(link.url.length).toBeGreaterThan(0);
    }
  });
});
