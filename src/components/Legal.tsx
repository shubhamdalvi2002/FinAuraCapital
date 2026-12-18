import React from 'react';
import {
  ShieldCheck,
  FileText,
  Scale,
  Phone,
  Mail,
  MessageCircle,
  AlertTriangle,
  Percent,
  Calculator,
  Building2,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useAmfiModal } from '../context/AmfiModalContext';

export const Legal: React.FC = () => {
  const { openModal } = useAmfiModal();
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const navItems = [
    { id: 'legal-privacy', label: '1. Privacy (DPDP)' },
    { id: 'legal-terms', label: '2. Terms of Use' },
    { id: 'legal-disclaimer', label: '3. Financial Disclaimer' },
    { id: 'legal-credentials', label: '4. AMFI & NISM' },
    { id: 'legal-commissions', label: '5. Commissions' },
    { id: 'legal-limitations', label: '6. Calculator Scope' },
    { id: 'legal-verticals', label: '7. Vertical Authorizations' },
    { id: 'legal-grievance', label: '8. Grievance Desk' },
  ];

  const authKeys = ['investments', 'insurance', 'banking', 'loans', 'taxation', 'pf-epfo'] as const;

  return (
    <section id="legal" className="py-20 px-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <div className="text-[0.72rem] tracking-[0.16em] uppercase text-emerald-brand dark:text-gold font-bold mb-2">
          Compliance, Privacy &amp; Transparency
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4 text-navy dark:text-white">
          Legal, Privacy &amp; Regulatory Disclosures
        </h1>
        <p className="text-muted-foreground text-sm md:text-base max-w-3xl leading-relaxed">
          Review how {SITE_CONFIG.brandName} handles enquiry data, platform terms of use, AMFI Mutual Fund Distributor credentials, Regular vs. Direct Plan commissions, vertical scope boundaries, and investor grievance support.
        </p>

        {/* Quick Section Jump Links */}
        <div className="flex flex-wrap gap-2 mt-6">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="px-3.5 py-2 rounded-lg bg-surface-card border border-navy/15 dark:border-gold/20 text-xs font-semibold text-navy dark:text-slate-200 hover:border-emerald-brand hover:text-emerald-brand dark:hover:border-gold dark:hover:text-gold transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-8">
        {/* 1. Privacy Policy */}
        <article
          id="legal-privacy"
          className="bg-surface-card border border-navy/12 dark:border-gold/18 rounded-2xl p-6 md:p-8 scroll-mt-24 shadow-xs"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-brand/10 dark:bg-gold/12 border border-emerald-brand/25 dark:border-gold/25 flex items-center justify-center text-emerald-brand dark:text-gold shrink-0">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy dark:text-white">
                1. Privacy &amp; Data Protection Policy (DPDP Notice)
              </h2>
              <p className="text-xs text-muted-foreground">
                India Digital Personal Data Protection Act, 2023 &amp; DPDP Rules, 2025 (Phased Implementation) &middot; {SITE_CONFIG.brandName}
              </p>
            </div>
          </div>

          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <div>
              <h3 className="text-navy dark:text-white font-semibold mb-1.5">
                What Personal Information You Voluntarily Share
              </h3>
              <p>
                This website does not require user accounts or login profiles. Personal details are entered only if you choose to submit an enquiry through our Contact page:
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>
                  <strong className="text-navy dark:text-white">Full Name</strong> (required) &mdash; to address you accurately during follow-up.
                </li>
                <li>
                  <strong className="text-navy dark:text-white">Phone Number</strong> (required) &mdash; to respond to your enquiry.
                </li>
                <li>
                  <strong className="text-navy dark:text-white">Email Address</strong> (optional) &mdash; to share requested illustrations or correspondence notes.
                </li>
                <li>
                  <strong className="text-navy dark:text-white">Topic Selection &amp; Message</strong> &mdash; to route your query (e.g., Mutual Fund Distribution, Financial Literacy, or Educational Calculators).
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-navy dark:text-white font-semibold mb-1.5">
                How Your Information Is Processed &amp; Stored
              </h3>
              <p>
                Details entered into the contact form are formatted locally inside your browser into a WhatsApp message directed to {SITE_CONFIG.brandName} ({SITE_CONFIG.whatsappDisplay}). This website maintains <strong className="text-navy dark:text-white">no server-side visitor database</strong> and never sells, rents, or trades personal information to third-party data brokers. Only your light/dark display theme preference and calculator tab inputs are handled locally in browser storage/memory.
              </p>
            </div>

            <div>
              <h3 className="text-navy dark:text-white font-semibold mb-1.5">
                Third-Party Platforms, Credentials Safety &amp; Your Rights
              </h3>
              <p>
                When you click through to WhatsApp, Google Forms, or NJ Wealth, your data on those external platforms is governed by their respective privacy policies. Under India&apos;s Digital Personal Data Protection framework (DPDP Act, 2023 and DPDP Rules, 2025 notified November 2025 with phased statutory commencement through 2027), you may contact our Grievance Desk via email or phone at any time to request correction, withdrawal of consent, or deletion of prior email/WhatsApp correspondence records.
              </p>
              <div className="mt-3 p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25 text-xs text-stone-800 dark:text-stone-200 leading-relaxed">
                <strong>Strict Security Rule:</strong> Never transmit OTPs, UPI PINs, net-banking passwords, NJ/demat passwords, CVV numbers, or EPFO UAN passwords on contact forms, WhatsApp, email, or phone calls. Privacy and terms text on this static site is informational and remains subject to formal legal-counsel review before statutory enforcement milestones.
              </div>
            </div>
          </div>
        </article>

        {/* 2. Terms of Use */}
        <article
          id="legal-terms"
          className="bg-surface-card border border-navy/12 dark:border-gold/18 rounded-2xl p-6 md:p-8 scroll-mt-24 shadow-xs"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-brand/10 dark:bg-gold/12 border border-emerald-brand/25 dark:border-gold/25 flex items-center justify-center text-emerald-brand dark:text-gold shrink-0">
              <FileText size={18} />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy dark:text-white">
                2. Terms of Use
              </h2>
              <p className="text-xs text-muted-foreground">Permitted Use &amp; Platform Boundaries</p>
            </div>
          </div>

          <div className="space-y-3.5 text-sm text-muted-foreground leading-relaxed">
            <p>
              By accessing {SITE_CONFIG.brandName}, you agree to use this website strictly for lawful informational, mutual fund distribution onboarding, and financial calculation and educational exploration purposes.
            </p>
            <p>
              <strong className="text-navy dark:text-white">No Contractual Offer or Guarantee:</strong>{' '}
              Content, calculator outputs, scenarios, and exported reports are illustrative tools only and do not represent a binding offer, assured return, tax filing opinion, or loan sanction.
            </p>
            <p>
              <strong className="text-navy dark:text-white">Third-Party Onboarding:</strong>{' '}
              Mutual fund investments executed via external NJ Wealth links are governed by SEBI/AMFI KYC regulations, Asset Management Company Scheme Information Documents (SIDs), Key Information Memoranda (KIMs), and NJ Wealth platform terms.
            </p>
          </div>
        </article>

        {/* 3. General Financial Disclaimer */}
        <article
          id="legal-disclaimer"
          className="bg-surface-card border border-navy/12 dark:border-gold/18 rounded-2xl p-6 md:p-8 scroll-mt-24 shadow-xs"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-brand/10 dark:bg-gold/12 border border-emerald-brand/25 dark:border-gold/25 flex items-center justify-center text-emerald-brand dark:text-gold shrink-0">
              <AlertTriangle size={18} />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy dark:text-white">
                3. General Financial &amp; Risk Disclaimer
              </h2>
              <p className="text-xs text-muted-foreground">Statutory Market Risk Warning &amp; Non-Advisory Positioning</p>
            </div>
          </div>

          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <div className="p-4 rounded-xl bg-surface-elevated border border-gold/25 text-navy dark:text-white font-semibold">
              &ldquo;{SITE_CONFIG.regulatoryDisclosures.sebiAmfiMandatoryWarning}&rdquo;
            </div>
            <p>{SITE_CONFIG.regulatoryDisclosures.notSebiRia}</p>
            <p>
              Past performance of any mutual fund scheme, asset class, or illustration does not assure or indicate future returns. Investments carry market, interest-rate, credit, liquidity, and inflation risks.
            </p>
          </div>
        </article>

        {/* 4. Mutual Fund Distribution & Credential Disclosure */}
        <article
          id="legal-credentials"
          className="bg-surface-card border border-navy/12 dark:border-gold/18 rounded-2xl p-6 md:p-8 scroll-mt-24 shadow-xs"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-brand/10 dark:bg-gold/12 border border-emerald-brand/25 dark:border-gold/25 flex items-center justify-center text-emerald-brand dark:text-gold shrink-0">
              <Scale size={18} />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy dark:text-white">
                4. Mutual Fund Distribution &amp; Credential Disclosures
              </h2>
              <p className="text-xs text-muted-foreground">
                AMFI {SITE_CONFIG.amfiArn} &middot; NISM Series V-A Exam Credential &middot; Non-RIA Clarification
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-4 rounded-xl bg-surface-elevated border border-gold/15 space-y-1.5">
              <div className="text-[11px] uppercase tracking-wider font-bold text-gold-dim dark:text-gold">
                AMFI Registration (ARN)
              </div>
              <div className="font-semibold text-navy dark:text-white">
                {SITE_CONFIG.credentials.amfiArn}
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed">
                Holder / Entity Mapping: {SITE_CONFIG.credentials.registeredHolderName}. Validity status: {SITE_CONFIG.credentials.arnValidityStatus}.
              </p>
              <button
                type="button"
                onClick={() => openModal('registry')}
                className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold text-emerald-brand dark:text-gold hover:underline cursor-pointer"
              >
                <span>Open Interactive ARN-353581 Verification</span>
              </button>
            </div>

            <div className="p-4 rounded-xl bg-surface-elevated border border-gold/15 space-y-1.5">
              <div className="text-[11px] uppercase tracking-wider font-bold text-gold-dim dark:text-gold">
                EUIN &amp; NISM Series V-A Status
              </div>
              <div className="font-semibold text-navy dark:text-white">
                {SITE_CONFIG.certification}
              </div>
              <p className="text-muted-foreground text-xs leading-relaxed">
                EUIN: {SITE_CONFIG.credentials.euinStatus}. Certification validity: {SITE_CONFIG.credentials.nismValidityStatus}. Passing NISM Series V-A is a distributor qualification, not SEBI Investment Adviser registration.
              </p>
            </div>
          </div>
        </article>

        {/* 5. Commission & Conflict-of-Interest Disclosure */}
        <article
          id="legal-commissions"
          className="bg-surface-card border border-navy/12 dark:border-gold/18 rounded-2xl p-6 md:p-8 scroll-mt-24 shadow-xs"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-brand/10 dark:bg-gold/12 border border-emerald-brand/25 dark:border-gold/25 flex items-center justify-center text-emerald-brand dark:text-gold shrink-0">
              <Percent size={18} />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy dark:text-white">
                5. Regular vs. Direct Plan &amp; Commission Disclosure
              </h2>
              <p className="text-xs text-muted-foreground">AMFI Code of Conduct Transparency</p>
            </div>
          </div>

          <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            <p>{SITE_CONFIG.regulatoryDisclosures.regularVsDirectDisclosure}</p>
            <p>
              Because Regular Plan Total Expense Ratios (TERs) incorporate distributor trail commission, Regular Plan NAVs reflect higher ongoing expenses than Direct Plans of the same scheme. Scheme-specific commission schedules can be provided prior to transaction execution upon request.
            </p>
          </div>
        </article>

        {/* 6. Calculator & Report Limitations */}
        <article
          id="legal-limitations"
          className="bg-surface-card border border-navy/12 dark:border-gold/18 rounded-2xl p-6 md:p-8 scroll-mt-24 shadow-xs"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-brand/10 dark:bg-gold/12 border border-emerald-brand/25 dark:border-gold/25 flex items-center justify-center text-emerald-brand dark:text-gold shrink-0">
              <Calculator size={18} />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy dark:text-white">
                6. Calculator, PDF &amp; Summary Sheet Limitations
              </h2>
              <p className="text-xs text-muted-foreground">Assumptions, Exclusions &amp; Tax Calculation Scope</p>
            </div>
          </div>

          <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            <p>{SITE_CONFIG.regulatoryDisclosures.calculatorAndReportDisclaimer}</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm">
              <li>
                <strong className="text-navy dark:text-white">SIP, Lumpsum, ELSS, SWP, STP, Retirement &amp; Goal:</strong>{' '}
                Use constant user-assumed annual return rates converted mathematically. Real market returns fluctuate daily, and figures exclude exit loads, capital gains taxes (STCG/LTCG), stamp duty, and Regular vs. Direct TER differences unless separately accounted for.
              </li>
              <li>
                <strong className="text-navy dark:text-white">Income Tax &amp; ELSS:</strong>{' '}
                Estimates follow published Finance Act slabs for resident individuals below 60 years with normal slab-rate income (excluding senior 60+/80+ slabs, HUF/NRI status, special-rate capital gains under Sec 111A/112A, and Sec 80CCD(2) employer NPS). Confirm final tax liability with a qualified Chartered Accountant before filing.
              </li>
              <li>
                <strong className="text-navy dark:text-white">EPF &amp; EMI:</strong>{' '}
                EPF default (8.25%) references the latest notified EPFO rate; future interest rates and statutory wage-ceiling notifications govern actual PF balances. Loan EMI calculations show standard reducing-balance schedules without processing fees, penal interest, or floating-rate resets.
              </li>
            </ul>
          </div>
        </article>

        {/* 7. Non-MF Vertical Authorizations & External Link Notices */}
        <article
          id="legal-verticals"
          className="bg-surface-card border border-navy/12 dark:border-gold/18 rounded-2xl p-6 md:p-8 scroll-mt-24 shadow-xs"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-brand/10 dark:bg-gold/12 border border-emerald-brand/25 dark:border-gold/25 flex items-center justify-center text-emerald-brand dark:text-gold shrink-0">
              <Building2 size={18} />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-navy dark:text-white">
                7. Service Authorization Status &amp; External Link Notices
              </h2>
              <p className="text-xs text-muted-foreground">Distinguishing Verified Distribution from Educational Verticals</p>
            </div>
          </div>

          <div className="space-y-3">
            {authKeys.map((key) => {
              const meta = SITE_CONFIG.serviceAuthorizations[key];
              return (
                <div
                  key={key}
                  className={`p-4 rounded-xl border text-xs leading-relaxed ${
                    meta.verified
                      ? 'bg-[#00B386]/5 border-[#00B386]/25'
                      : 'bg-amber-500/5 border-amber-500/20'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                    <span className="font-bold text-navy dark:text-white uppercase tracking-wider text-[11px]">
                      {key} &mdash; {meta.scopeLabel}
                    </span>
                    <span
                      className={`font-semibold ${
                        meta.verified ? 'text-[#008A68] dark:text-[#00D09C]' : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {meta.registrationLabel}
                    </span>
                  </div>
                  <p className="text-muted-foreground">{meta.notice}</p>
                </div>
              );
            })}

            <div className="p-4 rounded-xl bg-surface-elevated border border-gold/15 text-xs text-muted-foreground leading-relaxed space-y-1.5">
              <div className="font-semibold text-navy dark:text-white">
                External Partner Short-URL Security Notice
              </div>
              <p>{SITE_CONFIG.externalLinkNotices.njWealthHttpWarning}</p>
            </div>
          </div>
        </article>

        {/* 8. Grievance Contact */}
        <article
          id="legal-grievance"
          className="bg-surface-card border border-navy/12 dark:border-gold/18 rounded-2xl p-6 md:p-8 scroll-mt-24 shadow-xs"
        >
          <h2 className="font-serif text-2xl font-bold text-navy dark:text-white mb-2">
            8. Grievance &amp; Investor Support Contact
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            For any distributor service concerns, document requests, DPDP data correction/cessation requests, or compliance grievances, please contact our Grievance Desk:
          </p>

          <div className="grid sm:grid-cols-3 gap-4 mb-6">
            <a
              href={SITE_CONFIG.emailHref}
              className="flex items-start gap-3 p-4 rounded-xl bg-surface-elevated border border-gold/15 hover:border-gold/50 transition-colors"
            >
              <Mail size={18} className="text-gold-dim dark:text-gold shrink-0 mt-0.5" />
              <div className="min-w-0">
                <div className="text-[11px] uppercase tracking-wider font-bold text-gold-dim dark:text-gold">
                  Grievance Email
                </div>
                <div className="text-xs sm:text-sm font-medium text-navy dark:text-white break-all mt-0.5">
                  {SITE_CONFIG.email}
                </div>
              </div>
            </a>

            <a
              href={SITE_CONFIG.phoneHref}
              className="flex items-start gap-3 p-4 rounded-xl bg-surface-elevated border border-gold/15 hover:border-gold/50 transition-colors"
            >
              <Phone size={18} className="text-gold-dim dark:text-gold shrink-0 mt-0.5" />
              <div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-gold-dim dark:text-gold">
                  Distributor &amp; Support Phone
                </div>
                <div className="text-xs sm:text-sm font-medium text-navy dark:text-white mt-0.5">
                  {SITE_CONFIG.phoneDisplay}
                </div>
              </div>
            </a>

            <a
              href={SITE_CONFIG.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 p-4 rounded-xl bg-surface-elevated border border-gold/15 hover:border-gold/50 transition-colors"
            >
              <MessageCircle size={18} className="text-gold-dim dark:text-gold shrink-0 mt-0.5" />
              <div>
                <div className="text-[11px] uppercase tracking-wider font-bold text-gold-dim dark:text-gold">
                  WhatsApp Desk (External)
                </div>
                <div className="text-xs sm:text-sm font-medium text-navy dark:text-white mt-0.5">
                  {SITE_CONFIG.whatsappDisplay}
                </div>
              </div>
            </a>
          </div>

          <div className="pt-4 border-t border-gold/10 text-xs text-muted-foreground leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span>
              Principal Representative: <strong className="text-navy dark:text-white">{SITE_CONFIG.founderFullName}</strong> ({SITE_CONFIG.amfiArn} &middot; Physical correspondence address pending confirmation) &middot; Typical response within 2 business days.
            </span>
            <a
              href="https://scores.sebi.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-gold-dim dark:text-gold font-semibold hover:underline whitespace-nowrap shrink-0"
            >
              <span>SEBI SCORES Portal</span>
            </a>
          </div>
        </article>
      </div>
    </section>
  );
};
