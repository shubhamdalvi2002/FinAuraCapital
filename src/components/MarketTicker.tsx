import React from 'react';
import { Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface TickerItem {
  name: string;
  type: string;
  href: string;
  external?: boolean;
}

const PLATFORM_TICKER_ITEMS: TickerItem[] = [
  { name: 'NIFTY 50 & SENSEX', type: 'Investments', href: SITE_CONFIG.investNowUrl, external: true },
  { name: 'MUTUAL FUNDS • SIP • SWP • STP', type: 'ARN-353581', href: '#services/investments' },
  { name: 'TERM LIFE & HEALTH MEDICLAIM', type: 'Insurance', href: '#services/insurance' },
  { name: 'FD LADDERING & LIQUIDITY', type: 'Banking', href: '#services/banking' },
  { name: 'HOME LOANS & LAMF OVERDRAFT', type: 'Loans', href: '#services/loans' },
  { name: 'ITR FILING, GST & BOOKKEEPING', type: 'Tax & GST', href: '#services/taxation-gst-accounting' },
  { name: 'UAN, KYC, FORM 13 & PF CLAIMS', type: 'EPFO Desk', href: '#services/pf-epfo' },
  { name: 'SIP • EMI • EPF • TAX CALCULATORS', type: 'Tools', href: '#calculators' },
];

export const MarketTicker: React.FC = () => {
  const scrollItems = [...PLATFORM_TICKER_ITEMS, ...PLATFORM_TICKER_ITEMS];
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div
      id="market-ticker"
      className={`fixed left-0 right-0 z-[190] bg-surface-elevated border-b border-gold/15 h-[36px] flex items-center overflow-hidden transition-all duration-300 ${
        scrolled ? 'top-[58px]' : 'top-[68px]'
      }`}
    >
      <div className="absolute left-0 top-0 bottom-0 px-3.5 bg-surface-elevated border-r border-gold/15 flex items-center gap-2 z-10 select-none">
        <span className="w-2 h-2 rounded-full bg-gold" />
        <span className="text-[10px] font-sans font-extrabold uppercase tracking-widest text-gold-dim dark:text-gold">
          Platform
        </span>
      </div>

      <div className="w-full h-full flex items-center pl-[112px]">
        <div className="flex items-center gap-10 whitespace-nowrap animate-ticker py-1">
          {scrollItems.map((item, index) => (
            <a
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noopener noreferrer' : undefined}
              key={`${item.name}-${index}`}
              className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-wide group cursor-pointer transition-colors hover:text-gold-dim dark:hover:text-gold"
            >
              <Sparkles size={10} className="text-gold-dim dark:text-gold" />
              <span className="text-stone-900 dark:text-white font-semibold">{item.name}</span>
              <span className="px-2 py-[0.5px] text-[9px] font-bold tracking-wider uppercase rounded-full border border-gold/25 bg-gold/10 text-gold-dim dark:text-gold">
                {item.type}
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};
