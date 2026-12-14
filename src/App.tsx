import React, { Suspense, useEffect } from 'react';
import {
  Routes,
  Route,
  Navigate,
  useLocation,
  useParams,
  useSearchParams,
} from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TrustStrip } from './components/TrustStrip';
import { HowWeWork } from './components/HowWeWork';
import { TestimonialsCarousel } from './components/TestimonialsCarousel';
import { FAQ } from './components/FAQ';
import { Services } from './components/Services';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Legal } from './components/Legal';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { FinAuraAssistant } from './components/FinAuraAssistant';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { getVerticalBySlug } from './data/servicesData';
import { CalcType } from './lib/calculatorMath';
import { SITE_CONFIG } from './config/site';
import { lazyWithRetry } from './lib/lazyWithRetry';

const Calculators = lazyWithRetry(() =>
  import('./components/Calculators').then((m) => ({ default: m.Calculators }))
);

export type ActivePage = 'home' | 'services' | 'calculators' | 'about' | 'contact' | 'legal';

const VALID_CALC_TABS: CalcType[] = [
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

const CALC_META_LABELS: Record<CalcType, string> = {
  sip: 'SIP Calculator',
  lumpsum: 'Lumpsum Calculator',
  elss: 'ELSS Tax-Saver Calculator',
  swp: 'SWP Calculator',
  stp: 'STP Calculator',
  retirement: 'Retirement Corpus Planner',
  emi: 'Loan EMI Calculator',
  goal: 'Goal SIP Planner',
  epf: 'EPF / PF Corpus Calculator',
  tax: 'Income Tax Regime Estimator',
};

interface PageSeoMeta {
  title: string;
  description: string;
}

function getSeoForPathname(pathname: string): PageSeoMeta {
  const segments = pathname.split('/').filter(Boolean);
  const root = (segments[0] || '').toLowerCase();
  const sub = (segments[1] || '').toLowerCase();

  if (root === 'services') {
    if (sub) {
      const vertical = getVerticalBySlug(sub);
      if (vertical) {
        return {
          title: `${vertical.name} | Financial Services — FinAura Capital`,
          description: `${vertical.summary} Guided support by FinAura Capital (AMFI ARN-353581).`,
        };
      }
    }
    return {
      title: 'Financial Services — 6 Integrated Verticals | FinAura Capital',
      description:
        'Explore FinAura Capital’s six financial verticals: Mutual Fund Investments via NJ Wealth (ARN-353581), Term & Health Insurance, Banking, Loans, Taxation/GST & Accounting, and PF/EPFO Services.',
    };
  }

  if (root === 'calculators') {
    const matchedTab = VALID_CALC_TABS.find((t) => t === sub);
    if (matchedTab) {
      return {
        title: `${CALC_META_LABELS[matchedTab]} | Financial Calculators — FinAura Capital`,
        description: `Use FinAura Capital’s ${CALC_META_LABELS[matchedTab]} for quick, transparent financial planning across wealth, loans, EPF, and income tax.`,
      };
    }
    return {
      title: 'Financial Calculators — SIP, Lumpsum, ELSS, SWP, STP, Retirement, EMI, Goal, EPF & Tax | FinAura Capital',
      description:
        'Interactive planning calculators for Mutual Fund SIP, Lumpsum, ELSS Section 80C Tax Saving, SWP, STP, Retirement Planning, Loan EMI, Goal SIP, EPF Corpus, and Old vs. New Income Tax comparisons.',
    };
  }

  if (root === 'about') {
    return {
      title: 'About Shubham Dalvi & FinAura Capital | AMFI ARN-353581',
      description:
        'Meet Shubham Vilas Dalvi, Founder of FinAura Capital and NISM Series V-A Certified AMFI Registered Mutual Fund Distributor (ARN-353581, NJ Partner Code 103924).',
    };
  }

  if (root === 'contact') {
    return {
      title: 'Contact & Advisory Enquiry | FinAura Capital',
      description:
        'Contact FinAura Capital via phone (+91 72189 18236), WhatsApp (+91 94236 69236), email, or online enquiry form for Investments, Insurance, Banking, Loans, Tax & EPFO.',
    };
  }

  if (root === 'legal') {
    return {
      title: 'Legal, Privacy Policy & Regulatory Disclosures | FinAura Capital',
      description:
        'Read FinAura Capital’s Privacy Policy, Terms of Use, Mutual Fund (AMFI ARN-353581) & Insurance Disclosures, and Investor Grievance Contact.',
    };
  }

  return {
    title:
      'FinAura Capital — Mutual Funds & Goal-Based Financial Planning | AMFI ARN-353581',
    description:
      'Goal-focused mutual fund distribution and SIP/STP/SWP planning via NJ Wealth by AMFI Registered Mutual Fund Distributor Shubham Dalvi (ARN-353581), alongside Insurance, Banking, Loans, Tax & GST, and PF/EPFO services.',
  };
}

function getActivePage(pathname: string): ActivePage {
  const root = pathname.split('/').filter(Boolean)[0]?.toLowerCase() || '';
  if (root === 'services') return 'services';
  if (root === 'calculators') return 'calculators';
  if (root === 'about') return 'about';
  if (root === 'contact') return 'contact';
  if (root === 'legal') return 'legal';
  return 'home';
}

function upsertMetaTag(selector: string, attributeName: 'name' | 'property', key: string, content: string) {
  let tag = document.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attributeName, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonicalLink(href: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

const ServicesVerticalRoute: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const matched = getVerticalBySlug(slug);
  if (!matched) {
    return <Navigate to="/services" replace />;
  }
  return <Services activeVerticalSlug={matched.slug} />;
};

const CalculatorsFallback: React.FC = () => (
  <section className="py-16 px-4 sm:px-6 max-w-5xl mx-auto" aria-busy="true">
    <div className="h-8 w-56 rounded-lg bg-gold/15 animate-pulse mb-3" />
    <div className="h-4 w-96 max-w-full rounded bg-gold/10 animate-pulse mb-8" />
    <div className="h-[460px] w-full rounded-2xl border border-gold/15 bg-surface-card animate-pulse" />
  </section>
);

class LazyErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className="py-20 px-4 sm:px-6 max-w-2xl mx-auto text-center">
          <div className="rounded-2xl border border-gold/25 bg-surface-card p-8 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-foreground">
              Unable to load Financial Calculators
            </h2>
            <p className="text-sm text-foreground/70">
              A temporary network or module refresh occurred while opening the calculators. Reload to continue.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center rounded-xl bg-gold px-5 py-2.5 text-sm font-semibold text-bg-dark hover:brightness-105 transition cursor-pointer"
            >
              Reload Calculators
            </button>
          </div>
        </section>
      );
    }
    return this.props.children;
  }
}

const CalculatorsRoute: React.FC = () => {
  const { tab } = useParams<{ tab?: string }>();
  const [searchParams] = useSearchParams();
  const requested = (tab || searchParams.get('tab') || '').toLowerCase();
  const matchedTab = VALID_CALC_TABS.find((t) => t === requested);

  if (tab && !matchedTab) {
    return <Navigate to="/calculators" replace />;
  }

  return (
    <LazyErrorBoundary>
      <Suspense fallback={<CalculatorsFallback />}>
        <Calculators initialTab={matchedTab} />
      </Suspense>
    </LazyErrorBoundary>
  );
};

const ContactRoute: React.FC = () => {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || undefined;

  return <Contact preselectedService={preselectedService} />;
};

export default function App() {
  const location = useLocation();
  const currentPage = getActivePage(location.pathname);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });

    const { title, description } = getSeoForPathname(location.pathname);
    const origin = window.location.origin || SITE_CONFIG.siteUrl;
    const normalizedPath =
      location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');
    const ogImageUrl = `${origin}${SITE_CONFIG.ogImagePath}`;
    const pageUrl = `${origin}${normalizedPath}`;

    document.title = title;
    upsertCanonicalLink(pageUrl);
    upsertMetaTag('meta[name="description"]', 'name', 'description', description);
    upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', pageUrl);
    upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
    upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);
  }, [location.pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen selection:bg-gold selection:text-bg-dark bg-[rgb(var(--background))] text-foreground">
        <Navbar currentPage={currentPage} />

        <main className="overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className={currentPage === 'home' ? undefined : 'pt-16 pb-8'}
            >
              <Routes location={location}>
                <Route
                  path="/"
                  element={
                    <>
                      <Hero />
                      <TrustStrip />
                      <HowWeWork />
                      <TestimonialsCarousel />
                      <FAQ />
                    </>
                  }
                />
                <Route path="/services" element={<Services />} />
                <Route path="/services/:slug" element={<ServicesVerticalRoute />} />
                <Route path="/calculators" element={<CalculatorsRoute />} />
                <Route path="/calculators/:tab" element={<CalculatorsRoute />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<ContactRoute />} />
                <Route path="/legal" element={<Legal />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer />
        <WhatsAppButton />
        <FinAuraAssistant />
      </div>
    </MotionConfig>
  );
}
