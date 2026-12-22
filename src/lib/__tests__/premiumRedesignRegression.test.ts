import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import { CALCULATOR_REGISTRY, searchCalculators } from '../calculatorRegistry';
import { SERVICE_CATALOG, SERVICE_VERTICALS, searchServices } from '../../data/servicesData';
import {
  FinancialResultCard,
  HorizontalShowcase,
  PremiumButton,
  PremiumCard,
  PremiumChartWrapper,
  ReadingProgressBar,
  ScrollStorySection,
  getPreferredScrollBehavior,
  smoothScrollToId,
} from '../../components/premium';

const ROOT = path.resolve(__dirname, '../../..');

function readRepoFile(relPath: string): string {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

describe('Homepage & global shell isolation', () => {
  const protectedFiles = [
    'src/components/Hero.tsx',
    'src/components/HeroBackground.tsx',
    'src/components/Navbar.tsx',
    'src/components/Footer.tsx',
    'src/components/WhatsAppButton.tsx',
    'src/components/FinAuraAssistant.tsx',
    'src/components/AmfiVerificationModal.tsx',
    'src/App.tsx',
  ];

  it('keeps all protected homepage and global shell files free of premium-internal-theme imports/classes', () => {
    for (const file of protectedFiles) {
      const content = readRepoFile(file);
      expect(content, `${file} should not reference ./premium`).not.toMatch(
        /from\s+['"]\.\/premium/
      );
      expect(content, `${file} should not apply premium-internal-theme`).not.toContain(
        'premium-internal-theme'
      );
    }
  });

  it('scopes internal spotlight and reduced-motion helper styles under .premium-internal-theme', () => {
    const css = readRepoFile('src/index.css');
    expect(css).toContain('.premium-internal-theme .premium-spotlight');
    expect(css).toMatch(
      /@media\s*\(hover:\s*hover\)\s*and\s*\(pointer:\s*fine\)[\s\S]*?\.premium-internal-theme\s+\.premium-spotlight::before/
    );
    expect(css).toMatch(
      /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.premium-internal-theme\s+\*/
    );
  });
});

describe('Reduced-motion & motion primitive safety', () => {
  it('separates ScrollStorySection guard from inner ScrollStoryMotion so useScroll ref is always hydrated', () => {
    const source = readRepoFile('src/components/premium/MotionPrimitives.tsx');
    expect(source).toContain('const ScrollStoryMotion');
    expect(source).toContain('if (prefersReduced || isLightweight)');
    expect(source).toContain('<ScrollStoryMotion id={id} className={className}>');
    expect(source).toMatch(/useScroll\(\{\s*target:\s*ref/);
  });

  it('separates ReadingProgressBar guard from inner ActiveReadingProgressBar', () => {
    const source = readRepoFile('src/components/premium/ReadingProgressBar.tsx');
    expect(source).toContain('const ActiveReadingProgressBar');
    expect(source).toMatch(/if\s*\(prefersReduced\)\s*return null;/);
  });

  it('uses smoothScrollToId helper in Legal.tsx instead of unguarded smooth scrollIntoView', () => {
    const legal = readRepoFile('src/components/Legal.tsx');
    expect(legal).toContain('smoothScrollToId(');
    expect(legal).not.toContain("scrollIntoView({ behavior: 'smooth'");
  });

  it('uses explicit instant scroll behavior under prefers-reduced-motion and smooth otherwise', () => {
    const originalWindow = globalThis.window;
    const originalDocument = globalThis.document;
    const calls: Array<{ behavior?: ScrollBehavior; block?: ScrollLogicalPosition }> = [];

    const mockTarget = {
      scrollIntoView: (opts: { behavior?: ScrollBehavior; block?: ScrollLogicalPosition }) => {
        calls.push(opts);
      },
    };

    try {
      Object.defineProperty(globalThis, 'document', {
        configurable: true,
        value: { getElementById: (id: string) => (id === 'legal-privacy' ? mockTarget : null) },
      });

      // Reduced motion enabled
      Object.defineProperty(globalThis, 'window', {
        configurable: true,
        value: {
          matchMedia: (query: string) => ({
            matches: query === '(prefers-reduced-motion: reduce)',
          }),
        },
      });
      expect(getPreferredScrollBehavior()).toBe('instant');
      smoothScrollToId('legal-privacy', 'start');

      // Reduced motion disabled
      Object.defineProperty(globalThis, 'window', {
        configurable: true,
        value: {
          matchMedia: () => ({ matches: false }),
        },
      });
      expect(getPreferredScrollBehavior()).toBe('smooth');
      smoothScrollToId('legal-privacy', 'start');

      // Missing target safely no-ops
      smoothScrollToId('non-existent-section', 'start');
    } finally {
      Object.defineProperty(globalThis, 'window', {
        configurable: true,
        value: originalWindow,
      });
      Object.defineProperty(globalThis, 'document', {
        configurable: true,
        value: originalDocument,
      });
    }

    expect(calls).toEqual([
      { behavior: 'instant', block: 'start' },
      { behavior: 'smooth', block: 'start' },
    ]);
  });

  it('wires HorizontalShowcase with instant reduced-motion scrolling, keyboard arrows, and listener cleanup', () => {
    const source = readRepoFile('src/components/premium/MotionPrimitives.tsx');
    expect(source).not.toContain("behavior: prefersReducedMotionNow() ? 'auto' : 'smooth'");
    expect(source).toContain('behavior: getPreferredScrollBehavior()');
    expect(source).toContain("event.key === 'ArrowRight'");
    expect(source).toContain("event.key === 'ArrowLeft'");
    expect(source).toContain("el.removeEventListener('scroll', updateScrollState)");
    expect(source).toContain("window.removeEventListener('resize', updateScrollState)");
    expect(source).toContain('return () => cancelAnimationFrame(rafId)');
  });

  it('renders premium components cleanly in SSR without throwing', () => {
    const html = renderToStaticMarkup(
      React.createElement(
        React.Fragment,
        null,
        React.createElement(ReadingProgressBar, null),
        React.createElement(ScrollStorySection, {
          id: 'story-test',
          children: React.createElement(PremiumCard, { children: 'Story card' }),
        }),
        React.createElement(FinancialResultCard, {
          label: 'Total Corpus',
          value: '₹10,00,000',
          accent: 'emerald',
        }),
        React.createElement(PremiumChartWrapper, {
          title: 'Growth Chart',
          subtitle: 'Illustrative projection',
          children: React.createElement('div', null, 'Chart content'),
        }),
        React.createElement(PremiumButton, { variant: 'primary', children: 'Reset' }),
        React.createElement(HorizontalShowcase, {
          title: 'Popular Items',
          ariaLabel: 'Popular showcase',
          children: [
            React.createElement('div', { key: 'a' }, 'Card A'),
            React.createElement('div', { key: 'b' }, 'Card B'),
          ],
        })
      )
    );

    expect(html).toContain('Story card');
    expect(html).toContain('Total Corpus');
    expect(html).toContain('Growth Chart');
    expect(html).toContain('aria-label="Scroll showcase left"');
    expect(html).toContain('aria-label="Scroll showcase right"');
    expect(html).toContain('grid-cols-1');
    expect(html).toContain('md:flex');
  });
});

describe('Deep-link routes & Vercel SPA configuration', () => {
  it('preserves valid Vercel Vite build config and SPA fallback rewrite', () => {
    const vercel = JSON.parse(readRepoFile('vercel.json'));
    expect(vercel.framework).toBe('vite');
    expect(vercel.outputDirectory).toBe('dist');
    expect(vercel.rewrites).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ source: '/(.*)', destination: '/index.html' }),
      ])
    );
  });

  it('preserves all internal deep-link routes in App.tsx', () => {
    const app = readRepoFile('src/App.tsx');
    const requiredRoutes = [
      '/services',
      '/services/:slug',
      '/services/:verticalSlug/:serviceSlug',
      '/calculators',
      '/calculators/:tab',
      '/knowledge',
      '/knowledge/glossary',
      '/knowledge/guides',
      '/knowledge/quizzes',
      '/knowledge/:category',
      '/knowledge/:category/:slug',
      '/about',
      '/contact',
      '/legal',
    ];
    for (const route of requiredRoutes) {
      expect(app, `Missing route ${route}`).toContain(`"${route}"`);
    }
  });
});

describe('Calculator navigation, service filtering & contact preselection', () => {
  it('preserves all 19 unique calculators and supports category/search filtering', () => {
    expect(CALCULATOR_REGISTRY).toHaveLength(19);
    const ids = new Set(CALCULATOR_REGISTRY.map((c) => c.id));
    expect(ids.size).toBe(19);

    const sipResults = searchCalculators('sip', 'All');
    expect(sipResults.some((c) => c.id === 'sip')).toBe(true);
    expect(sipResults.some((c) => c.id === 'step-up-sip')).toBe(true);

    const taxResults = searchCalculators('gst', 'All');
    expect(taxResults.some((c) => c.id === 'gst')).toBe(true);
  });

  it('preserves all 56 services across 6 verticals and dual-scope filtering', () => {
    expect(SERVICE_VERTICALS).toHaveLength(6);
    expect(SERVICE_CATALOG).toHaveLength(56);

    const verified = searchServices({
      query: '',
      verticalSlug: 'all',
      status: 'Partner Assistance — Verified',
    });
    const learning = searchServices({
      query: '',
      verticalSlug: 'all',
      status: 'Educational Information',
    });
    expect(verified.length).toBeGreaterThan(0);
    expect(learning.length).toBeGreaterThan(0);
    expect(verified.every((s) => s.authorization.verified)).toBe(true);
  });

  it('preserves Contact.tsx service preselection and WhatsApp handoff behavior', () => {
    const contact = readRepoFile('src/components/Contact.tsx');
    expect(contact).toContain('resolveInitialServiceValue(preselectedService)');
    expect(contact).toContain('findServiceByEnquiryOrName(formData.service)');
    expect(contact).toContain('id="contact-service-select"');
    expect(contact).toContain('Selected Service:');
  });
});

describe('Approved PDF branding regression', () => {
  it('keeps NJ Wealth branding and social media URLs out of PDF generator modules', () => {
    const libDir = path.join(ROOT, 'src/lib');
    const pdfFiles = fs
      .readdirSync(libDir)
      .filter((name) => name === 'pdfBranding.ts' || name.endsWith('PdfExport.ts'));

    expect(pdfFiles.length).toBeGreaterThan(0);
    for (const file of pdfFiles) {
      const content = fs.readFileSync(path.join(libDir, file), 'utf8');
      expect(content.toLowerCase(), `${file} must not include NJ Wealth`).not.toContain(
        'nj wealth'
      );
      expect(content.toLowerCase(), `${file} must not include njwealth`).not.toContain(
        'njwealth'
      );
      expect(content.toLowerCase(), `${file} must not include instagram.com`).not.toContain(
        'instagram.com'
      );
      expect(content.toLowerCase(), `${file} must not include facebook.com`).not.toContain(
        'facebook.com'
      );
      expect(content.toLowerCase(), `${file} must not include linkedin.com`).not.toContain(
        'linkedin.com'
      );
    }
  });
});

describe('Final SEO, domain, chart & count audit closure (FA-R01 to FA-R05)', () => {
  it('FA-R01: uses https://finauracapital.vercel.app across all 147 unique sitemap URLs with zero deprecated URLs', () => {
    const sitemap = readRepoFile('public/sitemap.xml');
    expect(sitemap).toContain('<?xml version="1.0" encoding="UTF-8"?>');
    expect(sitemap).toContain('<urlset');
    expect(sitemap).toContain('</urlset>');
    expect(sitemap).not.toContain('finncap-in.vercel.app');

    const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    expect(locs).toHaveLength(147);
    expect(new Set(locs).size).toBe(147);
    for (const url of locs) {
      expect(url.startsWith('https://finauracapital.vercel.app/')).toBe(true);
    }
  });

  it('FA-R02: points SITE_CONFIG.siteUrl and calculator share link builder to https://finauracapital.vercel.app', () => {
    const siteConfig = readRepoFile('src/config/site.ts');
    const calcPrimitives = readRepoFile('src/components/calculators/CalculatorPrimitives.tsx');

    expect(siteConfig).toContain("siteUrl: 'https://finauracapital.vercel.app'");
    expect(siteConfig).not.toContain('finncap-in.vercel.app');
    expect(calcPrimitives).toContain('${SITE_CONFIG.siteUrl}/calculators');
    expect(calcPrimitives).not.toContain('finncap-in.vercel.app');
  });

  it('FA-R03: updates robots.txt, index.html, .env.example, and canonical origin in App.tsx with zero deprecated URLs', () => {
    const robots = readRepoFile('public/robots.txt');
    const html = readRepoFile('index.html');
    const envExample = readRepoFile('.env.example');
    const app = readRepoFile('src/App.tsx');

    expect(robots).toContain('Sitemap: https://finauracapital.vercel.app/sitemap.xml');
    expect(robots).not.toContain('finncap-in.vercel.app');

    expect(envExample).toContain('# VITE_SITE_URL=https://finauracapital.vercel.app');
    expect(envExample).not.toContain('finncap-in.vercel.app');

    expect(html).not.toContain('finncap-in.vercel.app');
    expect(html).toContain('<link rel="canonical" href="https://finauracapital.vercel.app/" />');
    expect(html).toContain('<meta property="og:url" content="https://finauracapital.vercel.app/" />');
    expect(html).toContain('<meta property="og:image" content="https://finauracapital.vercel.app/og-image.png" />');
    expect(html).toContain('<meta name="twitter:image" content="https://finauracapital.vercel.app/og-image.png" />');
    expect(html).toContain('"url": "https://finauracapital.vercel.app/calculators"');

    expect(app).toContain('const origin = SITE_CONFIG.siteUrl;');
    expect(app).not.toContain('window.location.origin');
  });

  it('FA-R04: gates all Recharts ResponsiveContainer instances behind MeasuredChartFrame with ResizeObserver cleanup and no console.warn suppression', () => {
    const charts = readRepoFile('src/components/CalculatorCharts.tsx');
    expect(charts).toContain('const MeasuredChartFrame');
    expect(charts).toContain('ResizeObserver');
    expect(charts).toContain('observer.disconnect()');
    expect(charts).toContain('size.width > 0 && size.height > 0');
    expect(charts).not.toContain('console.warn =');
    expect(charts).not.toContain('width="100%" height="100%"');
    const frameUsages = charts.match(/<MeasuredChartFrame /g) ?? [];
    expect(frameUsages).toHaveLength(3);
    const responsiveContainers = charts.match(/<ResponsiveContainer width=\{width\} height=\{height\}>/g) ?? [];
    expect(responsiveContainers).toHaveLength(3);
  });

  it('FA-R05: displays 19 Financial Calculators on Hero.tsx instead of 10 Financial Calculators', () => {
    const hero = readRepoFile('src/components/Hero.tsx');
    expect(hero).toContain('19 Financial Calculators');
    expect(hero).not.toContain('10 Financial Calculators');
  });
});

