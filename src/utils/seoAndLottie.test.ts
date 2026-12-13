import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { SEO_CONFIG, buildStructuredDataGraph } from '../data/seoConfig';
import { LOTTIE_ASSET_LIST } from '../data/lottieAssets';

const ROOT_DIR = process.cwd();

test('index.html contains canonical, robots, OpenGraph, Twitter, and valid JSON-LD without fabricated fields', () => {
  const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf-8');

  assert.match(html, /<html[^>]+lang="id"/);
  assert.ok(
    html.includes(
      '<title>DaniPih Studio — Digital Creative Studio | Website, UI/UX &amp; Branding</title>'
    ),
    'Exact homepage title must match specification'
  );
  assert.ok(
    html.includes(SEO_CONFIG.homepageDescription),
    'Meta description must match specification'
  );
  assert.ok(
    html.includes(
      `<link rel="canonical" href="${SEO_CONFIG.canonicalUrl}" />`
    ),
    'Canonical link must match official URL'
  );
  assert.ok(html.includes('property="og:title"'));
  assert.ok(html.includes('property="og:description"'));
  assert.ok(html.includes('property="og:image"'));
  assert.ok(html.includes('name="twitter:card"'));
  assert.ok(html.includes('name="twitter:image"'));

  // Zero duplicate description or canonical tags
  const descMatches = html.match(/name="description"/g) ?? [];
  const canonicalMatches = html.match(/rel="canonical"/g) ?? [];
  assert.equal(descMatches.length, 1, 'Exactly one meta description tag');
  assert.equal(canonicalMatches.length, 1, 'Exactly one canonical link tag');

  // Parse embedded JSON-LD
  const jsonLdMatch = html.match(
    /<script type="application\/ld\+json">([\s\S]*?)<\/script>/
  );
  assert.ok(jsonLdMatch, 'JSON-LD script block must exist');
  const parsed = JSON.parse(jsonLdMatch[1]) as {
    '@context': string;
    '@graph': Array<Record<string, unknown>>;
  };

  assert.equal(parsed['@context'], 'https://schema.org');
  const types = parsed['@graph'].map((node) => node['@type']);
  assert.deepEqual(types, ['Organization', 'WebSite', 'WebPage']);

  // Verify parity with buildStructuredDataGraph()
  assert.deepEqual(parsed, buildStructuredDataGraph());

  // Verify zero fabricated fields
  const rawJsonLd = jsonLdMatch[1];
  for (const forbidden of [
    '"telephone"',
    '"streetAddress"',
    '"aggregateRating"',
    '"review"',
    '"award"',
    '"sameAs"',
  ]) {
    assert.ok(
      !rawJsonLd.includes(forbidden),
      `JSON-LD must not fabricate ${forbidden}`
    );
  }
});

test('public/robots.txt and public/sitemap.xml are valid and protect /admin routes', () => {
  const robots = fs.readFileSync(
    path.join(ROOT_DIR, 'public/robots.txt'),
    'utf-8'
  );
  assert.ok(robots.includes('User-agent: *'));
  assert.ok(robots.includes('Allow: /'));
  assert.ok(robots.includes('Disallow: /admin'));
  assert.ok(
    robots.includes(
      'Sitemap: https://dani-pih-studio-portofolio.vercel.app/sitemap.xml'
    )
  );

  const sitemap = fs.readFileSync(
    path.join(ROOT_DIR, 'public/sitemap.xml'),
    'utf-8'
  );
  assert.ok(sitemap.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'));
  assert.ok(
    sitemap.includes(
      '<loc>https://dani-pih-studio-portofolio.vercel.app/</loc>'
    )
  );
  assert.ok(!sitemap.includes('/admin'), 'Sitemap must never include /admin');
  const locMatches = sitemap.match(/<loc>/g) ?? [];
  assert.equal(locMatches.length, 1, 'Sitemap lists only the real public canonical URL');
});

test('All 8 Lottie assets exist, are lightweight valid JSON, and strictly monochrome (r === g === b)', () => {
  assert.equal(LOTTIE_ASSET_LIST.length, 8);
  const serviceAssets = LOTTIE_ASSET_LIST.filter(
    (item) => item.section === 'Services'
  );
  assert.equal(serviceAssets.length, 5, 'Must include 5 distinct Services Lottie animations');

  const uniqueSrcs = new Set(LOTTIE_ASSET_LIST.map((item) => item.src));
  assert.equal(uniqueSrcs.size, LOTTIE_ASSET_LIST.length, 'Every Lottie animation must be distinct');

  function assertMonochromeColors(node: unknown, fileLabel: string) {
    if (!node || typeof node !== 'object') return;
    if (Array.isArray(node)) {
      for (const item of node) assertMonochromeColors(item, fileLabel);
      return;
    }
    const obj = node as Record<string, unknown>;
    if ((obj.ty === 'st' || obj.ty === 'fl') && obj.c && typeof obj.c === 'object') {
      const colorProp = obj.c as { k?: unknown };
      if (Array.isArray(colorProp.k) && colorProp.k.length >= 3) {
        const [r, g, b] = colorProp.k as number[];
        assert.ok(
          Math.abs(r - g) < 0.001 && Math.abs(g - b) < 0.001,
          `${fileLabel} contains non-monochrome color [${r}, ${g}, ${b}]`
        );
      }
    }
    for (const value of Object.values(obj)) {
      assertMonochromeColors(value, fileLabel);
    }
  }

  for (const asset of LOTTIE_ASSET_LIST) {
    const filePath = path.join(ROOT_DIR, 'public', asset.src.replace(/^\//, ''));
    assert.ok(fs.existsSync(filePath), `Missing Lottie asset file: ${filePath}`);
    const stat = fs.statSync(filePath);
    assert.ok(stat.size > 500 && stat.size < 16384, `${asset.src} must be lightweight (<16 KB)`);

    const parsed = JSON.parse(fs.readFileSync(filePath, 'utf-8')) as {
      v?: string;
      layers?: unknown[];
    };
    assert.equal(parsed.v, '5.7.4');
    assert.ok(Array.isArray(parsed.layers) && parsed.layers.length > 0);
    assertMonochromeColors(parsed, asset.src);
  }
});
