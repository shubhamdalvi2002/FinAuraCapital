import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Minus } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { CALCULATOR_CATEGORIES, CALCULATOR_REGISTRY } from '../lib/calculatorRegistry';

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
      `FinAura Capital operates as an AMFI Registered Mutual Fund Distributor (${SITE_CONFIG.amfiArn}) and is NOT a SEBI Registered Investment Adviser. We facilitate Regular Plan mutual fund investments (not Direct Plans) and receive trail commissions from Asset Management Companies out of scheme expense ratios as disclosed in scheme documents. Investors remain free to invest in Direct Plans via AMC/RTA portals or seek fee-only advice from a SEBI-registered RIA.`,
  },
  {
    id: 'supporting-services',
    question: 'What is the scope of Insurance, Banking, Loans, Tax, and EPFO sections?',
    answer:
      'Only Mutual Fund Distribution (AMFI ARN-353581) is an active statutory distribution registration displayed on this site. Protection/Insurance, Banking liquidity, Credit/Loan readiness, Income Tax/GST record preparation, and PF/EPFO sections are shared for educational literacy and general preparation only—we are not an IRDAI-licensed insurer/broker, bank/NBFC, CA firm, or EPFO office.',
  },
  {
    id: 'calculators-free',
    question: 'Can I estimate my SIP, PPF, GST, Retirement, EPF, or Tax numbers before reaching out?',
    answer:
      `Yes. Our interactive Calculator Hub includes ${CALCULATOR_REGISTRY.length} tools across ${CALCULATOR_CATEGORIES.length} categories: SIP, Step-up SIP (with Standard vs. Top-Up comparison), Lumpsum, ELSS, SWP, STP, CAGR, Fixed Deposit (FD), Recurring Deposit (RD), PPF, Human Life Value (HLV), Loan EMI, Old vs. New Income Tax, GST (exact 2-decimal INR), Retirement Corpus, Goal SIP, Inflation, Emergency Fund, and EPF—with branded PDF reports and summary sheets, without sign-up.`,
  },
  {
    id: 'verify-credentials',
    question: 'Where can I verify your AMFI registration and NISM certification?',
    answer:
      `FinAura Capital lists AMFI Registration Number ${SITE_CONFIG.amfiArn} and Founder ${SITE_CONFIG.founderFullName}’s NISM Series V-A certification. Note that NISM Series V-A is the qualifying exam while AMFI ARN governs distributor registration (both are separate credentials). Full disclosures, verification links, and SEBI SCORES grievance details are available on our Legal page.`,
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
      className="py-20 md:py-24 px-6 border-t border-navy/10 dark:border-gold/15 bg-bg-dark-2/70"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 lg:sticky lg:top-28">
          <p className="text-emerald-brand dark:text-gold text-xs tracking-[0.2em] uppercase font-bold mb-3">
            Frequently Asked Questions
          </p>
          <h2 className="font-serif text-3xl md:text-4xl font-black text-navy dark:text-white leading-tight mb-4">
            Clear Answers Before You Invest
          </h2>
          <p className="text-sm md:text-base text-muted-foreground leading-relaxed mb-6">
            Straightforward details on Regular Plan mutual fund onboarding, distributor disclosures, and the educational scope of our other verticals.
          </p>
          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
            <Link
              to="/contact"
              className="inline-flex items-center gap-1.5 text-emerald-brand dark:text-gold hover:underline"
            >
              Ask a specific question
            </Link>
            <Link
              to="/legal"
              className="text-muted-foreground hover:text-navy dark:hover:text-white transition-colors"
            >
              Disclosures &amp; Legal
            </Link>
          </div>
        </div>

        <div className="lg:col-span-7 divide-y divide-navy/12 dark:divide-gold/15 border-y border-navy/12 dark:border-gold/15">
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
                  <span className="text-base md:text-lg font-semibold text-navy dark:text-white group-hover:text-emerald-brand dark:group-hover:text-gold transition-colors">
                    {item.question}
                  </span>
                  {isOpen ? (
                    <Minus className="w-5 h-5 shrink-0 text-emerald-brand dark:text-gold" />
                  ) : (
                    <Plus className="w-5 h-5 shrink-0 text-navy/60 dark:text-gold/80 group-hover:text-emerald-brand dark:group-hover:text-gold" />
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
