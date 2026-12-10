import React from 'react';
import { ShieldCheck, FileText, Scale, AlertTriangle, Lock } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export const LegalDisclosures: React.FC = () => {
  return (
    <section id="legal" className="py-20 px-6 max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-widest font-bold text-gold-dim dark:text-gold">
          <Scale className="w-4 h-4" />
          <span>Regulatory &amp; Compliance</span>
        </div>
        <h1 className="font-serif text-3xl md:text-5xl font-bold text-stone-900 dark:text-white">
          Legal, Risk &amp; Privacy Disclosures
        </h1>
        <p className="text-sm text-muted-foreground max-w-2xl mx-auto">
          Clear regulatory transparency for visitors exploring {SITE_CONFIG.brandName}.
        </p>
      </div>

      <div className="space-y-6">
        <DisclosureCard
          icon={<AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />}
          title="1. Mutual Fund Risk Disclaimer"
        >
          Mutual Fund investments are subject to market risks, read all scheme related documents carefully. Past performance is not indicative of future returns. Neither {SITE_CONFIG.brandName} nor {SITE_CONFIG.founderFullName} guarantees capital protection or fixed yields on market-linked instruments.
        </DisclosureCard>

        <DisclosureCard
          icon={<ShieldCheck className="w-5 h-5 text-gold-dim dark:text-gold" />}
          title="2. AMFI Registration & Distributor Disclosure"
        >
          {SITE_CONFIG.brandName} is operated by {SITE_CONFIG.founderFullName}, an AMFI Registered Mutual Fund Distributor ({SITE_CONFIG.amfiArn}) and NISM Series V-A certificate holder. As a mutual fund distributor, {SITE_CONFIG.brandName} facilitates execution of regular-plan mutual fund transactions and earns trail commissions from Asset Management Companies, and is not a SEBI Registered Investment Adviser (RIA).
        </DisclosureCard>

        <DisclosureCard
          icon={<FileText className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />}
          title="3. Calculators & Rule-Based Assistant"
        >
          All planning calculators (SIP, SWP, STP, Retirement, EMI, Goal) and the rule-based FinAura Assistant provide mathematical illustrations and general definitions only. Outputs depend entirely on user-entered assumptions and should not be relied upon as guaranteed projections.
        </DisclosureCard>

        <DisclosureCard
          icon={<Lock className="w-5 h-5 text-stone-700 dark:text-stone-300" />}
          title="4. Static Website & Visitor Privacy Policy"
        >
          This website is hosted statically without server databases, persistent user accounts, or tracking cookies. Contact details entered into our enquiry helper are formatted directly into a WhatsApp draft in your browser and are not persisted in localStorage, sessionStorage, or remote databases. For questions, contact {SITE_CONFIG.email} or call {SITE_CONFIG.phoneDisplay}.
        </DisclosureCard>
      </div>
    </section>
  );
};

const DisclosureCard = ({
  icon,
  title,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  children: React.ReactNode;
}) => (
  <article className="bg-surface-card border border-gold/15 rounded-2xl p-6 shadow-xs space-y-2">
    <div className="flex items-center gap-2.5">
      {icon}
      <h2 className="font-serif text-lg md:text-xl font-bold text-stone-900 dark:text-white">{title}</h2>
    </div>
    <p className="text-sm text-muted-foreground leading-relaxed">{children}</p>
  </article>
);
