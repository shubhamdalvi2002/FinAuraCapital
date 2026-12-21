import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  Building2,
  Calculator,
  ChevronRight,
  ExternalLink,
  FileText,
  Mail,
  MessageCircle,
  Percent,
  Phone,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { useAmfiModal } from '../context/AmfiModalContext';
import {
  AnimatedSection,
  EditorialSection,
  PremiumCard,
  PremiumPageLayout,
  RevealText,
} from './premium';

const NAV_ITEMS = [
  { id: 'legal-privacy', label: '1. Privacy (DPDP)' },
  { id: 'legal-terms', label: '2. Terms of Use' },
  { id: 'legal-disclaimer', label: '3. Financial Disclaimer' },
  { id: 'legal-credentials', label: '4. AMFI & NISM' },
  { id: 'legal-commissions', label: '5. Commissions' },
  { id: 'legal-limitations', label: '6. Calculator Scope' },
  { id: 'legal-verticals', label: '7. Vertical Authorizations' },
  { id: 'legal-grievance', label: '8. Grievance Desk' },
] as const;

const AUTH_KEYS = ['investments', 'insurance', 'banking', 'loans', 'taxation', 'pf-epfo'] as const;

export const Legal: React.FC = () => {
  const { openModal } = useAmfiModal();
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <PremiumPageLayout id="legal" as="div" tone="primary" showProgressBar>
      {/* Institutional Header */}
      <EditorialSection
        tone="secondary"
        className="pt-10 sm:pt-14 pb-12 sm:pb-16 border-b border-[#E5E7EB] dark:border-white/10"
      >
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-1.5 text-xs text-[#6E6E73] dark:text-[#A1A1A6] mb-8"
        >
          <Link to="/" className="hover:text-[#059669] dark:hover:text-[#34D399] transition-colors">
            Home
          </Link>
          <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />
          <span className="font-medium text-[#1D1D1F] dark:text-[#F5F5F7]" aria-current="page">
            Legal &amp; Disclosures
          </span>
        </nav>

        <div className="max-w-3xl space-y-4">
          <RevealText
            as="p"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-[#059669] dark:text-[#34D399]"
          >
            Compliance, Privacy &amp; Transparency
          </RevealText>
          <RevealText
            as="h1"
            delay={0.05}
            className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#1D1D1F] dark:text-[#F5F5F7] [text-wrap:balance]"
          >
            Legal, Privacy &amp; Regulatory Disclosures
          </RevealText>
          <RevealText
            as="p"
            delay={0.1}
            className="text-sm sm:text-lg text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed"
          >
            Review how {SITE_CONFIG.brandName} handles enquiry data, platform terms of use, AMFI Mutual Fund Distributor credentials, Regular vs. Direct Plan commissions, vertical scope boundaries, and investor grievance support.
          </RevealText>
        </div>

        {/* Mobile/Tablet scrollable jump bar */}
        <div className="lg:hidden flex items-center gap-2 overflow-x-auto no-scrollbar pt-7 -mx-4 px-4 sm:mx-0 sm:px-0">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollToSection(item.id)}
              className="px-3.5 py-2 rounded-full bg-[#FFFFFF] dark:bg-[#1C1C1E] border border-[#E5E7EB] dark:border-white/10 text-xs font-medium text-[#1D1D1F] dark:text-[#F5F5F7] hover:border-[#059669]/60 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
            >
              {item.label}
            </button>
          ))}
        </div>
      </EditorialSection>

      {/* Main Sticky Rail + Reading Chapters */}
      <EditorialSection tone="primary">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Desktop Sticky Chapter Index */}
          <aside className="hidden lg:block lg:col-span-3 lg:sticky lg:top-28">
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6E6E73] dark:text-[#A1A1A6] mb-3 px-3">
              Chapters
            </p>
            <nav aria-label="Legal document sections" className="space-y-0.5 border-l border-[#E5E7EB] dark:border-white/10">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left pl-4 pr-2 py-2 text-xs sm:text-[13px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] hover:text-[#1D1D1F] dark:hover:text-[#F5F5F7] hover:border-l-2 hover:border-[#059669] -ml-[1px] transition-colors cursor-pointer"
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </aside>

          {/* Editorial Chapters */}
          <div className="lg:col-span-9 space-y-6 max-w-3xl">
            {/* 1. Privacy Policy */}
            <AnimatedSection id="legal-privacy" className="scroll-mt-24">
              <PremiumCard as="article" className="p-6 sm:p-8 lg:p-9 space-y-5">
                <ChapterHeading
                  icon={<ShieldCheck className="w-4 h-4" aria-hidden="true" />}
                  title="1. Privacy & Data Protection Policy (DPDP Notice)"
                  subtitle={`India Digital Personal Data Protection Act, 2023 & DPDP Rules, 2025 (Phased Implementation) · ${SITE_CONFIG.brandName}`}
                />
                <div className="space-y-4 text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-[1.72]">
                  <div>
                    <h3 className="text-[#1D1D1F] dark:text-[#F5F5F7] font-semibold mb-1.5">
                      What Personal Information You Voluntarily Share
                    </h3>
                    <p>
                      This website does not require user accounts or login profiles. Personal details are entered only if you choose to submit an enquiry through our Contact page:
                    </p>
                    <ul className="list-disc pl-5 mt-2 space-y-1">
                      <li>
                        <strong className="text-[#1D1D1F] dark:text-[#F5F5F7]">Full Name</strong> (required) &mdash; to address you accurately during follow-up.
                      </li>
                      <li>
                        <strong className="text-[#1D1D1F] dark:text-[#F5F5F7]">Phone Number</strong> (required) &mdash; to respond to your enquiry.
                      </li>
                      <li>
                        <strong className="text-[#1D1D1F] dark:text-[#F5F5F7]">Email Address</strong> (optional) &mdash; to share requested illustrations or correspondence notes.
                      </li>
                      <li>
                        <strong className="text-[#1D1D1F] dark:text-[#F5F5F7]">Topic Selection &amp; Message</strong> &mdash; to route your query (e.g., Mutual Fund Distribution, Financial Literacy, or Educational Calculators).
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-[#1D1D1F] dark:text-[#F5F5F7] font-semibold mb-1.5">
                      How Your Information Is Processed &amp; Stored
                    </h3>
                    <p>
                      Details entered into the contact form are formatted locally inside your browser into a WhatsApp message directed to {SITE_CONFIG.brandName} ({SITE_CONFIG.whatsappDisplay}). This website maintains{' '}
                      <strong className="text-[#1D1D1F] dark:text-[#F5F5F7]">no server-side visitor database</strong>{' '}
                      and never sells, rents, or trades personal information to third-party data brokers. Only your light/dark display theme preference and calculator tab inputs are handled locally in browser storage/memory.
                    </p>
                  </div>

                  <div>
                    <h3 className="text-[#1D1D1F] dark:text-[#F5F5F7] font-semibold mb-1.5">
                      Third-Party Platforms, Credentials Safety &amp; Your Rights
                    </h3>
                    <p>
                      When you click through to WhatsApp, Google Forms, or NJ Wealth, your data on those external platforms is governed by their respective privacy policies. Under India&apos;s Digital Personal Data Protection framework (DPDP Act, 2023 and DPDP Rules, 2025 notified November 2025 with phased statutory commencement through 2027), you may contact our Grievance Desk via email or phone at any time to request correction, withdrawal of consent, or deletion of prior email/WhatsApp correspondence records.
                    </p>
                    <div className="mt-4 p-4 rounded-2xl bg-[#D4AF37]/8 border border-[#D4AF37]/30 text-xs text-[#1D1D1F] dark:text-[#F5F5F7] leading-relaxed">
                      <strong>Strict Security Rule:</strong> Never transmit OTPs, UPI PINs, net-banking passwords, NJ/demat passwords, CVV numbers, or EPFO UAN passwords on contact forms, WhatsApp, email, or phone calls. Privacy and terms text on this static site is informational and remains subject to formal legal-counsel review before statutory enforcement milestones.
                    </div>
                  </div>
                </div>
              </PremiumCard>
            </AnimatedSection>

            {/* 2. Terms of Use */}
            <AnimatedSection id="legal-terms" className="scroll-mt-24">
              <PremiumCard as="article" className="p-6 sm:p-8 lg:p-9 space-y-4">
                <ChapterHeading
                  icon={<FileText className="w-4 h-4" aria-hidden="true" />}
                  title="2. Terms of Use"
                  subtitle="Permitted Use & Platform Boundaries"
                />
                <div className="space-y-3.5 text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-[1.72]">
                  <p>
                    By accessing {SITE_CONFIG.brandName}, you agree to use this website strictly for lawful informational, mutual fund distribution onboarding, and financial calculation and educational exploration purposes.
                  </p>
                  <p>
                    <strong className="text-[#1D1D1F] dark:text-[#F5F5F7]">No Contractual Offer or Guarantee:</strong>{' '}
                    Content, calculator outputs, scenarios, and exported reports are illustrative tools only and do not represent a binding offer, assured return, tax filing opinion, or loan sanction.
                  </p>
                  <p>
                    <strong className="text-[#1D1D1F] dark:text-[#F5F5F7]">Third-Party Onboarding:</strong>{' '}
                    Mutual fund investments executed via external NJ Wealth links are governed by SEBI/AMFI KYC regulations, Asset Management Company Scheme Information Documents (SIDs), Key Information Memoranda (KIMs), and NJ Wealth platform terms.
                  </p>
                </div>
              </PremiumCard>
            </AnimatedSection>

            {/* 3. General Financial Disclaimer */}
            <AnimatedSection id="legal-disclaimer" className="scroll-mt-24">
              <PremiumCard as="article" className="p-6 sm:p-8 lg:p-9 space-y-4">
                <ChapterHeading
                  icon={<AlertTriangle className="w-4 h-4" aria-hidden="true" />}
                  title="3. General Financial & Risk Disclaimer"
                  subtitle="Statutory Market Risk Warning & Non-Advisory Positioning"
                />
                <div className="space-y-4 text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-[1.72]">
                  <div className="p-4 sm:p-5 rounded-2xl bg-[#F5F5F7] dark:bg-[#161618] border border-[#D4AF37]/35 text-[#1D1D1F] dark:text-[#F5F5F7] font-semibold leading-relaxed">
                    &ldquo;{SITE_CONFIG.regulatoryDisclosures.sebiAmfiMandatoryWarning}&rdquo;
                  </div>
                  <p>{SITE_CONFIG.regulatoryDisclosures.notSebiRia}</p>
                  <p>
                    Past performance of any mutual fund scheme, asset class, or illustration does not assure or indicate future returns. Investments carry market, interest-rate, credit, liquidity, and inflation risks.
                  </p>
                </div>
              </PremiumCard>
            </AnimatedSection>

            {/* 4. Credentials */}
            <AnimatedSection id="legal-credentials" className="scroll-mt-24">
              <PremiumCard as="article" className="p-6 sm:p-8 lg:p-9 space-y-5">
                <ChapterHeading
                  icon={<Scale className="w-4 h-4" aria-hidden="true" />}
                  title="4. Mutual Fund Distribution & Credential Disclosures"
                  subtitle={`AMFI ${SITE_CONFIG.amfiArn} · NISM Series V-A Exam Credential · Non-RIA Clarification`}
                />
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-2xl bg-[#F5F5F7] dark:bg-[#161618] border border-[#E5E7EB] dark:border-white/10 space-y-2">
                    <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#9A7418] dark:text-[#D4AF37]">
                      AMFI Registration (ARN)
                    </div>
                    <div className="text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7] tabular-nums">
                      {SITE_CONFIG.credentials.amfiArn}
                    </div>
                    <p className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                      Holder / Entity Mapping: {SITE_CONFIG.credentials.registeredHolderName}. Validity status: {SITE_CONFIG.credentials.arnValidityStatus}.
                    </p>
                    <button
                      type="button"
                      onClick={() => openModal('registry')}
                      className="inline-flex items-center gap-1 pt-1 text-xs font-semibold text-[#059669] dark:text-[#34D399] hover:underline cursor-pointer"
                    >
                      <span>Open Interactive ARN-353581 Verification</span>
                    </button>
                  </div>

                  <div className="p-5 rounded-2xl bg-[#F5F5F7] dark:bg-[#161618] border border-[#E5E7EB] dark:border-white/10 space-y-2">
                    <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-[#9A7418] dark:text-[#D4AF37]">
                      EUIN &amp; NISM Series V-A Status
                    </div>
                    <div className="text-sm font-bold text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {SITE_CONFIG.certification}
                    </div>
                    <p className="text-xs text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                      EUIN: {SITE_CONFIG.credentials.euinStatus}. Certification validity: {SITE_CONFIG.credentials.nismValidityStatus}. Passing NISM Series V-A is a distributor qualification, not SEBI Investment Adviser registration.
                    </p>
                  </div>
                </div>
              </PremiumCard>
            </AnimatedSection>

            {/* 5. Commissions */}
            <AnimatedSection id="legal-commissions" className="scroll-mt-24">
              <PremiumCard as="article" className="p-6 sm:p-8 lg:p-9 space-y-4">
                <ChapterHeading
                  icon={<Percent className="w-4 h-4" aria-hidden="true" />}
                  title="5. Regular vs. Direct Plan & Commission Disclosure"
                  subtitle="AMFI Code of Conduct Transparency"
                />
                <div className="space-y-3 text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-[1.72]">
                  <p>{SITE_CONFIG.regulatoryDisclosures.regularVsDirectDisclosure}</p>
                  <p>
                    Because Regular Plan Total Expense Ratios (TERs) incorporate distributor trail commission, Regular Plan NAVs reflect higher ongoing expenses than Direct Plans of the same scheme. Scheme-specific commission schedules can be provided prior to transaction execution upon request.
                  </p>
                </div>
              </PremiumCard>
            </AnimatedSection>

            {/* 6. Calculator Limitations */}
            <AnimatedSection id="legal-limitations" className="scroll-mt-24">
              <PremiumCard as="article" className="p-6 sm:p-8 lg:p-9 space-y-4">
                <ChapterHeading
                  icon={<Calculator className="w-4 h-4" aria-hidden="true" />}
                  title="6. Calculator, PDF & Summary Sheet Limitations"
                  subtitle="Assumptions, Exclusions & Tax Calculation Scope"
                />
                <div className="space-y-3.5 text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-[1.72]">
                  <p>{SITE_CONFIG.regulatoryDisclosures.calculatorAndReportDisclaimer}</p>
                  <ul className="list-disc pl-5 space-y-2 text-xs sm:text-sm">
                    <li>
                      <strong className="text-[#1D1D1F] dark:text-[#F5F5F7]">
                        SIP, Lumpsum, ELSS, SWP, STP, Retirement &amp; Goal:
                      </strong>{' '}
                      Use constant user-assumed annual return rates converted mathematically. Real market returns fluctuate daily, and figures exclude exit loads, capital gains taxes (STCG/LTCG), stamp duty, and Regular vs. Direct TER differences unless separately accounted for.
                    </li>
                    <li>
                      <strong className="text-[#1D1D1F] dark:text-[#F5F5F7]">Income Tax &amp; ELSS:</strong>{' '}
                      Estimates follow published Finance Act slabs for resident individuals below 60 years with normal slab-rate income (excluding senior 60+/80+ slabs, HUF/NRI status, special-rate capital gains under Sec 111A/112A, and Sec 80CCD(2) employer NPS). Confirm final tax liability with a qualified Chartered Accountant before filing.
                    </li>
                    <li>
                      <strong className="text-[#1D1D1F] dark:text-[#F5F5F7]">EPF &amp; EMI:</strong>{' '}
                      EPF default (8.25%) references the latest notified EPFO rate; future interest rates and statutory wage-ceiling notifications govern actual PF balances. Loan EMI calculations show standard reducing-balance schedules without processing fees, penal interest, or floating-rate resets.
                    </li>
                  </ul>
                </div>
              </PremiumCard>
            </AnimatedSection>

            {/* 7. Vertical Authorizations */}
            <AnimatedSection id="legal-verticals" className="scroll-mt-24">
              <PremiumCard as="article" className="p-6 sm:p-8 lg:p-9 space-y-5">
                <ChapterHeading
                  icon={<Building2 className="w-4 h-4" aria-hidden="true" />}
                  title="7. Service Authorization Status & External Link Notices"
                  subtitle="Distinguishing Verified Distribution from Educational Verticals"
                />
                <div className="space-y-3">
                  {AUTH_KEYS.map((key) => {
                    const meta = SITE_CONFIG.serviceAuthorizations[key];
                    return (
                      <div
                        key={key}
                        className={`p-4 rounded-2xl border text-xs leading-relaxed ${
                          meta.verified
                            ? 'bg-[#059669]/6 border-[#059669]/25'
                            : 'bg-[#D4AF37]/6 border-[#D4AF37]/25'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <span className="font-bold text-[#1D1D1F] dark:text-[#F5F5F7] uppercase tracking-wider text-[11px]">
                            {key} &mdash; {meta.scopeLabel}
                          </span>
                          <span
                            className={`font-semibold ${
                              meta.verified
                                ? 'text-[#059669] dark:text-[#34D399]'
                                : 'text-[#9A7418] dark:text-[#D4AF37]'
                            }`}
                          >
                            {meta.registrationLabel}
                          </span>
                        </div>
                        <p className="text-[#6E6E73] dark:text-[#A1A1A6]">{meta.notice}</p>
                      </div>
                    );
                  })}

                  <div className="p-4 rounded-2xl bg-[#F5F5F7] dark:bg-[#161618] border border-[#E5E7EB] dark:border-white/10 text-xs text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed space-y-1">
                    <div className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                      External Partner Short-URL Security Notice
                    </div>
                    <p>{SITE_CONFIG.externalLinkNotices.njWealthHttpWarning}</p>
                  </div>
                </div>
              </PremiumCard>
            </AnimatedSection>

            {/* 8. Grievance Contact */}
            <AnimatedSection id="legal-grievance" className="scroll-mt-24">
              <PremiumCard as="article" className="p-6 sm:p-8 lg:p-9 space-y-6">
                <div className="space-y-2">
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                    8. Grievance &amp; Investor Support Contact
                  </h2>
                  <p className="text-sm text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                    For any distributor service concerns, document requests, DPDP data correction/cessation requests, or compliance grievances, please contact our Grievance Desk:
                  </p>
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <a
                    href={SITE_CONFIG.emailHref}
                    className="flex items-start gap-3 p-4 rounded-2xl bg-[#F5F5F7] dark:bg-[#161618] border border-[#E5E7EB] dark:border-white/10 hover:border-[#059669]/50 transition-colors"
                  >
                    <Mail className="w-4 h-4 text-[#059669] dark:text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="min-w-0">
                      <div className="text-[11px] uppercase tracking-wider font-semibold text-[#6E6E73] dark:text-[#A1A1A6]">
                        Grievance Email
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] break-all mt-0.5">
                        {SITE_CONFIG.email}
                      </div>
                    </div>
                  </a>

                  <a
                    href={SITE_CONFIG.phoneHref}
                    className="flex items-start gap-3 p-4 rounded-2xl bg-[#F5F5F7] dark:bg-[#161618] border border-[#E5E7EB] dark:border-white/10 hover:border-[#059669]/50 transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#059669] dark:text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider font-semibold text-[#6E6E73] dark:text-[#A1A1A6]">
                        Distributor &amp; Support Phone
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mt-0.5">
                        {SITE_CONFIG.phoneDisplay}
                      </div>
                    </div>
                  </a>

                  <a
                    href={SITE_CONFIG.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3 p-4 rounded-2xl bg-[#F5F5F7] dark:bg-[#161618] border border-[#E5E7EB] dark:border-white/10 hover:border-[#059669]/50 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#059669] dark:text-[#D4AF37] shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <div className="text-[11px] uppercase tracking-wider font-semibold text-[#6E6E73] dark:text-[#A1A1A6]">
                        WhatsApp Desk (External)
                      </div>
                      <div className="text-xs sm:text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] mt-0.5">
                        {SITE_CONFIG.whatsappDisplay}
                      </div>
                    </div>
                  </a>
                </div>

                <div className="pt-5 border-t border-[#E5E7EB] dark:border-white/10 text-xs text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <span>
                    Principal Representative:{' '}
                    <strong className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                      {SITE_CONFIG.founderFullName}
                    </strong>{' '}
                    ({SITE_CONFIG.amfiArn} &middot; Physical correspondence address pending confirmation) &middot; Typical response within 2 business days.
                  </span>
                  <a
                    href="https://scores.sebi.gov.in/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#059669] dark:text-[#D4AF37] font-semibold hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>SEBI SCORES Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </PremiumCard>
            </AnimatedSection>
          </div>
        </div>
      </EditorialSection>
    </PremiumPageLayout>
  );
};

const ChapterHeading: React.FC<{
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}> = ({ icon, title, subtitle }) => (
  <div className="flex items-start gap-3.5">
    <div className="w-9 h-9 rounded-xl bg-[#F5F5F7] dark:bg-[#161618] border border-[#E5E7EB] dark:border-white/10 flex items-center justify-center text-[#059669] dark:text-[#D4AF37] shrink-0 mt-0.5">
      {icon}
    </div>
    <div className="space-y-0.5 min-w-0">
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7] leading-snug">
        {title}
      </h2>
      <p className="text-xs text-[#6E6E73] dark:text-[#A1A1A6]">{subtitle}</p>
    </div>
  </div>
);
