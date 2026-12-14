import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'start-investing',
    question: 'How do I start investing in mutual funds with FinAura Capital?',
    answer:
      'You can start online through our paperless NJ Wealth onboarding link (Partner Code 103924) with your PAN, Aadhaar, and bank details, or send an enquiry via the Contact page for a guided walkthrough first.',
  },
  {
    id: 'minimum-amount',
    question: 'Do I need a large lump sum, or can I begin with a monthly SIP?',
    answer:
      'You do not need a large lump sum. Most mutual fund SIPs start from ₹500 per month and can be stepped up as your income grows. If you already hold a lump sum, we can also structure phased transfers (STP) into equity funds.',
  },
  {
    id: 'regular-plan-compensation',
    question: 'How is FinAura Capital compensated for mutual fund distribution?',
    answer:
      `FinAura Capital operates as an AMFI Registered Mutual Fund Distributor (${SITE_CONFIG.amfiArn}). We facilitate Regular Plan mutual fund investments and earn commission from Asset Management Companies as disclosed in scheme documents—there is no separate upfront consultation invoice for standard mutual fund onboarding.`,
  },
  {
    id: 'supporting-services',
    question: 'How do Insurance, Banking, Loans, Tax, and EPFO fit with Mutual Funds?',
    answer:
      'Long-term compounding works best when short-term surprises do not force premature redemptions. Alongside mutual fund goal planning, we support your family with term and health cover, emergency liquidity structuring, home or LAMF credit guidance, capital-gains ITR/GST filing, and EPFO UAN/claim resolution.',
  },
  {
    id: 'calculators-free',
    question: 'Can I estimate my SIP, Retirement, EPF, or Tax numbers before reaching out?',
    answer:
      'Yes. Our interactive Calculators section gives instant projections for SIP, Lumpsum, ELSS (Section 80C), SWP, STP, Retirement Corpus, Goal SIP, Loan EMI, EPF accumulation, and Old vs. New Income Tax comparisons with zero sign-up required.',
  },
  {
    id: 'verify-credentials',
    question: 'Where can I verify your AMFI registration and NISM certification?',
    answer:
      `FinAura Capital is registered with AMFI under ${SITE_CONFIG.amfiArn} and led by ${SITE_CONFIG.founderFullName}, a NISM Series V-A certified Mutual Fund Distributor. You can inspect full disclosures, regulatory notes, and grievance channels on our Legal page or verify the NISM certificate directly from the trust strip above.`,
  },
];

export const FAQ: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="py-20 md:py-24 px-6 border-t border-gold/15 bg-bg-dark-2/40 dark:bg-bg-dark-2/50"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <p className="text-gold-dim dark:text-gold text-xs tracking-[0.2em] uppercase font-bold mb-3">
            Frequently Asked Questions
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-black text-stone-900 dark:text-white leading-tight mb-4">
            Clear Answers Before You Invest
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
            Straightforward details on mutual fund onboarding, goal planning, distributor disclosures, and how our supporting verticals work together.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-gold-dim dark:text-gold hover:underline"
            >
              Ask a specific question
            </Link>
            <Link
              to="/legal"
              className="text-muted-foreground hover:text-stone-900 dark:hover:text-white transition-colors"
            >
              Disclosures &amp; Legal
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 divide-y divide-gold/15 border-y border-gold/15">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-button-${item.id}`;

            return (
              <div key={item.id} className="py-1">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleItem(item.id)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left group cursor-pointer"
                >
                  <span className="text-base md:text-lg font-semibold text-stone-900 dark:text-white group-hover:text-gold-dim dark:group-hover:text-gold transition-colors">
                    {item.question}
                  </span>
                  {isOpen ? (
                    <Minus className="w-5 h-5 shrink-0 text-gold-dim dark:text-gold" />
                  ) : (
                    <Plus className="w-5 h-5 shrink-0 text-gold-dim dark:text-gold" />
                  )}
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  hidden={!isOpen}
                  className="pb-5 pr-8 text-sm md:text-[15px] text-muted-foreground leading-relaxed"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
