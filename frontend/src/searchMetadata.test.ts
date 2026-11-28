import { readFileSync } from 'node:fs';
import { expect, test } from 'vitest';

const home = 'https://meander.roesink.dev/';
const source = (path: string) => readFileSync(new URL(path, import.meta.url), 'utf8');

test('the unrendered homepage identifies the route planner and its canonical address', () => {
  const doc = new DOMParser().parseFromString(source('../index.html'), 'text/html');
  expect(doc.title).toMatch(/Meander.+Route Planner/i);
  expect(doc.querySelector('meta[name="description"]')?.getAttribute('content')).toMatch(/running.+walking.+cycling.+GPX/i);
  expect(doc.querySelector('link[rel="canonical"]')?.getAttribute('href')).toBe(home);
  expect(doc.querySelector('meta[property="og:url"]')?.getAttribute('content')).toBe(home);
});

test('the static sitemap lists only the public homepage, not saved routes or API paths', () => {
  const doc = new DOMParser().parseFromString(source('../public/sitemap.xml'), 'application/xml');
  expect(doc.documentElement.namespaceURI).toBe('http://www.sitemaps.org/schemas/sitemap/0.9');
  expect(Array.from(doc.querySelectorAll('url > loc'), loc => loc.textContent)).toEqual([home]);
});
