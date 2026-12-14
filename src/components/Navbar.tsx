import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { motion, AnimatePresence } from 'motion/react';
import { FinauraLogo } from './FinauraLogo';
import { ActivePage } from '../App';
import { SITE_CONFIG } from '../config/site';

interface NavbarProps {
  currentPage: ActivePage;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage }) => {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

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
    { name: 'About', to: '/about', id: 'about' },
    { name: 'Contact', to: '/contact', id: 'contact' },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-[200] flex items-center justify-between px-[6%] transition-all duration-300 backdrop-blur-lg border-b border-gold/10 ${
          scrolled ? 'py-3 bg-[rgb(var(--background))]/95' : 'py-5 bg-[rgb(var(--background))]/85'
        }`}
      >
        <Link to="/" className="flex items-center gap-1 hover:opacity-90 transition-opacity">
          <FinauraLogo variant="horizontal" />
        </Link>

        <ul className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => {
            const isActive = currentPage === link.id;

            return (
              <li key={link.name} className="relative py-1">
                <Link
                  to={link.to}
                  className={`text-[13px] font-semibold uppercase tracking-wider transition-colors duration-300 relative ${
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

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed inset-0 z-[180] bg-[rgb(var(--background))]/98 backdrop-blur-xl flex flex-col items-center justify-center gap-6 md:hidden transition-all duration-300 ${
              scrolled ? 'top-[50px]' : 'top-[60px]'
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
            <div className="flex flex-col gap-3 mt-4 w-64">
              <a
                href={SITE_CONFIG.investNowUrl}
                target="_blank"
                rel="noopener noreferrer"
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
