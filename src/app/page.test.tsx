import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { renderToStaticMarkup } from 'react-dom/server';
import JsonLd from '@/components/JsonLd/JsonLd';
import { person } from '@/content/site';
import Home from './page';

beforeAll(() => {
  document.body.innerHTML = renderToStaticMarkup(
    <>
      <JsonLd />
      <Home />
    </>
  );
});

test('navigation and award links point to unique sections', () => {
  const ids = [...document.querySelectorAll('[id]')].map(element => element.id);
  expect(new Set(ids).size).toBe(ids.length);
  for (const link of document.querySelectorAll('a[href^="#"]')) {
    expect(ids).toContain(link.getAttribute('href')!.slice(1));
  }
});

test('the DevFest entry shows the volunteer group, role, date and team photo', () => {
  const entry = document.getElementById('devfest')!;
  expect(entry.textContent).toContain('GDG Linz DevFest');
  expect(entry.textContent).toContain('Young AI Leaders');
  expect(entry.textContent).toContain('Rooms & Runners');
  expect(entry.textContent).toContain('Volunteering');
  expect(entry.querySelector('img')?.alt).toMatch(/volunteer team/i);
  expect(existsSync(join(process.cwd(), 'public/devfest-linz-2026.jpg'))).toBe(true);
  expect(entry.querySelector('time')?.dateTime).toBe('2026-11-26');
});

test('the streaming mod and its download count are visible without expanding more projects', () => {
  const mod = document.querySelector('#work #take-your-stream-chat')!;
  expect(mod.closest('details')).toBeNull();
  expect(mod.textContent).toContain('60,000+ downloads');
  expect(
    mod.querySelector('a[href="https://modrinth.com/mod/take-your-stream-chat"]')
  ).not.toBeNull();
  expect(
    mod.querySelector('a[href="https://github.com/ijustseen/take-your-minestream"]')
  ).not.toBeNull();
});

test('both CV links download the same local file', () => {
  const downloads = [...document.querySelectorAll('a[download]')];
  expect(downloads.map(a => a.getAttribute('href'))).toEqual([person.cvUrl, person.cvUrl]);
  expect(existsSync(join(process.cwd(), 'public', person.cvUrl))).toBe(true);
});

test('the university photo includes source and license links', () => {
  const campus = document.querySelector('#education figure:has(figcaption)')!;
  expect(campus.querySelector('img')?.alt).toContain('Kepler Hall');
  expect(existsSync(join(process.cwd(), 'public/jku-campus.jpg'))).toBe(true);
  expect(campus.querySelector('figcaption')?.textContent).toContain('Christoph Waghubinger');
  expect(
    campus.querySelector('a[href^="https://commons.wikimedia.org/wiki/File:"]')
  ).not.toBeNull();
  expect(
    campus.querySelector('a[href="https://creativecommons.org/licenses/by-sa/4.0/"]')
  ).not.toBeNull();
});

test('structured data reflects current education and keeps the phone private', () => {
  const data = JSON.parse(
    document.querySelector('script[type="application/ld+json"]')!.textContent!
  );
  const profile = data['@graph'].find((item: { '@type': string }) => item['@type'] === 'Person');
  expect(profile.address).toMatchObject({ addressLocality: 'Linz', addressCountry: 'AT' });
  expect(profile.affiliation[0].name).toContain('Johannes Kepler University');
  expect(profile.alumniOf).not.toContainEqual(
    expect.objectContaining({ name: profile.affiliation[0].name })
  );
  expect(profile).not.toHaveProperty('telephone');
  expect(document.querySelector('a[href^="tel:"]')).toBeNull();
});
