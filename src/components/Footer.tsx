import React from 'react';
import { FinauraLogo } from './FinauraLogo';
import { Instagram, Facebook, Linkedin, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SERVICE_VERTICALS } from '../data/servicesData';

export const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 border-t border-gold/10 bg-[rgb(var(--background))]">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <FinauraLogo variant="horizontal" className="scale-95 origin-center md:origin-left" />

          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-wrap justify-center gap-6">
              <a
                href="#services"
                className="text-muted-foreground text-xs font-semibold uppercase tracking-wider hover:text-gold-dim dark:hover:text-gold transition-colors"
              >
                Services
              </a>
              <a
                href="#calculators"
                className="text-muted-foreground text-xs font-semibold uppercase tracking-wider hover:text-gold-dim dark:hover:text-gold transition-colors"
              >
                Calculators
              </a>
              <a
                href="#about"
                className="text-muted-foreground text-xs font-semibold uppercase tracking-wider hover:text-gold-dim dark:hover:text-gold transition-colors"
              >
                About
              </a>
              <a
                href="#contact"
                className="text-muted-foreground text-xs font-semibold uppercase tracking-wider hover:text-gold-dim dark:hover:text-gold transition-colors"
              >
                Contact
              </a>
              <a
                href={SITE_CONFIG.investNowUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground text-xs font-semibold uppercase tracking-wider hover:text-gold-dim dark:hover:text-gold transition-colors"
              >
                Invest Now
              </a>
              <a
                href={SITE_CONFIG.clientLoginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-dim dark:text-gold text-xs font-semibold uppercase tracking-wider hover:text-gold-light transition-colors"
              >
                Client Login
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
            <a
              key={v.slug}
              href={`#services/${v.slug}`}
              className="hover:text-gold-dim dark:hover:text-gold transition-colors"
            >
              {v.number}. {v.name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};
