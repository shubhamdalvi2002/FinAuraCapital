import React from 'react';
import { Link } from 'react-router-dom';
import { FinauraLogo } from './FinauraLogo';
import { Instagram, Facebook, Linkedin, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SERVICE_VERTICALS } from '../data/servicesData';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 border-t border-gold/10 bg-[rgb(var(--background))]">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <Link to="/" className="hover:opacity-90 transition-opacity">
            <FinauraLogo variant="horizontal" className="scale-95 origin-center md:origin-left" />
          </Link>

          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-wrap justify-center gap-6">
              <Link
                to="/services"
                className="text-muted-foreground text-xs font-semibold uppercase tracking-wider hover:text-gold-dim dark:hover:text-gold transition-colors"
              >
                Services
              </Link>
              <Link
                to="/calculators"
                className="text-muted-foreground text-xs font-semibold uppercase tracking-wider hover:text-gold-dim dark:hover:text-gold transition-colors"
              >
                Calculators
              </Link>
              <Link
                to="/about"
                className="text-muted-foreground text-xs font-semibold uppercase tracking-wider hover:text-gold-dim dark:hover:text-gold transition-colors"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="text-muted-foreground text-xs font-semibold uppercase tracking-wider hover:text-gold-dim dark:hover:text-gold transition-colors"
              >
                Contact
              </Link>
              <Link
                to="/legal"
                className="text-muted-foreground text-xs font-semibold uppercase tracking-wider hover:text-gold-dim dark:hover:text-gold transition-colors"
              >
                Legal &amp; Disclosures
              </Link>
              <a
                href={SITE_CONFIG.investNowUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Opens external NJ Wealth partner portal (Partner Code ${SITE_CONFIG.njPartnerCode} • Regular Plans)`}
                className="text-muted-foreground text-xs font-semibold uppercase tracking-wider hover:text-gold-dim dark:hover:text-gold transition-colors"
              >
                Invest Now (NJ Portal)
              </a>
            </div>

            {/* Social Links Row */}
            <div className="flex items-center gap-5 text-muted-foreground">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-dim dark:hover:text-gold hover:scale-110 transition-all p-1"
                title="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-dim dark:hover:text-gold hover:scale-110 transition-all p-1"
                title="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-dim dark:hover:text-gold hover:scale-110 transition-all p-1"
                title="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-gold-dim dark:hover:text-gold hover:scale-110 transition-all p-1"
                title="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-1">
            <div className="text-muted-foreground text-[0.8rem]">
              &copy; 2026 {SITE_CONFIG.brandName}. All rights reserved.
            </div>
            <div className="text-[0.65rem] text-muted-foreground/75 uppercase tracking-widest font-medium">
              AMFI Registered Mutual Fund Distributor | {SITE_CONFIG.amfiArn}
            </div>
          </div>
        </div>

        {/* 6 Verticals Deep-Link Strip */}
        <div className="pt-5 border-t border-gold/10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] text-muted-foreground">
          {SERVICE_VERTICALS.map((v) => (
            <Link
              key={v.slug}
              to={`/services/${v.slug}`}
              className="hover:text-gold-dim dark:hover:text-gold transition-colors"
            >
              {v.number}. {v.name}
            </Link>
          ))}
        </div>

        <div className="text-center text-[11px] text-muted-foreground/85 leading-relaxed pt-2 border-t border-gold/10 space-y-1">
          <p className="font-medium text-stone-800 dark:text-stone-200">
            {SITE_CONFIG.regulatoryDisclosures.sebiAmfiMandatoryWarning}
          </p>
          <p>
            AMFI Registered Mutual Fund Distributor ({SITE_CONFIG.amfiArn}) • Not a SEBI Registered Investment Adviser (RIA) • Facilitates Regular Plans via NJ Wealth (Partner Code {SITE_CONFIG.njPartnerCode}); trail commissions apply. Insurance, Credit, Tax &amp; EPFO sections are educational literacy guides unless verified.
          </p>
        </div>
      </div>
    </footer>
  );
};
