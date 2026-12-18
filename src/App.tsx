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
import { ServiceDetail } from './components/ServiceDetail';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Legal } from './components/Legal';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { FinAuraAssistant } from './components/FinAuraAssistant';
import { AmfiModalProvider } from './context/AmfiModalContext';
import { AmfiVerificationModal } from './components/AmfiVerificationModal';
import { motion, AnimatePresence, MotionConfig } from 'motion/react';
import { getServiceBySlugs, getVerticalBySlug } from './data/servicesData';
import { getArticleBySlugs } from './data/knowledge/articles';
import { getKnowledgeCategory } from './data/knowledge/categories';
import { SITE_CONFIG } from './config/site';
import { lazyWithRetry } from './lib/lazyWithRetry';
import { VALID_CALC_TABS, getSeoForPathname } from './lib/seo';

const Calculators = lazyWithRetry(() =>
  import('./components/Calculators').then((m) => ({ default: m.Calculators }))
);
const KnowledgeCentre = lazyWithRetry(() =>
  import('./components/KnowledgeCentre').then((m) => ({ default: m.KnowledgeCentre }))
);
const KnowledgeArticleDetail = lazyWithRetry(() =>
  import('./components/KnowledgeArticleDetail').then((m) => ({
    default: m.KnowledgeArticleDetail,
  }))
);

export type ActivePage =
  | 'home'
  | 'services'
  | 'calculators'
  | 'knowledge'
  | 'about'
  | 'contact'
  | 'legal';

function getActivePage(pathname: string): ActivePage {
  const root = pathname.split('/').filter(Boolean)[0]?.toLowerCase() || '';
  if (root === 'services') return 'services';
  if (root === 'calculators') return 'calculators';
  if (root === 'knowledge') return 'knowledge';
  if (root === 'about') return 'about';
  if (root === 'contact') return 'contact';
  if (root === 'legal') return 'legal';
  return 'home';
}

function upsertMetaTag(
  selector: string,
  attributeName: 'name' | 'property',
  key: string,
  content: string
) {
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

function upsertRouteJsonLd(jsonLd: Record<string, unknown> | null) {
  const existing = document.getElementById('dynamic-route-jsonld');
  if (!jsonLd) {
    if (existing) existing.remove();
    return;
  }

  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'dynamic-route-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(jsonLd);
}

const ServicesVerticalRoute: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const matched = getVerticalBySlug(slug);
  if (!matched) {
    return <Navigate to="/services" replace />;
  }
  return <Services activeVerticalSlug={matched.slug} />;
};

const ServiceDetailRoute: React.FC = () => {
  const { verticalSlug, serviceSlug } = useParams<{
    verticalSlug: string;
    serviceSlug: string;
  }>();
  const vertical = getVerticalBySlug(verticalSlug);
  if (!vertical) {
    return <Navigate to="/services" replace />;
  }
  const service = getServiceBySlugs(vertical.slug, serviceSlug);
  if (!service) {
    return <Navigate to={`/services/${vertical.slug}`} replace />;
  }
  return <ServiceDetail vertical={vertical} service={service} />;
};

const CalculatorsFallback: React.FC = () => (
  <section className="py-16 px-4 sm:px-6 max-w-5xl mx-auto" aria-busy="true">
    <div className="h-8 w-56 rounded-lg bg-gold/15 animate-pulse mb-3" />
    <div className="h-4 w-96 max-w-full rounded bg-gold/10 animate-pulse mb-8" />
    <div className="h-[460px] w-full rounded-2xl border border-gold/15 bg-surface-card animate-pulse" />
  </section>
);

const KnowledgeFallback: React.FC = () => (
  <section className="py-16 px-4 sm:px-6 max-w-6xl mx-auto" aria-busy="true">
    <div className="h-8 w-64 rounded-lg bg-gold/15 animate-pulse mb-3" />
    <div className="h-4 w-96 max-w-full rounded bg-gold/10 animate-pulse mb-8" />
    <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
      <div className="h-56 rounded-2xl border border-gold/15 bg-surface-card animate-pulse" />
      <div className="h-56 rounded-2xl border border-gold/15 bg-surface-card animate-pulse" />
      <div className="h-56 rounded-2xl border border-gold/15 bg-surface-card animate-pulse" />
    </div>
  </section>
);

class LazyErrorBoundary extends React.Component<
  { children: React.ReactNode; sectionLabel?: string },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode; sectionLabel?: string }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      const label = this.props.sectionLabel || 'Financial Calculators';
      return (
        <section className="py-20 px-4 sm:px-6 max-w-2xl mx-auto text-center">
          <div className="rounded-2xl border border-gold/25 bg-surface-card p-8 shadow-sm space-y-4">
            <h2 className="text-xl font-bold text-foreground">
              Unable to load {label}
            </h2>
            <p className="text-sm text-foreground/70">
              A temporary network or module refresh occurred while opening this section. Reload to continue.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center rounded-xl bg-gold px-5 py-2.5 text-sm font-semibold text-bg-dark hover:brightness-105 transition cursor-pointer"
            >
              Reload Page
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
    <LazyErrorBoundary sectionLabel="Financial Calculators">
      <Suspense fallback={<CalculatorsFallback />}>
        <Calculators initialTab={matchedTab} />
      </Suspense>
    </LazyErrorBoundary>
  );
};

const KnowledgeCategoryRoute: React.FC = () => {
  const { category } = useParams<{ category?: string }>();
  const matched = getKnowledgeCategory(category);
  if (!matched) {
    return <Navigate to="/knowledge" replace />;
  }
  return (
    <LazyErrorBoundary sectionLabel="Knowledge Centre">
      <Suspense fallback={<KnowledgeFallback />}>
        <KnowledgeCentre
          initialCategorySlug={matched.slug}
          initialTab={matched.isGlossary ? 'glossary' : 'articles'}
        />
      </Suspense>
    </LazyErrorBoundary>
  );
};

const KnowledgeArticleRoute: React.FC = () => {
  const { category, slug } = useParams<{ category?: string; slug?: string }>();
  const categoryMeta = getKnowledgeCategory(category);
  if (!categoryMeta || categoryMeta.isGlossary) {
    return <Navigate to="/knowledge" replace />;
  }
  const article = getArticleBySlugs(categoryMeta.slug, slug);
  if (!article) {
    return <Navigate to={`/knowledge/${categoryMeta.slug}`} replace />;
  }
  return (
    <LazyErrorBoundary sectionLabel="Knowledge Article">
      <Suspense fallback={<KnowledgeFallback />}>
        <KnowledgeArticleDetail categoryMeta={categoryMeta} article={article} />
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

    const origin = window.location.origin || SITE_CONFIG.siteUrl;
    const { title, description, jsonLd } = getSeoForPathname(location.pathname, origin);
    const normalizedPath =
      location.pathname === '/' ? '/' : location.pathname.replace(/\/+$/, '');
    const ogImageUrl = `${origin}${SITE_CONFIG.ogImagePath}`;
    const pageUrl = `${origin}${normalizedPath}`;

    document.title = title;
    upsertCanonicalLink(pageUrl);
    upsertRouteJsonLd(jsonLd);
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
      <AmfiModalProvider>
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
                className={currentPage === 'home' ? undefined : 'pt-24 pb-8'}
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
                  <Route
                    path="/services/:verticalSlug/:serviceSlug"
                    element={<ServiceDetailRoute />}
                  />
                  <Route path="/calculators" element={<CalculatorsRoute />} />
                  <Route path="/calculators/:tab" element={<CalculatorsRoute />} />
                  <Route
                    path="/knowledge"
                    element={
                      <LazyErrorBoundary sectionLabel="Knowledge Centre">
                        <Suspense fallback={<KnowledgeFallback />}>
                          <KnowledgeCentre initialTab="articles" />
                        </Suspense>
                      </LazyErrorBoundary>
                    }
                  />
                  <Route
                    path="/knowledge/glossary"
                    element={
                      <LazyErrorBoundary sectionLabel="Financial Glossary">
                        <Suspense fallback={<KnowledgeFallback />}>
                          <KnowledgeCentre initialCategorySlug="glossary" initialTab="glossary" />
                        </Suspense>
                      </LazyErrorBoundary>
                    }
                  />
                  <Route
                    path="/knowledge/guides"
                    element={
                      <LazyErrorBoundary sectionLabel="Guides & Checklists">
                        <Suspense fallback={<KnowledgeFallback />}>
                          <KnowledgeCentre initialTab="guides" />
                        </Suspense>
                      </LazyErrorBoundary>
                    }
                  />
                  <Route
                    path="/knowledge/quizzes"
                    element={
                      <LazyErrorBoundary sectionLabel="Financial Quizzes">
                        <Suspense fallback={<KnowledgeFallback />}>
                          <KnowledgeCentre initialTab="quizzes" />
                        </Suspense>
                      </LazyErrorBoundary>
                    }
                  />
                  <Route path="/knowledge/:category" element={<KnowledgeCategoryRoute />} />
                  <Route path="/knowledge/:category/:slug" element={<KnowledgeArticleRoute />} />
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
          <AmfiVerificationModal />
        </div>
      </AmfiModalProvider>
    </MotionConfig>
  );
}
