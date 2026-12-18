import React from 'react';
import { Link } from 'react-router-dom';
import { FinauraLogo } from './FinauraLogo';
import { Instagram, Facebook, Linkedin, MessageCircle, ArrowUpRight } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SERVICE_VERTICALS } from '../data/servicesData';
import { useAmfiModal } from '../context/AmfiModalContext';

export const Footer: React.FC = () => {
  const { openModal } = useAmfiModal();
  return (
    <footer className="py-12 px-6 border-t border-gold/20 bg-navy-deep text-slate-200">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 text-center md:text-left">
          <Link to="/" className="hover:opacity-90 transition-opacity">
            <FinauraLogo variant="horizontal" className="scale-95 origin-center md:origin-left" />
          </Link>

          <div className="flex flex-col items-center gap-4">
            <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              <Link
                to="/services"
                className="text-slate-300 text-xs font-semibold uppercase tracking-wider hover:text-emerald-glow transition-colors whitespace-nowrap"
              >
                Services
              </Link>
              <Link
                to="/calculators"
                className="text-slate-300 text-xs font-semibold uppercase tracking-wider hover:text-emerald-glow transition-colors whitespace-nowrap"
              >
                Calculators
              </Link>
              <Link
                to="/knowledge"
                className="text-slate-300 text-xs font-semibold uppercase tracking-wider hover:text-emerald-glow transition-colors whitespace-nowrap"
              >
                Knowledge Centre
              </Link>
              <Link
                to="/about"
                className="text-slate-300 text-xs font-semibold uppercase tracking-wider hover:text-emerald-glow transition-colors whitespace-nowrap"
              >
                About
              </Link>
              <Link
                to="/contact"
                className="text-slate-300 text-xs font-semibold uppercase tracking-wider hover:text-emerald-glow transition-colors whitespace-nowrap"
              >
                Contact
              </Link>
              <Link
                to="/legal"
                className="text-slate-300 text-xs font-semibold uppercase tracking-wider hover:text-emerald-glow transition-colors whitespace-nowrap"
              >
                Legal &amp; Disclosures
              </Link>
              <a
                href={SITE_CONFIG.investNowUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Opens external NJ Wealth partner portal (Partner Code ${SITE_CONFIG.njPartnerCode} • Regular Plans)`}
                className="inline-flex items-center gap-1 text-gold-light text-xs font-semibold uppercase tracking-wider hover:text-emerald-glow transition-colors whitespace-nowrap"
              >
                <span>Invest Now (NJ Portal)</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Social Links Row */}
            <div className="flex items-center gap-5 text-slate-400">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="hover:text-gold-light hover:scale-110 transition-all p-1.5"
                title="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="hover:text-gold-light hover:scale-110 transition-all p-1.5"
                title="Facebook"
              >
                <Facebook size={18} />
              </a>
              <a
                href={SITE_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="hover:text-emerald-glow hover:scale-110 transition-all p-1.5"
                title="WhatsApp"
              >
                <MessageCircle size={18} />
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-gold-light hover:scale-110 transition-all p-1.5"
                title="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-1">
            <div className="text-slate-300 text-[0.8rem]">
              &copy; 2026 {SITE_CONFIG.brandName}. All rights reserved.
            </div>
            <button
              type="button"
              onClick={() => openModal('registry')}
              title="Open interactive AMFI ARN-353581 compliance verification"
              className="text-[0.65rem] text-gold-light/90 hover:text-emerald-glow uppercase tracking-widest font-semibold cursor-pointer underline-offset-4 hover:underline transition-colors tabular-nums"
            >
              AMFI Registered Mutual Fund Distributor | {SITE_CONFIG.amfiArn} &middot; Verify
            </button>
          </div>
        </div>

        {/* 6 Verticals & Knowledge Deep-Link Strip */}
        <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] text-slate-300">
          {SERVICE_VERTICALS.map((v) => (
            <Link
              key={v.slug}
              to={`/services/${v.slug}`}
              className="hover:text-emerald-glow transition-colors whitespace-nowrap"
            >
              {v.number}. {v.name}
            </Link>
          ))}
          <span className="text-white/20" aria-hidden="true">|</span>
          <Link to="/knowledge/glossary" className="hover:text-emerald-glow transition-colors whitespace-nowrap">
            Financial Glossary
          </Link>
          <Link to="/knowledge/guides" className="hover:text-emerald-glow transition-colors whitespace-nowrap">
            Checklists &amp; Guides
          </Link>
          <Link to="/knowledge/quizzes" className="hover:text-emerald-glow transition-colors whitespace-nowrap">
            Literacy Quizzes
          </Link>
        </div>

        <div className="text-center text-[11px] text-slate-400 leading-relaxed pt-3 border-t border-white/10 space-y-1.5">
          <p className="font-medium text-slate-200">
            {SITE_CONFIG.regulatoryDisclosures.sebiAmfiMandatoryWarning}
          </p>
          <p>
            AMFI Registered Mutual Fund Distributor ({SITE_CONFIG.amfiArn}) &bull; Not a SEBI Registered Investment Adviser (RIA) &bull; Facilitates Regular Plans via NJ Wealth (Partner Code {SITE_CONFIG.njPartnerCode}); trail commissions apply. Insurance, Credit, Tax &amp; EPFO sections are educational literacy guides unless verified.
          </p>
        </div>
      </div>
    </footer>
  );
};
