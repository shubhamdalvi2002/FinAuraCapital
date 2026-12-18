import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  Award,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Info,
  Scale,
  ShieldAlert,
  ShieldCheck,
  X,
} from 'lucide-react';
import { OFFICIAL_PORTALS, SITE_CONFIG } from '../config/site';
import { AmfiModalTab, useAmfiModal } from '../context/AmfiModalContext';

export const AMFI_DISTRIBUTOR_LOCATOR_URL =
  'https://www.amfiindia.com/locate-your-nearest-mutual-fund-distributor-details';

interface VerificationStep {
  id: string;
  stepNumber: string;
  title: string;
  instruction: string;
  showCopyArn?: boolean;
}

const AMFI_VERIFICATION_STEPS: ReadonlyArray<VerificationStep> = [
  {
    id: 'step-copy-arn',
    stepNumber: '01',
    title: 'Copy AMFI Registration Number',
    instruction: `Copy "${SITE_CONFIG.amfiArn}" (or search distributor name "${SITE_CONFIG.founderName}") before opening AMFI’s public distributor registry.`,
    showCopyArn: true,
  },
  {
    id: 'step-open-amfi',
    stepNumber: '02',
    title: 'Open Official AMFI India Registry',
    instruction:
      'Visit AMFI’s Locate Mutual Fund Distributor page on amfiindia.com — the authoritative source for live Indian MFD registration status.',
  },
  {
    id: 'step-check-validity',
    stepNumber: '03',
    title: 'Confirm Active Status & Validity Window',
    instruction:
      'Verify that the registered holder name, individual/entity category, ARN validity start/end dates, and EUIN record appear active without suspension.',
  },
  {
    id: 'step-check-terms',
    stepNumber: '04',
    title: 'Confirm Regular Plan & Commission Disclosure',
    instruction:
      'Verify that Regular Plan mutual fund execution happens via NJ Wealth (Partner Code 103924) and request scheme-specific trail commission details before investing.',
  },
];

const SCOPE_BOUNDARIES: ReadonlyArray<{
  label: string;
  statusText: string;
  isAuthorized: boolean;
  detail: string;
}> = [
  {
    label: 'Mutual Fund Distribution (Regular Plans)',
    statusText: 'Active Declared Scope · AMFI ARN-353581',
    isAuthorized: true,
    detail:
      'Facilitates Regular Plan mutual fund transactions (SIP, Step-up SIP, Lumpsum, ELSS, STP, SWP) via NJ Wealth Partner Code 103924. AMCs pay trail commission from scheme TER.',
  },
  {
    label: 'NISM Series V-A Qualification',
    statusText: 'Certificate Linked · Renewal Pending Confirmation',
    isAuthorized: true,
    detail:
      'Prerequisite mutual fund distributor certification exam. Separate from AMFI ARN issuance and subject to 3-year validity and CPE renewal rules.',
  },
  {
    label: 'SEBI Investment Adviser (RIA)',
    statusText: 'Not Registered',
    isAuthorized: false,
    detail:
      'FinAura Capital is not a SEBI RIA and does not offer fee-only investment advisory, certified financial plans, or Direct Plan advisory mandates.',
  },
  {
    label: 'Insurance, Banking, Loans, Tax/GST & EPFO',
    statusText: 'Educational Literacy Only',
    isAuthorized: false,
    detail:
      'No verified IRDAI, RBI NBFC/bank, ICAI CA, GSTP, or EPFO government registration is displayed. Those verticals strictly provide educational information and calculators.',
  },
];

export const AmfiVerificationModal: React.FC = () => {
  const { isOpen, activeTab, closeModal, setActiveTab } = useAmfiModal();
  const [copiedArn, setCopiedArn] = useState(false);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});
  const [showPlanComparison, setShowPlanComparison] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal();
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeModal]);

  const handleCopyArn = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.amfiArn);
      setCopiedArn(true);
      window.setTimeout(() => setCopiedArn(false), 2000);
    } catch {
      setCopiedArn(false);
    }
  };

  const toggleStep = (stepId: string) => {
    setCheckedSteps((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const completedCount = AMFI_VERIFICATION_STEPS.filter(
    (s) => checkedSteps[s.id]
  ).length;

  const tabs: Array<{ id: AmfiModalTab; label: string }> = [
    { id: 'registry', label: 'Registry & Validity' },
    { id: 'verify-steps', label: 'Verify on AMFI' },
    { id: 'scope', label: 'Scope & Boundaries' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[1050] bg-black/65 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="amfi-verification-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl rounded-2xl bg-[rgb(var(--background))] border border-gold/25 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-gold/15 bg-surface-elevated flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-widest text-gold-dim dark:text-gold">
                  AMFI Regulatory Transparency
                </p>
                <h2
                  id="amfi-verification-modal-title"
                  className="font-serif text-xl sm:text-2xl font-bold text-stone-900 dark:text-white mt-1 text-balance"
                >
                  {SITE_CONFIG.founderFullName} &mdash; {SITE_CONFIG.amfiArn} Compliance Record
                </h2>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-muted-foreground mt-1.5 tabular-nums">
                  <span>{SITE_CONFIG.amfiArn}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>NJ Partner {SITE_CONFIG.njPartnerCode}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>{SITE_CONFIG.certification}</span>
                  <span aria-hidden="true">&middot;</span>
                  <span>Not a SEBI RIA</span>
                </div>
              </div>

              <button
                type="button"
                onClick={closeModal}
                aria-label="Close AMFI verification modal"
                className="p-2.5 rounded-xl border border-gold/20 text-muted-foreground hover:text-stone-900 dark:hover:text-white hover:border-gold/50 transition-colors cursor-pointer shrink-0 min-h-[40px] min-w-[40px] flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Interactive Segmented Tabs */}
            <div className="px-6 pt-4 pb-3 border-b border-gold/10 bg-[rgb(var(--background))] flex flex-wrap items-center justify-between gap-3">
              <div
                className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-surface-elevated border border-gold/15"
                role="tablist"
                aria-label="AMFI compliance sections"
              >
                {tabs.map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-gold text-stone-950 shadow-xs'
                          : 'text-muted-foreground hover:text-stone-900 dark:hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={handleCopyArn}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-gold/25 bg-surface-card text-xs font-semibold text-stone-900 dark:text-white hover:border-gold transition-colors whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
              >
                {copiedArn ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                    <span>Copied {SITE_CONFIG.amfiArn}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-gold-dim dark:text-gold" />
                    <span>Copy {SITE_CONFIG.amfiArn}</span>
                  </>
                )}
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 overflow-y-auto custom-scrollbar space-y-5 flex-1">
              {activeTab === 'registry' && (
                <div className="space-y-5">
                  {/* Honest Pending-Confirmation Notice */}
                  <div className="rounded-xl border border-amber-500/30 bg-amber-500/8 p-4 flex items-start gap-3">
                    <Info className="w-4 h-4 text-amber-700 dark:text-amber-300 shrink-0 mt-0.5" />
                    <div className="text-xs leading-relaxed text-stone-800 dark:text-stone-200">
                      <span className="font-semibold">Live Registry Notice:</span> Exact ARN renewal dates, EUIN assignment, and NISM 3-year validity dates are displayed as pending owner confirmation in website metadata so no unverified expiry dates are shown. Always confirm live active status directly on{' '}
                      <a
                        href={AMFI_DISTRIBUTOR_LOCATOR_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-semibold text-amber-800 dark:text-amber-200"
                      >
                        amfiindia.com
                      </a>
                      .
                    </div>
                  </div>

                  {/* Accession Metadata Definition Grid */}
                  <dl className="divide-y divide-gold/15 border-y border-gold/15 text-sm">
                    <div className="py-3.5 grid sm:grid-cols-12 gap-2 items-baseline">
                      <dt className="sm:col-span-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        AMFI ARN Number
                      </dt>
                      <dd className="sm:col-span-8 font-mono font-bold text-stone-900 dark:text-white tabular-nums flex flex-wrap items-center gap-3">
                        <span>{SITE_CONFIG.credentials.amfiArn}</span>
                        <span className="font-sans font-medium text-xs text-emerald-700 dark:text-emerald-400 inline-flex items-center gap-1">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          <span>Declared MFD Registration</span>
                        </span>
                      </dd>
                    </div>

                    <div className="py-3.5 grid sm:grid-cols-12 gap-2 items-baseline">
                      <dt className="sm:col-span-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Registered Holder
                      </dt>
                      <dd className="sm:col-span-8 text-stone-900 dark:text-stone-100">
                        <div className="font-semibold">{SITE_CONFIG.founderFullName}</div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {SITE_CONFIG.credentials.registeredHolderName}
                        </div>
                      </dd>
                    </div>

                    <div className="py-3.5 grid sm:grid-cols-12 gap-2 items-baseline">
                      <dt className="sm:col-span-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        ARN Validity Status
                      </dt>
                      <dd className="sm:col-span-8 text-stone-900 dark:text-stone-100">
                        <div className="inline-flex items-center gap-1.5 font-semibold text-amber-700 dark:text-amber-300 text-xs sm:text-sm">
                          <ShieldAlert className="w-4 h-4 shrink-0" />
                          <span>{SITE_CONFIG.credentials.arnValidityStatus}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                          AMFI ARNs require periodic renewal and active NISM / CPE compliance to remain valid for commission-eligible mutual fund distribution.
                        </p>
                      </dd>
                    </div>

                    <div className="py-3.5 grid sm:grid-cols-12 gap-2 items-baseline">
                      <dt className="sm:col-span-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        NISM Series V-A Exam
                      </dt>
                      <dd className="sm:col-span-8 text-stone-900 dark:text-stone-100 space-y-1.5">
                        <div className="font-semibold">{SITE_CONFIG.credentials.nismSeries}</div>
                        <div className="text-xs text-muted-foreground">
                          Validity: {SITE_CONFIG.credentials.nismValidityStatus}
                        </div>
                        <a
                          href={SITE_CONFIG.nismCertificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-dim dark:text-gold hover:underline"
                        >
                          <Award className="w-3.5 h-3.5" />
                          <span>Inspect NISM Certificate Copy</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </dd>
                    </div>

                    <div className="py-3.5 grid sm:grid-cols-12 gap-2 items-baseline">
                      <dt className="sm:col-span-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        EUIN Mapping
                      </dt>
                      <dd className="sm:col-span-8 text-xs sm:text-sm text-muted-foreground">
                        {SITE_CONFIG.credentials.euinStatus}
                      </dd>
                    </div>

                    <div className="py-3.5 grid sm:grid-cols-12 gap-2 items-baseline">
                      <dt className="sm:col-span-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Execution Platform
                      </dt>
                      <dd className="sm:col-span-8 text-stone-900 dark:text-stone-100">
                        <div className="font-semibold tabular-nums">
                          NJ Wealth Partner Code {SITE_CONFIG.njPartnerCode}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          Regular Plan Mutual Fund execution only. Investors may separately choose Direct Plans on AMC or RTA portals.
                        </div>
                      </dd>
                    </div>
                  </dl>
                </div>
              )}

              {activeTab === 'verify-steps' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-gold/15">
                    <div>
                      <h3 className="text-base font-bold text-stone-900 dark:text-white">
                        Independent 4-Step AMFI Verification
                      </h3>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        This static website does not query AMFI&apos;s private database directly. Follow these steps on AMFI&apos;s public portal:
                      </p>
                    </div>
                    <span className="text-xs font-mono font-semibold text-gold-dim dark:text-gold tabular-nums">
                      {completedCount} / {AMFI_VERIFICATION_STEPS.length} checked
                    </span>
                  </div>

                  <div className="space-y-2.5">
                    {AMFI_VERIFICATION_STEPS.map((step) => {
                      const done = Boolean(checkedSteps[step.id]);
                      return (
                        <div
                          key={step.id}
                          className={`rounded-xl border p-4 transition-colors ${
                            done
                              ? 'border-emerald-500/35 bg-emerald-500/6'
                              : 'border-gold/15 bg-surface-card'
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <button
                              type="button"
                              onClick={() => toggleStep(step.id)}
                              aria-pressed={done}
                              aria-label={`Mark step ${step.stepNumber} complete`}
                              className={`mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                                done
                                  ? 'bg-emerald-600 border-emerald-600 text-white'
                                  : 'border-gold/40 bg-surface-elevated text-transparent hover:border-gold'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>

                            <div className="min-w-0 flex-1 space-y-1.5">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs font-mono font-bold text-gold-dim dark:text-gold tabular-nums">
                                  {step.stepNumber}.
                                </span>
                                <span className="text-sm font-semibold text-stone-900 dark:text-white">
                                  {step.title}
                                </span>
                              </div>
                              <p className="text-xs text-muted-foreground leading-relaxed">
                                {step.instruction}
                              </p>
                              {step.showCopyArn && (
                                <button
                                  type="button"
                                  onClick={handleCopyArn}
                                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-gold-dim dark:text-gold hover:underline cursor-pointer tabular-nums"
                                >
                                  <Copy className="w-3 h-3" />
                                  <span>
                                    {copiedArn
                                      ? `Copied ${SITE_CONFIG.amfiArn} to clipboard`
                                      : `Copy ${SITE_CONFIG.amfiArn}`}
                                  </span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <a
                      href={AMFI_DISTRIBUTOR_LOCATOR_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gold text-stone-950 text-xs font-bold hover:bg-gold-light transition-colors whitespace-nowrap"
                    >
                      <span>Open AMFI Distributor Locator</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={OFFICIAL_PORTALS.amfiIndia.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gold/25 bg-surface-card text-xs font-semibold text-stone-900 dark:text-white hover:border-gold transition-colors whitespace-nowrap"
                    >
                      <span>AMFI Official Home</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={OFFICIAL_PORTALS.sebiScores.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gold/25 bg-surface-card text-xs font-semibold text-stone-900 dark:text-white hover:border-gold transition-colors whitespace-nowrap"
                    >
                      <span>SEBI SCORES Portal</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              )}

              {activeTab === 'scope' && (
                <div className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-3.5">
                    {SCOPE_BOUNDARIES.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-gold/15 bg-surface-card p-4 space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold text-stone-900 dark:text-white">
                            {item.label}
                          </h3>
                          {item.isAuthorized ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                          )}
                        </div>
                        <p
                          className={`text-xs font-semibold ${
                            item.isAuthorized
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-amber-700 dark:text-amber-300'
                          }`}
                        >
                          {item.statusText}
                        </p>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Interactive Regular vs Direct Plan Comparison Drawer */}
                  <div className="rounded-xl border border-gold/20 bg-surface-elevated p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <Scale className="w-4 h-4 text-gold-dim dark:text-gold" />
                        <span className="text-sm font-semibold text-stone-900 dark:text-white">
                          Regular Plan vs. Direct Plan Transparency
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowPlanComparison((prev) => !prev)}
                        aria-expanded={showPlanComparison}
                        className="px-3 py-1.5 rounded-lg border border-gold/25 bg-surface-card text-xs font-semibold text-gold-dim dark:text-gold hover:border-gold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {showPlanComparison ? 'Hide Comparison' : 'Compare Regular vs. Direct'}
                      </button>
                    </div>

                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {SITE_CONFIG.regulatoryDisclosures.regularVsDirectDisclosure}
                    </p>

                    {showPlanComparison && (
                      <div className="pt-2 border-t border-gold/15 overflow-x-auto">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead>
                            <tr className="border-b border-gold/15 text-muted-foreground">
                              <th className="py-2 pr-3 font-semibold">Aspect</th>
                              <th className="py-2 px-3 font-semibold">Regular Plan (ARN-353581)</th>
                              <th className="py-2 pl-3 font-semibold">Direct Plan (Self / RIA)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gold/10 text-stone-800 dark:text-stone-200">
                            <tr>
                              <td className="py-2 pr-3 font-medium">Distributor Facilitation</td>
                              <td className="py-2 px-3">Included (NJ Wealth onboarding &amp; service)</td>
                              <td className="py-2 pl-3">Self-managed or separate SEBI RIA fee</td>
                            </tr>
                            <tr>
                              <td className="py-2 pr-3 font-medium">Expense Ratio (TER)</td>
                              <td className="py-2 px-3">Higher (includes AMC trail commission)</td>
                              <td className="py-2 pl-3">Lower (excludes distributor commission)</td>
                            </tr>
                            <tr>
                              <td className="py-2 pr-3 font-medium">Underlying Portfolio</td>
                              <td className="py-2 px-3">Identical scheme portfolio &amp; fund manager</td>
                              <td className="py-2 pl-3">Identical scheme portfolio &amp; fund manager</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gold/15 bg-surface-elevated space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    to="/legal"
                    onClick={closeModal}
                    className="text-xs font-semibold text-gold-dim dark:text-gold hover:underline whitespace-nowrap"
                  >
                    Read Full Legal &amp; DPDP Disclosures
                  </Link>
                  <span aria-hidden="true" className="text-muted-foreground/40 text-xs">
                    &middot;
                  </span>
                  <a
                    href={SITE_CONFIG.nismCertificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-stone-800 dark:text-stone-200 hover:text-gold-dim dark:hover:text-gold whitespace-nowrap"
                  >
                    <span>NISM Certificate</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={AMFI_DISTRIBUTOR_LOCATOR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gold text-stone-950 text-xs font-bold hover:bg-gold-light transition-colors whitespace-nowrap"
                  >
                    <span>Verify on AMFI</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={closeModal}
                    className="px-4 py-2 rounded-xl border border-gold/25 bg-surface-card text-xs font-semibold text-stone-800 dark:text-stone-200 hover:border-gold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Close
                  </button>
                </div>
              </div>

              <p className="text-[11px] text-muted-foreground leading-snug">
                {SITE_CONFIG.regulatoryDisclosures.sebiAmfiMandatoryWarning}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
