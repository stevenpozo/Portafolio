import { describe, expect, it } from 'vitest';
import { existsSync } from 'node:fs';
import { projects, socialLinks } from '@/components/portfolio/data';

describe('Portfolio source rules', () => {
  it('links the menu system to its site', () => {
    const menu = projects.find(project => project.slug === 'menu');
    expect(menu?.href).toBe('https://menu-ticket-dev.allpasoft.com');
  });
  it('lists the full builds before the collaborations', () => {
    expect(projects.map(project => project.kind)).toEqual([
      'full', 'full', 'full', 'collaboration', 'collaboration', 'collaboration', 'collaboration',
    ]);
  });
  it('has a logo file for every project', () => {
    for (const project of projects) expect(existsSync(`public/img/logos/${project.slug}.png`)).toBe(true);
  });
  it('uses the supplied email recipient', () => {
    expect(socialLinks.email).toBe('mailto:stevenpozo0999@gmail.com');
  });
});
