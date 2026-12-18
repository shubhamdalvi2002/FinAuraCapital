import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Sun, Moon, ChevronDown } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { motion, AnimatePresence } from 'motion/react';
import { FinauraLogo } from './FinauraLogo';
import { ActivePage } from '../App';
import { SITE_CONFIG } from '../config/site';
import { SERVICE_VERTICALS, getServicesByVertical } from '../data/servicesData';
import { KNOWLEDGE_CATEGORIES, KNOWLEDGE_LAST_REVIEWED } from '../data/knowledge/categories';
import { VerticalIcon } from './VerticalIcon';
import { MarketTickerBar } from './MarketTickerBar';

interface NavbarProps {
  currentPage: ActivePage;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage }) => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesMenuOpen, setServicesMenuOpen] = useState(false);
  const [knowledgeMenuOpen, setKnowledgeMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navLinks: Array<{ name: string; to: string; id: ActivePage }> = [
    { name: 'Home', to: '/', id: 'home' },
    { name: 'Services', to: '/services', id: 'services' },
    { name: 'Calculators', to: '/calculators', id: 'calculators' },
    { name: 'Knowledge', to: '/knowledge', id: 'knowledge' },
    { name: 'About', to: '/about', id: 'about' },
    { name: 'Contact', to: '/contact', id: 'contact' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-[200]">
        <MarketTickerBar />
        <nav
          className={`flex items-center justify-between px-[6%] transition-all duration-300 backdrop-blur-lg border-b border-gold/10 ${
            scrolled ? 'py-2.5 bg-[rgb(var(--background))]/95' : 'py-4 bg-[rgb(var(--background))]/85'
          }`}
        >
          <Link to="/" className="flex items-center gap-1 hover:opacity-90 transition-opacity shrink-0">
            <FinauraLogo variant="horizontal" />
          </Link>

        <ul className="hidden md:flex items-center gap-5 lg:gap-7">
          {navLinks.map((link) => {
            const isActive = currentPage === link.id;

            if (link.id === 'services') {
              return (
                <li
                  key={link.name}
                  className="relative py-1 whitespace-nowrap shrink-0"
                  onMouseEnter={() => setServicesMenuOpen(true)}
                  onMouseLeave={() => setServicesMenuOpen(false)}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      to={link.to}
                      onClick={() => setServicesMenuOpen(false)}
                      className={`text-[13px] font-semibold uppercase tracking-wider transition-colors duration-300 relative whitespace-nowrap ${
                        isActive
                          ? 'text-gold-dim dark:text-gold'
                          : 'text-muted-foreground hover:text-stone-900 dark:hover:text-white'
                      }`}
                    >
                      {link.name}
                      {isActive && (
                        <motion.span
                          layoutId="navIndicator"
                          className="absolute bottom-[-10px] left-0 right-0 h-[2px] bg-gold rounded-full"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setServicesMenuOpen((prev) => !prev)}
                      aria-expanded={servicesMenuOpen}
                      aria-label="Browse 6 financial service verticals"
                      className="text-muted-foreground hover:text-gold-dim dark:hover:text-gold p-0.5 cursor-pointer"
                    >
                      <ChevronDown
                        size={13}
                        className={`transition-transform duration-200 ${
                          servicesMenuOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {servicesMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[340px] z-50"
                      >
                        <div className="rounded-2xl bg-[rgb(var(--background))] border border-gold/25 shadow-2xl p-3 space-y-1">
                          <Link
                            to="/services"
                            onClick={() => setServicesMenuOpen(false)}
                            className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-gold-dim dark:text-gold hover:bg-gold/10 transition-colors"
                          >
                            <span>Complete Service Catalogue</span>
                            <span className="text-[10px] font-mono">6 Verticals</span>
                          </Link>
                          <div className="border-t border-gold/10 pt-1 space-y-0.5">
                            {SERVICE_VERTICALS.map((v) => (
                              <Link
                                key={v.slug}
                                to={`/services/${v.slug}`}
                                onClick={() => setServicesMenuOpen(false)}
                                className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl hover:bg-gold/10 transition-colors group"
                              >
                                <span className="flex items-center gap-2.5 text-xs font-semibold text-stone-800 dark:text-stone-200 group-hover:text-gold-dim dark:group-hover:text-gold">
                                  <VerticalIcon slug={v.slug} className="w-3.5 h-3.5 text-gold-dim dark:text-gold" />
                                  <span>{v.name}</span>
                                </span>
                                <span className="text-[10px] font-mono text-muted-foreground">
                                  {getServicesByVertical(v.slug).length}
                                </span>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            }

            if (link.id === 'knowledge') {
              return (
                <li
                  key={link.name}
                  className="relative py-1 whitespace-nowrap shrink-0"
                  onMouseEnter={() => setKnowledgeMenuOpen(true)}
                  onMouseLeave={() => setKnowledgeMenuOpen(false)}
                >
                  <div className="flex items-center gap-1">
                    <Link
                      to={link.to}
                      onClick={() => setKnowledgeMenuOpen(false)}
                      className={`text-[13px] font-semibold uppercase tracking-wider transition-colors duration-300 relative whitespace-nowrap ${
                        isActive
                          ? 'text-gold-dim dark:text-gold'
                          : 'text-muted-foreground hover:text-stone-900 dark:hover:text-white'
                      }`}
                    >
                      {link.name}
                      {isActive && (
                        <motion.span
                          layoutId="navIndicator"
                          className="absolute bottom-[-10px] left-0 right-0 h-[2px] bg-gold rounded-full"
                          transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                        />
                      )}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setKnowledgeMenuOpen((prev) => !prev)}
                      aria-expanded={knowledgeMenuOpen}
                      aria-label="Browse FinAura Financial Knowledge Centre"
                      className="text-muted-foreground hover:text-gold-dim dark:hover:text-gold p-0.5 cursor-pointer"
                    >
                      <ChevronDown
                        size={13}
                        className={`transition-transform duration-200 ${
                          knowledgeMenuOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence>
                    {knowledgeMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 6 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[340px] z-50"
                      >
                        <div className="rounded-2xl bg-[rgb(var(--background))] border border-gold/25 shadow-2xl p-3 space-y-1.5">
                          <Link
                            to="/knowledge"
                            onClick={() => setKnowledgeMenuOpen(false)}
                            className="flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold uppercase tracking-wider text-gold-dim dark:text-gold hover:bg-gold/10 transition-colors"
                          >
                            <span>Knowledge Centre Hub</span>
                            <span className="text-[10px] font-mono">49 Articles</span>
                          </Link>
                          <div className="grid grid-cols-3 gap-1.5 px-1 pb-1">
                            <Link
                              to="/knowledge/glossary"
                              onClick={() => setKnowledgeMenuOpen(false)}
                              className="text-center px-2 py-1.5 rounded-lg border border-gold/15 text-[11px] font-semibold text-stone-800 dark:text-stone-200 hover:border-gold hover:text-gold-dim dark:hover:text-gold transition-colors"
                            >
                              Glossary
                            </Link>
                            <Link
                              to="/knowledge/guides"
                              onClick={() => setKnowledgeMenuOpen(false)}
                              className="text-center px-2 py-1.5 rounded-lg border border-gold/15 text-[11px] font-semibold text-stone-800 dark:text-stone-200 hover:border-gold hover:text-gold-dim dark:hover:text-gold transition-colors"
                            >
                              Checklists
                            </Link>
                            <Link
                              to="/knowledge/quizzes"
                              onClick={() => setKnowledgeMenuOpen(false)}
                              className="text-center px-2 py-1.5 rounded-lg border border-gold/15 text-[11px] font-semibold text-stone-800 dark:text-stone-200 hover:border-gold hover:text-gold-dim dark:hover:text-gold transition-colors"
                            >
                              Quizzes
                            </Link>
                          </div>
                          <div className="border-t border-gold/10 pt-1 space-y-0.5">
                            {KNOWLEDGE_CATEGORIES.filter((c) => !c.isGlossary).map((cat) => (
                              <Link
                                key={cat.slug}
                                to={`/knowledge/${cat.slug}`}
                                onClick={() => setKnowledgeMenuOpen(false)}
                                className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl hover:bg-gold/10 transition-colors group"
                              >
                                <span className="text-xs font-semibold text-stone-800 dark:text-stone-200 group-hover:text-gold-dim dark:group-hover:text-gold">
                                  {cat.shortName}
                                </span>
                                <span className="text-[10px] font-mono text-muted-foreground">
                                  {cat.number}
                                </span>
                              </Link>
                            ))}
                          </div>
                          <p className="px-3 pt-1 border-t border-gold/10 text-[10px] text-muted-foreground">
                            Educational literacy &bull; Reviewed {KNOWLEDGE_LAST_REVIEWED}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              );
            }

            return (
              <li key={link.name} className="relative py-1 whitespace-nowrap shrink-0">
                <Link
                  to={link.to}
                  className={`text-[13px] font-semibold uppercase tracking-wider transition-colors duration-300 relative whitespace-nowrap ${
                    isActive
                      ? 'text-gold-dim dark:text-gold'
                      : 'text-muted-foreground hover:text-stone-900 dark:hover:text-white'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="navIndicator"
                      className="absolute bottom-[-10px] left-0 right-0 h-[2px] bg-gold rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <button
            id="theme-toggle-btn"
            onClick={toggleTheme}
            className="p-2 rounded-full cursor-pointer border border-gold/40 text-gold-dim dark:text-gold hover:bg-gold/10 transition-all flex items-center justify-center"
            aria-label="Toggle theme"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <a
            href={SITE_CONFIG.investNowUrl}
            target="_blank"
            rel="noopener noreferrer"
            title={`Opens external NJ Wealth partner portal (Partner Code ${SITE_CONFIG.njPartnerCode} • Regular Plans)`}
            className="hidden sm:block bg-gold text-stone-950 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider hover:bg-gold-light hover:shadow-lg hover:shadow-gold/10 transition-all"
          >
            Start Investing
          </a>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle mobile navigation"
            className="md:hidden text-gold-dim dark:text-gold p-1 cursor-pointer"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed inset-0 z-[180] bg-[rgb(var(--background))]/98 backdrop-blur-xl flex flex-col items-center justify-center gap-5 overflow-y-auto py-8 px-6 md:hidden transition-all duration-300 ${
              scrolled ? 'top-[78px]' : 'top-[90px]'
            }`}
          >
            {navLinks.map((link) => {
              const isActive = currentPage === link.id;

              return (
                <Link
                  key={link.name}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`font-serif text-2xl font-bold transition-colors duration-300 ${
                    isActive
                      ? 'text-gold-dim dark:text-gold'
                      : 'text-foreground/80 hover:text-gold-dim dark:hover:text-gold'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}

            {/* Quick 6 Vertical & Knowledge Chips on Mobile Drawer */}
            <div className="w-full max-w-xs pt-2 border-t border-gold/15 flex flex-wrap justify-center gap-2">
              {SERVICE_VERTICALS.map((v) => (
                <Link
                  key={v.slug}
                  to={`/services/${v.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="text-[11px] font-semibold px-3 py-1.5 rounded-full border border-gold/25 bg-surface-card text-stone-800 dark:text-stone-200 hover:border-gold"
                >
                  {v.shortName}
                </Link>
              ))}
              <Link
                to="/knowledge/glossary"
                onClick={() => setMobileOpen(false)}
                className="text-[11px] font-semibold px-3 py-1.5 rounded-full border border-gold/30 bg-gold/10 text-gold-dim dark:text-gold"
              >
                Glossary (126)
              </Link>
              <Link
                to="/knowledge/guides"
                onClick={() => setMobileOpen(false)}
                className="text-[11px] font-semibold px-3 py-1.5 rounded-full border border-gold/30 bg-gold/10 text-gold-dim dark:text-gold"
              >
                Checklists (9)
              </Link>
              <Link
                to="/knowledge/quizzes"
                onClick={() => setMobileOpen(false)}
                className="text-[11px] font-semibold px-3 py-1.5 rounded-full border border-gold/30 bg-gold/10 text-gold-dim dark:text-gold"
              >
                Quizzes (7)
              </Link>
            </div>

            <div className="flex flex-col gap-3 mt-2 w-64">
              <a
                href={SITE_CONFIG.investNowUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Opens external NJ Wealth partner portal (Partner Code ${SITE_CONFIG.njPartnerCode} • Regular Plans)`}
                onClick={() => setMobileOpen(false)}
                className="bg-gold text-stone-950 py-3 px-8 rounded-full font-bold uppercase tracking-wider text-xs text-center hover:bg-gold-light transition-all"
              >
                Start Investing
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
