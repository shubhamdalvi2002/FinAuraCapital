import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  SERVICE_CATALOG,
  SERVICE_VERTICALS,
  findServiceByEnquiryOrName,
  getServiceById,
  getServiceBySlugs,
  getServicesByVertical,
  searchServices,
} from '../../data/servicesData';
import { VALID_CALC_TABS, getSeoForPathname } from '../seo';
import { buildWhatsAppUrl } from '../../config/site';

describe('FinAura Capital Phase 4 Financial Service Catalogue', () => {
  it('covers all 6 verticals with exact requested service counts (56 total)', () => {
    expect(SERVICE_VERTICALS).toHaveLength(6);
    expect(SERVICE_CATALOG).toHaveLength(56);

    expect(getServicesByVertical('investments')).toHaveLength(11);
    expect(getServicesByVertical('insurance')).toHaveLength(7);
    expect(getServicesByVertical('banking')).toHaveLength(7);
    expect(getServicesByVertical('loans')).toHaveLength(10);
    expect(getServicesByVertical('taxation-gst-accounting')).toHaveLength(8);
    expect(getServicesByVertical('pf-epfo')).toHaveLength(13);
  });

  it('guarantees unique ids, slugs, enquiryValues, and non-empty detail sections', () => {
    const ids = new Set<string>();
    const routePairs = new Set<string>();
    const enquiryValues = new Set<string>();

    for (const svc of SERVICE_CATALOG) {
      expect(ids.has(svc.id)).toBe(false);
      ids.add(svc.id);

      const routeKey = `${svc.verticalSlug}/${svc.slug}`;
      expect(routePairs.has(routeKey)).toBe(false);
      routePairs.add(routeKey);

      expect(enquiryValues.has(svc.enquiryValue)).toBe(false);
      enquiryValues.add(svc.enquiryValue);

      expect(svc.name.length).toBeGreaterThan(2);
      expect(svc.shortDescription.length).toBeGreaterThan(20);
      expect(svc.overview.length).toBeGreaterThan(50);
      expect(svc.keyFeatures.length).toBeGreaterThanOrEqual(2);
      expect(svc.whoMayBenefit.length).toBeGreaterThanOrEqual(1);
      expect(svc.eligibilityConsiderations.length).toBeGreaterThanOrEqual(1);
      expect(svc.requiredDocuments.length).toBeGreaterThanOrEqual(1);
      expect(svc.processSteps.length).toBeGreaterThanOrEqual(2);
      expect(svc.exclusionsOrRisks.length).toBeGreaterThanOrEqual(1);
      expect(svc.faqs.length).toBeGreaterThanOrEqual(1);
      expect(svc.disclosure.length).toBeGreaterThan(20);
      expect(svc.seo.title.length).toBeGreaterThanOrEqual(25);
      expect(svc.seo.description.length).toBeGreaterThanOrEqual(80);
    }
  });

  it('enforces strict regulatory verification status boundaries across all verticals', () => {
    const verifiedServices = SERVICE_CATALOG.filter((s) => s.authorization.verified);
    expect(verifiedServices).toHaveLength(7);
    for (const s of verifiedServices) {
      expect(s.verticalSlug).toBe('investments');
      expect(s.authorization.status).toBe('Partner Assistance — Verified');
      expect(s.supportsNjPortal).toBe(true);
    }

    const nonInvestmentServices = SERVICE_CATALOG.filter(
      (s) => s.verticalSlug !== 'investments'
    );
    for (const s of nonInvestmentServices) {
      expect(s.authorization.verified).toBe(false);
      expect(s.authorization.status).toBe('Educational Information');
      expect(s.supportsNjPortal).not.toBe(true);
    }

    for (const pf of getServicesByVertical('pf-epfo')) {
      expect(pf.requiresSensitiveCredentialWarning).toBe(true);
      expect(
        pf.officialResources?.some((r) => r.url.includes('epfindia.gov.in'))
      ).toBe(true);
      expect(pf.disclosure.toLowerCase()).toContain('not affiliated with epfo');
    }
  });

  it('resolves all relatedServiceIds and calculator tab references without broken links', () => {
    for (const svc of SERVICE_CATALOG) {
      for (const relId of svc.relatedServiceIds) {
        expect(getServiceById(relId)).toBeDefined();
      }
      for (const calc of svc.relatedCalculators) {
        expect(VALID_CALC_TABS).toContain(calc.tab);
      }
    }
  });

  it('supports search, slug lookup, enquiry preselection lookup, and WhatsApp URL encoding', () => {
    const superTopUp = searchServices({ query: 'Super Top-up' });
    expect(superTopUp.map((s) => s.id)).toContain('ins-super-top-up');

    const dateOfExit = getServiceBySlugs('pf-epfo', 'date-of-exit-update');
    expect(dateOfExit?.name).toBe('Date of Exit Update');

    const matchedByEnquiry = findServiceByEnquiryOrName(dateOfExit?.enquiryValue);
    expect(matchedByEnquiry?.id).toBe('pf-date-of-exit');

    const wa = buildWhatsAppUrl(dateOfExit?.name);
    expect(wa).toContain('https://wa.me/919423669236?text=');
  });

  it('generates distinct SEO titles, descriptions, and JSON-LD schemas for service routes', () => {
    const seo = getSeoForPathname('/services/investments/step-up-sip');
    expect(seo.title).toContain('Step-up SIP');
    expect(seo.description.length).toBeGreaterThan(80);
    expect(seo.jsonLd).toBeTruthy();

    const graph = (seo.jsonLd as { '@graph': Array<{ '@type': string }> })['@graph'];
    const types = graph.map((node) => node['@type']);
    expect(types).toContain('BreadcrumbList');
    expect(types).toContain('Service');
    expect(types).toContain('FAQPage');
  });

  it('includes all 56 service URLs in public/sitemap.xml', () => {
    const sitemapPath = path.resolve(process.cwd(), 'public/sitemap.xml');
    const xml = fs.readFileSync(sitemapPath, 'utf8');

    for (const svc of SERVICE_CATALOG) {
      expect(xml).toContain(`/services/${svc.verticalSlug}/${svc.slug}</loc>`);
    }
  });
});
