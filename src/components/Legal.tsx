import React from 'react';
import { ShieldCheck, FileText, Scale, Phone, Mail, MessageCircle, ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export const Legal: React.FC = () => {
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="legal" className="py-20 px-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-10">
        <div className="text-[0.72rem] tracking-[0.16em] uppercase text-gold-dim dark:text-gold font-bold mb-2">
          Compliance &amp; Transparency
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold mb-4 text-stone-900 dark:text-white">
          Legal, Privacy &amp; Regulatory Disclosures
        </h1>
        <p className="text-muted-foreground text-sm md:text-base max-w-2xl leading-relaxed">
          Review how {SITE_CONFIG.brandName} handles enquiry data, platform terms of use, statutory mutual fund and insurance disclosures, and investor grievance support.
        </p>

        {/* Quick Section Jump Links */}
        <div className="flex flex-wrap gap-2.5 mt-6">
          {[
            { id: 'legal-privacy', label: 'Privacy Policy' },
            { id: 'legal-terms', label: 'Terms of Use' },
            { id: 'legal-disclosures', label: 'MF & Insurance Disclosures' },
            { id: 'legal-grievance', label: 'Grievance Contact' },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="px-4 py-2 rounded-lg bg-surface-card border border-gold/20 text-xs font-semibold text-stone-800 dark:text-stone-200 hover:border-gold hover:text-gold-dim dark:hover:text-gold transition-colors cursor-pointer"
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
          className="bg-surface-card border border-gold/15 rounded-2xl p-6 md:p-8 scroll-mt-24"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold-dim dark:text-gold shrink-0">
              <ShieldCheck size={18} />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-white">
                1. Privacy Policy
              </h2>
              <p className="text-xs text-muted-foreground">Effective 2026 &middot; {SITE_CONFIG.brandName}</p>
            </div>
          </div>

          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <div>
              <h3 className="text-stone-900 dark:text-white font-semibold mb-1.5">
                Information Collected via the Contact Form
              </h3>
              <p>
                When you submit an enquiry through our Contact page, you voluntarily provide the following details:
              </p>
              <ul className="list-disc pl-5 mt-2 space-y-1">
                <li>
                  <strong className="text-stone-900 dark:text-white">Full Name</strong> (required) &mdash; to address you accurately during follow-up.
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-white">Phone Number</strong> (required) &mdash; to contact you regarding your requested service.
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-white">Email Address</strong> (optional) &mdash; for sending requested documentation or follow-up notes.
                </li>
                <li>
                  <strong className="text-stone-900 dark:text-white">Service Vertical / Requirement</strong> (required) &amp; <strong className="text-stone-900 dark:text-white">Message</strong> (optional) &mdash; to route your query across Investments, Insurance, Banking, Loans, Taxation/GST, or PF/EPFO support.
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-stone-900 dark:text-white font-semibold mb-1.5">
                How Your Data Is Used
              </h3>
              <p>
                Details entered into the contact form are formatted locally in your browser into a pre-filled WhatsApp enquiry message addressed to {SITE_CONFIG.brandName} ({SITE_CONFIG.whatsappDisplay}). We use this information solely to respond to your enquiry, share relevant educational/product information, and assist with onboarding you request.
              </p>
            </div>

            <div>
              <h3 className="text-stone-900 dark:text-white font-semibold mb-1.5">
                Data Storage, Browser Preferences &amp; Third-Party Services
              </h3>
              <p>
                This website does not store contact form submissions in an external server database and never sells, rents, or shares your personal details with third-party marketers. Only your light/dark theme selection is saved locally in your browser storage. When you choose to proceed to external platforms (such as WhatsApp or NJ Wealth), those interactions are governed by the respective platform&apos;s privacy policy.
              </p>
            </div>
          </div>
        </article>

        {/* 2. Terms of Use */}
        <article
          id="legal-terms"
          className="bg-surface-card border border-gold/15 rounded-2xl p-6 md:p-8 scroll-mt-24"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold-dim dark:text-gold shrink-0">
              <FileText size={18} />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-white">
                2. Terms of Use
              </h2>
              <p className="text-xs text-muted-foreground">Platform Guidelines &amp; Scope</p>
            </div>
          </div>

          <div className="space-y-3.5 text-sm text-muted-foreground leading-relaxed">
            <p>
              By accessing {SITE_CONFIG.brandName}, you agree to use this website strictly for lawful informational and financial-planning exploration purposes.
            </p>
            <p>
              <strong className="text-stone-900 dark:text-white">Illustrative Tools &amp; Calculators:</strong>{' '}
              All SIP, SWP, STP, Retirement, Loan EMI, Goal, EPF, and Income Tax calculators generate mathematical illustrations based solely on user-entered assumptions. Actual investment returns, loan interest rates, statutory EPF rates, and final tax liabilities depend on market conditions, lender policies, and prevailing government notifications.
            </p>
            <p>
              <strong className="text-stone-900 dark:text-white">No Guaranteed Outcomes:</strong>{' '}
              Nothing on this website constitutes a promise of assured returns, legal advice, or a substitute for reading official offer documents, policy wordings, and statutory circulars.
            </p>
            <p>
              <strong className="text-stone-900 dark:text-white">External Execution Links:</strong>{' '}
              Transactions initiated via third-party portals such as NJ Wealth are subject to KYC verification, regulatory norms, and the terms of the respective asset management company or platform provider.
            </p>
          </div>
        </article>

        {/* 3. Mutual Fund & Insurance Disclosures */}
        <article
          id="legal-disclosures"
          className="bg-surface-card border border-gold/15 rounded-2xl p-6 md:p-8 scroll-mt-24"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold-dim dark:text-gold shrink-0">
              <Scale size={18} />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-white">
                3. Mutual Fund &amp; Insurance Disclosures
              </h2>
              <p className="text-xs text-muted-foreground">
                AMFI {SITE_CONFIG.amfiArn} &middot; NJ Partner Code {SITE_CONFIG.njPartnerCode}
              </p>
            </div>
          </div>

          <div className="space-y-4 text-sm text-muted-foreground leading-relaxed">
            <div className="p-4 rounded-xl bg-surface-elevated border border-gold/20 text-stone-900 dark:text-white font-medium">
              &ldquo;Mutual fund investments are subject to market risks, read all scheme-related documents carefully.&rdquo;
            </div>

            <p>
              <strong className="text-stone-900 dark:text-white">Mutual Fund Distribution:</strong>{' '}
              {SITE_CONFIG.brandName} ({SITE_CONFIG.founderFullName}) operates as an AMFI-Registered Mutual Fund Distributor holding registration <strong className="text-stone-900 dark:text-white">{SITE_CONFIG.amfiArn}</strong> (NISM Series V-A Certified, NJ Wealth Partner Code {SITE_CONFIG.njPartnerCode}). Mutual fund schemes are distributed on an execution/regular-plan basis, where trail commissions may be received from Asset Management Companies (AMCs) in accordance with SEBI and AMFI guidelines. Past performance is not indicative of future results.
            </p>

            <p>
              <strong className="text-stone-900 dark:text-white">Insurance Disclosures:</strong>{' '}
              Insurance is a subject matter of solicitation. Policy benefits, sum assured, riders, waiting periods, pre-existing disease clauses, exclusions, and claim settlements are governed strictly by the terms, conditions, and underwriting norms of the respective IRDAI-registered insurance company. Please review the official policy brochure and terms before purchasing any policy.
            </p>

            <p>
              <strong className="text-stone-900 dark:text-white">Banking, Loans, Taxation &amp; EPFO:</strong>{' '}
              Credit approvals, Loan Against Mutual Funds (LAMF) LTV limits, deposit interest rates, tax computations, and PF/EPFO settlements are subject to respective bank, NBFC, Income Tax Department, GSTN, and EPFO rules in force at the time of application.
            </p>
          </div>
        </article>

        {/* 4. Grievance Contact */}
        <article
          id="legal-grievance"
          className="bg-surface-card border border-gold/15 rounded-2xl p-6 md:p-8 scroll-mt-24"
        >
          <h2 className="font-serif text-2xl font-bold text-stone-900 dark:text-white mb-2">
            4. Grievance &amp; Investor Support Contact
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed mb-6">
            For any service concerns, distributor feedback, data removal requests, or compliance grievances, please reach out directly to our Grievance Desk:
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
                <div className="text-xs sm:text-sm font-medium text-stone-900 dark:text-white break-all mt-0.5">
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
                  Advisory &amp; Support Phone
                </div>
                <div className="text-xs sm:text-sm font-medium text-stone-900 dark:text-white mt-0.5">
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
                  WhatsApp Desk
                </div>
                <div className="text-xs sm:text-sm font-medium text-stone-900 dark:text-white mt-0.5">
                  {SITE_CONFIG.whatsappDisplay}
                </div>
              </div>
            </a>
          </div>

          <div className="pt-4 border-t border-gold/10 text-xs text-muted-foreground leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span>
              Principal Representative: <strong className="text-stone-900 dark:text-white">{SITE_CONFIG.founderFullName}</strong> ({SITE_CONFIG.amfiArn}) &middot; Typical resolution response within 2 business days.
            </span>
            <a
              href="https://scores.sebi.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-gold-dim dark:text-gold font-semibold hover:underline whitespace-nowrap shrink-0"
            >
              <span>SEBI SCORES Portal</span>
              <ExternalLink size={12} />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
};
