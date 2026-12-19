import { SITE_CONFIG } from '../config/site';
import { getServiceBySlugs, getVerticalBySlug } from '../data/servicesData';
import { getArticleBySlugs } from '../data/knowledge/articles';
import { getKnowledgeCategory } from '../data/knowledge/categories';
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
      if (entry) {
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

  if (root === 'knowledge') {
    if (sub === 'glossary') {
      const canonical = `${origin}/knowledge/glossary`;
      return {
        title: `Financial Glossary (126 Indian Finance Terms A–Z) | ${SITE_CONFIG.brandName}`,
        description:
          'Search 126 plain-language definitions covering Indian mutual funds, SIP, NAV, TER, IDCW, KYC, CIBIL, KFS, GST, TDS, ITR, UAN, EPF, EPS, and EDLI.',
        jsonLd: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'BreadcrumbList',
              itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
                { '@type': 'ListItem', position: 2, name: 'Knowledge Centre', item: `${origin}/knowledge` },
                { '@type': 'ListItem', position: 3, name: 'Financial Glossary', item: canonical },
              ],
            },
            {
              '@type': 'DefinedTermSet',
              name: 'FinAura Capital Indian Financial Glossary',
              url: canonical,
              description:
                'Plain-language A–Z dictionary of Indian mutual fund, banking, insurance, loan, taxation, GST, and EPFO terminology.',
            },
          ],
        },
      };
    }

    if (sub === 'guides') {
      const canonical = `${origin}/knowledge/guides`;
      return {
        title: `Financial Checklists & Document Guides (9 Guides) | ${SITE_CONFIG.brandName}`,
        description:
          'Practical checklists separating baseline documents and institutional variations for first-time Mutual Fund investors, KYC, Insurance, Bank accounts, Loans, ITR, GST, PF/EPFO, and Retirement.',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Knowledge Centre', item: `${origin}/knowledge` },
            { '@type': 'ListItem', position: 3, name: 'Guides & Checklists', item: canonical },
          ],
        },
      };
    }

    if (sub === 'quizzes') {
      const canonical = `${origin}/knowledge/quizzes`;
      return {
        title: `Financial Literacy Quizzes (7 Categories) | ${SITE_CONFIG.brandName}`,
        description:
          'Self-assessment Indian personal finance quizzes with Beginner and Intermediate questions across Investments, Insurance, Banking, Loans, Tax & GST, EPFO, and Financial Planning.',
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Knowledge Centre', item: `${origin}/knowledge` },
            { '@type': 'ListItem', position: 3, name: 'Financial Quizzes', item: canonical },
          ],
        },
      };
    }

    const categoryMeta = getKnowledgeCategory(sub);
    if (categoryMeta && !categoryMeta.isGlossary && sub2) {
      const article = getArticleBySlugs(categoryMeta.slug, sub2);
      if (article) {
        const canonical = `${origin}/knowledge/${categoryMeta.slug}/${article.slug}`;
        return {
          title: `${article.title} | FinAura Knowledge Centre`,
          description: article.summary,
          jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
                  { '@type': 'ListItem', position: 2, name: 'Knowledge Centre', item: `${origin}/knowledge` },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: categoryMeta.name,
                    item: `${origin}/knowledge/${categoryMeta.slug}`,
                  },
                  { '@type': 'ListItem', position: 4, name: article.title, item: canonical },
                ],
              },
              {
                '@type': 'Article',
                headline: article.title,
                description: article.summary,
                url: canonical,
                datePublished: article.lastVerifiedDate,
                dateModified: article.lastVerifiedDate,
                articleSection: categoryMeta.name,
                keywords: article.keywords.join(', '),
                author: {
                  '@type': 'Organization',
                  name: SITE_CONFIG.brandName,
                  url: `${origin}/`,
                },
                publisher: {
                  '@type': 'Organization',
                  name: SITE_CONFIG.brandName,
                  url: `${origin}/`,
                },
              },
            ],
          },
        };
      }
    }

    if (categoryMeta) {
      const canonical = `${origin}/knowledge/${categoryMeta.slug}`;
      return {
        title: `${categoryMeta.name} — Knowledge Centre | ${SITE_CONFIG.brandName}`,
        description: `${categoryMeta.description} Reference authority: ${categoryMeta.officialAuthority}.`,
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
            { '@type': 'ListItem', position: 2, name: 'Knowledge Centre', item: `${origin}/knowledge` },
            { '@type': 'ListItem', position: 3, name: categoryMeta.name, item: canonical },
          ],
        },
      };
    }

    return {
      title: `Financial Knowledge Centre — 49 Articles, Glossary, Checklists & Quizzes | ${SITE_CONFIG.brandName}`,
      description:
        'Explore FinAura Capital’s free Indian financial literacy library: 49 educational articles across 7 categories, 126-term A–Z financial glossary, 9 document checklists, and 7 financial quizzes.',
      jsonLd: {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
          { '@type': 'ListItem', position: 2, name: 'Knowledge Centre', item: `${origin}/knowledge` },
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
