import { SITE_CONFIG } from '../config/site';
import { getServiceBySlugs, getVerticalBySlug } from '../data/servicesData';
import { CalcType } from './calculatorMath';

export const VALID_CALC_TABS: CalcType[] = [
  'sip',
  'lumpsum',
  'elss',
  'swp',
  'stp',
  'retirement',
  'emi',
  'goal',
  'epf',
  'tax',
];

export const CALC_META_LABELS: Record<CalcType, string> = {
  sip: 'SIP Calculator',
  lumpsum: 'Lumpsum Calculator',
  elss: 'ELSS Tax-Saver Calculator',
  swp: 'SWP Calculator',
  stp: 'STP Calculator',
  retirement: 'Retirement Corpus Estimator',
  emi: 'Loan EMI Calculator',
  goal: 'Goal SIP Estimator',
  epf: 'EPF / PF Corpus Calculator',
  tax: 'Income Tax Regime Estimator',
};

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
      return {
        title: `${CALC_META_LABELS[matchedTab]} | Financial Calculators — FinAura Capital`,
        description: `Use FinAura Capital’s ${CALC_META_LABELS[matchedTab]} for quick, transparent mathematical illustrations across mutual funds, loans, EPF, and income tax.`,
        jsonLd: null,
      };
    }
    return {
      title: 'Financial Calculators — SIP, Lumpsum, ELSS, SWP, STP, Retirement, EMI, Goal, EPF & Tax | FinAura Capital',
      description:
        'Illustrative calculators for Mutual Fund SIP, Lumpsum, ELSS Section 80C Tax Saving, SWP, STP, Retirement Corpus, Loan EMI, Goal SIP, EPF Corpus, and Old vs. New Income Tax comparisons.',
      jsonLd: null,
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
