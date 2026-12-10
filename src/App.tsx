import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { MarketTicker } from './components/MarketTicker';
import { Hero } from './components/Hero';
import { PlatformOverview } from './components/PlatformOverview';
import { Services } from './components/Services';
import { Calculators } from './components/Calculators';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { FinAuraAssistant } from './components/FinAuraAssistant';
import { PartnerPortal } from './components/PartnerPortal';
import { motion, AnimatePresence } from 'motion/react';
import { ServiceVerticalSlug, getVerticalBySlug } from './data/servicesData';
import { CalcType } from './lib/calculatorMath';

export type ActivePage = 'home' | 'services' | 'calculators' | 'about' | 'contact' | 'partner';

export interface NavigateOptions {
  serviceSlug?: ServiceVerticalSlug;
  calcTab?: CalcType;
  contactService?: string;
}

export interface RouteState {
  page: ActivePage;
  serviceSlug?: ServiceVerticalSlug;
  calcTab?: CalcType;
  contactService?: string;
}

const VALID_CALC_TABS: CalcType[] = [
  'sip',
  'swp',
  'stp',
  'retirement',
  'emi',
  'goal',
  'epf',
  'tax',
];

const parseRoute = (hash: string, pathname: string): RouteState => {
  const rawSource = hash && hash !== '#' ? hash : pathname;
  const cleaned = rawSource.replace(/^#\/?/, '').replace(/^\//, '');
  const [pathPart, queryPart] = cleaned.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  const root = (segments[0] || '').toLowerCase();
  const sub = (segments[1] || '').toLowerCase();
  const params = new URLSearchParams(queryPart || '');

  if (root === 'services') {
    const matchedVertical = getVerticalBySlug(sub);
    return { page: 'services', serviceSlug: matchedVertical?.slug };
  }
  if (root === 'calculators') {
    const matchedTab = VALID_CALC_TABS.find((t) => t === sub);
    return { page: 'calculators', calcTab: matchedTab };
  }
  if (root === 'about') return { page: 'about' };
  if (root === 'contact') {
    const service = params.get('service') || undefined;
    return { page: 'contact', contactService: service };
  }
  if (root === 'partner' || root === 'admin') return { page: 'partner' };

  return { page: 'home' };
};

export default function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    parseRoute(window.location.hash || '', window.location.pathname || '')
  );

  const navigateTo = (page: ActivePage, options?: NavigateOptions) => {
    let targetHash = `#${page}`;
    if (page === 'services' && options?.serviceSlug) {
      targetHash = `#services/${options.serviceSlug}`;
    } else if (page === 'calculators' && options?.calcTab) {
      targetHash = `#calculators/${options.calcTab}`;
    } else if (page === 'contact' && options?.contactService) {
      targetHash = `#contact?service=${encodeURIComponent(options.contactService)}`;
    }
    window.location.hash = targetHash;
  };

  // Automatically revoke partner authentication if leaving the partner page/view
  useEffect(() => {
    if (route.page !== 'partner') {
      sessionStorage.removeItem('finaura_partner_auth');
    }
  }, [route.page]);

  // Handle hash or navigation events
  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseRoute(window.location.hash || '', window.location.pathname || ''));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange();

    return () => {
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, []);

  const currentPage = route.page;

  return (
    <div className="min-h-screen selection:bg-gold selection:text-bg-dark bg-[rgb(var(--background))] text-foreground">
      <Navbar currentPage={currentPage} />
      <MarketTicker />

      <main className="pt-[36px] overflow-hidden">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
            >
              <Hero onNavigate={navigateTo} />
              <PlatformOverview onNavigate={navigateTo} />
              <div className="pt-4">
                <About />
              </div>
            </motion.div>
          )}

          {currentPage === 'services' && (
            <motion.div
              key="services"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="pt-16 pb-8"
            >
              <Services activeVerticalSlug={route.serviceSlug} onNavigate={navigateTo} />
            </motion.div>
          )}

          {currentPage === 'calculators' && (
            <motion.div
              key="calculators"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="pt-16 pb-8"
            >
              <Calculators initialTab={route.calcTab} />
            </motion.div>
          )}

          {currentPage === 'about' && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="pt-16 pb-8"
            >
              <About />
            </motion.div>
          )}

          {currentPage === 'contact' && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="pt-16 pb-8"
            >
              <Contact preselectedService={route.contactService} />
            </motion.div>
          )}

          {currentPage === 'partner' && (
            <motion.div
              key="partner"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="pt-16 pb-8"
            >
              <PartnerPortal />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <Footer />
      <WhatsAppButton />
      <FinAuraAssistant onNavigate={navigateTo} />
    </div>
  );
}
