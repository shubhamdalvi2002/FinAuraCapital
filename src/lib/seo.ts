import { SITE_CONFIG } from '../config/site';
import { getServiceBySlugs, getVerticalBySlug } from '../data/servicesData';
import { CalcType } from './calculatorMath';
import { ALL_CALC_TABS, CALCULATOR_BY_ID, CALCULATOR_REGISTRY } from './calculatorRegistry';

export const VALID_CALC_TABS: CalcType[] = ALL_CALC_TABS;

export const CALC_META_LABELS: Record<CalcType, string> = CALCULATOR_REGISTRY.reduce(
  (acc, item) => {
    acc[item.id] = item.name;
    return acc;
  },
  {} as Record<CalcType, string>
);

export interface PageSeoMeta {
  title: string;
  description: string;
  jsonLd: Record<string, unknown> | null;
}

export function getSeoForPathname(
  pathname: string,
  origin: string = SITE_CONFIG.siteUrl
): PageSeoMeta {
  const segments = pathname.split('/').filter(Boolean);
  const root = (segments[0] || '').toLowerCase();
  const sub = (segments[1] || '').toLowerCase();
  const sub2 = (segments[2] || '').toLowerCase();

  if (root === 'services') {
    if (sub && sub2) {
      const vertical = getVerticalBySlug(sub);
      const service = getServiceBySlugs(sub, sub2);
      if (vertical && service) {
        const canonical = `${origin}/services/${vertical.slug}/${service.slug}`;
        const graph: Array<Record<string, unknown>> = [
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Services', item: `${origin}/services` },
              {
                '@type': 'ListItem',
                position: 3,
                name: vertical.name,
                item: `${origin}/services/${vertical.slug}`,
              },
              {
                '@type': 'ListItem',
                position: 4,
                name: service.name,
                item: canonical,
              },
            ],
          },
          {
            '@type': 'Service',
            name: service.name,
            serviceType: vertical.name,
            url: canonical,
            description: service.shortDescription,
            areaServed: 'IN',
            provider: {
              '@type': 'FinancialService',
              name: SITE_CONFIG.brandName,
              url: `${origin}/`,
            },
          },
        ];

        if (service.faqs.length > 0) {
          graph.push({
            '@type': 'FAQPage',
            mainEntity: service.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: faq.answer,
              },
            })),
          });
        }

        return {
          title: service.seo.title,
          description: service.seo.description,
          jsonLd: {
            '@context': 'https://schema.org',
            '@graph': graph,
          },
        };
      }
    }

    if (sub) {
      const vertical = getVerticalBySlug(sub);
      if (vertical) {
        const canonical = `${origin}/services/${vertical.slug}`;
        return {
          title: `${vertical.name} | Financial Services — FinAura Capital`,
          description: `${vertical.summary} Guided support by FinAura Capital (AMFI ARN-353581).`,
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Services', item: `${origin}/services` },
              { '@type': 'ListItem', position: 3, name: vertical.name, item: canonical },
            ],
          },
        };
      }
    }

    return {
      title: 'Financial Services Directory (6 Verticals) | FinAura Capital',
      description:
        'Explore FinAura Capital’s Mutual Fund Distribution via NJ Wealth (AMFI ARN-353581) alongside educational Insurance, Banking, Loans, Taxation/GST & Accounting, and PF/EPFO literacy verticals.',
      jsonLd: null,
    };
  }

  if (root === 'calculators') {
    const matchedTab = VALID_CALC_TABS.find((t) => t === sub);
    if (matchedTab) {
      const entry = CALCULATOR_BY_ID[matchedTab];
      const canonical = `${origin}/calculators/${entry.id}`;
      return {
        title: entry.seo.title,
        description: entry.seo.description,
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
                { '@type': 'ListItem', position: 2, name: 'Calculators', item: `${origin}/calculators` },
                { '@type': 'ListItem', position: 3, name: entry.name, item: canonical },
              ],
            },
            {
              '@type': 'WebApplication',
              name: entry.name,
              applicationCategory: 'FinanceApplication',
              operatingSystem: 'Web',
              url: canonical,
              description: entry.seo.description,
              provider: {
                '@type': 'FinancialService',
                name: SITE_CONFIG.brandName,
                url: `${origin}/`,
              },
            },
          ],
        },
      };
    }
    return {
      title: `19 Financial Calculators — SIP, FD, RD, PPF, GST, CAGR, HLV, Tax & EPF | ${SITE_CONFIG.brandName}`,
      description:
        'Use 19 transparent Indian financial calculators across Investments (SIP, Step-up SIP, Lumpsum, ELSS, SWP, STP, CAGR), Banking (FD, RD, PPF), Insurance (HLV), Loans (EMI), Taxation (Income Tax & GST), Planning (Retirement, Goal, Inflation, Emergency Fund) & EPF.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Financial Calculators', item: `${origin}/calculators` },
        ],
      },
    };
  }

  if (root === 'about') {
    return {
      title: 'About Shubham Dalvi & FinAura Capital | AMFI ARN-353581',
      description:
        'Meet Shubham Vilas Dalvi, Founder of FinAura Capital and NISM Series V-A Certified AMFI Registered Mutual Fund Distributor (ARN-353581, NJ Partner Code 103924).',
      jsonLd: null,
    };
  }

  if (root === 'contact') {
    return {
      title: 'Contact & Distribution Enquiry | FinAura Capital',
      description:
        'Contact FinAura Capital via phone (+91 72189 18236), WhatsApp (+91 94236 69236), email, or online enquiry form for Mutual Fund Distribution (ARN-353581) and financial literacy support.',
      jsonLd: null,
    };
  }

  if (root === 'legal') {
    return {
      title: 'Legal, Privacy Policy & Regulatory Disclosures | FinAura Capital',
      description:
        'Read FinAura Capital’s DPDP Privacy Policy, Terms of Use, AMFI Mutual Fund Distribution (ARN-353581), Non-Advisory Scope & Grievance Disclosures.',
      jsonLd: null,
    };
  }

  return {
    title: 'FinAura Capital — Mutual Fund Distribution & Financial Calculators | AMFI ARN-353581',
    description:
      'Your Partner in Financial Well-being. Mutual fund distribution (Regular Plans) via NJ Wealth by AMFI Registered Mutual Fund Distributor Shubham Dalvi (ARN-353581), plus educational literacy verticals and interactive calculators.',
    jsonLd: null,
  };
}
