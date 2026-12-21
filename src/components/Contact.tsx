import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  ChevronRight,
  Facebook,
  Globe,
  Info,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import {
  SERVICE_VERTICALS,
  findServiceByEnquiryOrName,
  getServicesByVertical,
} from '../data/servicesData';
import { getAvailabilityBadgeClasses } from './VerticalIcon';
import {
  AnimatedSection,
  EditorialSection,
  PremiumCard,
  PremiumPageLayout,
  RevealText,
} from './premium';

interface ContactProps {
  preselectedService?: string;
}

function resolveInitialServiceValue(preselected?: string): string {
  if (!preselected) return '';
  const matchedItem = findServiceByEnquiryOrName(preselected);
  if (matchedItem) return matchedItem.enquiryValue;
  return preselected;
}

export const Contact: React.FC<ContactProps> = ({ preselectedService }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: resolveInitialServiceValue(preselectedService),
    message: '',
  });
  const [status, setStatus] = useState<{
    type: 'success' | 'error';
    msg: string;
    whatsappUrl?: string;
  } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({
        ...prev,
        service: resolveInitialServiceValue(preselectedService),
      }));
    }
  }, [preselectedService]);

  const selectedCatalogItem = useMemo(
    () => findServiceByEnquiryOrName(formData.service),
    [formData.service]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.service) {
      setStatus({ type: 'error', msg: 'Please fill in all required fields (*)' });
      return;
    }

    const scopeLine = selectedCatalogItem
      ? `Scope: ${selectedCatalogItem.authorization.status} (${selectedCatalogItem.authorization.providerScope})\n`
      : '';

    const text =
      `*New Financial Enquiry - ${SITE_CONFIG.brandName}*\n\n` +
      `Name: ${formData.name.trim()}\n` +
      `Phone: ${formData.phone.trim()}\n` +
      `Email: ${formData.email.trim() || 'Not provided'}\n` +
      `Selected Service: ${formData.service}\n` +
      scopeLine +
      `Message: ${formData.message.trim() || 'No additional message'}\n\n` +
      `_Submitted via website form (no sensitive OTP/KYC credentials shared)_`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodedText}`;

    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setStatus({
      type: 'success',
      msg: 'WhatsApp enquiry prepared. If a new tab did not open automatically, use the direct link below:',
      whatsappUrl,
    });
    setFormData({ name: '', phone: '', email: '', service: '', message: '' });
  };

  return (
    <PremiumPageLayout id="contact" as="div" tone="secondary">
      {/* Header */}
      <EditorialSection
        tone="primary"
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
            Contact
          </span>
        </nav>

        <div className="max-w-3xl space-y-4">
          <RevealText
            as="p"
            className="text-xs font-semibold uppercase tracking-[0.2em] text-[#059669] dark:text-[#34D399]"
          >
            Get In Touch &middot; Direct Support Desk
          </RevealText>
          <RevealText
            as="h1"
            delay={0.05}
            className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#1D1D1F] dark:text-[#F5F5F7] [text-wrap:balance]"
          >
            Let&apos;s Start Your Financial Journey
          </RevealText>
          <RevealText
            as="p"
            delay={0.1}
            className="text-sm sm:text-lg text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed"
          >
            Connect for Regular Plan Mutual Fund Distribution (AMFI {SITE_CONFIG.amfiArn}) or educational queries across Protection, Banking Liquidity, Credit Readiness, Tax/GST Prep &amp; EPFO Literacy.
          </RevealText>
        </div>
      </EditorialSection>

      {/* Split Editorial Channels + Form */}
      <EditorialSection tone="secondary">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact Channels */}
          <AnimatedSection className="lg:col-span-5 space-y-4">
            <div className="space-y-3">
              <ContactItem
                icon={<Phone className="w-4 h-4" aria-hidden="true" />}
                label="Call Us"
                value={SITE_CONFIG.phoneDisplay}
                href={SITE_CONFIG.phoneHref}
              />
              <ContactItem
                icon={<MessageCircle className="w-4 h-4" aria-hidden="true" />}
                label="WhatsApp Support"
                value={SITE_CONFIG.whatsappDisplay}
                href={SITE_CONFIG.whatsappHref}
              />
              <ContactItem
                icon={<Mail className="w-4 h-4" aria-hidden="true" />}
                label="Email Desk"
                value={SITE_CONFIG.email}
                href={SITE_CONFIG.emailHref}
              />
              <ContactItem
                icon={<Globe className="w-4 h-4" aria-hidden="true" />}
                label="NJ Wealth Partner Portal (External)"
                value={`Regular Plan onboarding · Partner Code ${SITE_CONFIG.njPartnerCode}`}
                href={SITE_CONFIG.investNowUrl}
              />
            </div>

            {/* Social Media Panel */}
            <PremiumCard className="p-6 space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6E6E73] dark:text-[#A1A1A6]">
                Follow Us On Social Media
              </p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { label: 'Instagram', href: SITE_CONFIG.socials.instagram, icon: Instagram },
                  { label: 'Facebook', href: SITE_CONFIG.socials.facebook, icon: Facebook },
                  { label: 'LinkedIn', href: SITE_CONFIG.socials.linkedin, icon: Linkedin },
                ].map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col items-center justify-center p-3.5 rounded-2xl border border-[#E5E7EB] dark:border-white/10 bg-[#F5F5F7] dark:bg-[#161618] hover:border-[#059669]/50 dark:hover:border-[#D4AF37]/50 transition-colors gap-2 text-center"
                  >
                    <Icon
                      className="w-4 h-4 text-[#1D1D1F] dark:text-[#F5F5F7] group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors"
                      aria-hidden="true"
                    />
                    <span className="text-[11px] font-medium text-[#6E6E73] dark:text-[#A1A1A6] group-hover:text-[#1D1D1F] dark:group-hover:text-[#F5F5F7] transition-colors">
                      {label}
                    </span>
                  </a>
                ))}
              </div>
            </PremiumCard>

            {/* Quiet Privacy Assurance */}
            <div className="px-2 pt-1 flex items-start gap-2.5 text-xs text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#059669] dark:text-[#34D399] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Enquiries are formatted locally in your browser and never stored in a website database. Never share OTPs, UPI PINs, or passwords.
              </p>
            </div>
          </AnimatedSection>

          {/* Minimalist WhatsApp Enquiry Form */}
          <AnimatedSection delay={0.07} className="lg:col-span-7">
            <PremiumCard className="p-6 sm:p-9 lg:p-10">
              <div className="mb-7 pb-5 border-b border-[#E5E7EB] dark:border-white/10 space-y-1">
                <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F] dark:text-[#F5F5F7]">
                  Send an Enquiry
                </h2>
                <p className="text-xs sm:text-sm text-[#6E6E73] dark:text-[#A1A1A6]">
                  Prepare a structured WhatsApp message with your chosen service and scope.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Your Name *"
                    value={formData.name}
                    onChange={(v) => setFormData({ ...formData, name: v })}
                    placeholder="Rahul Sharma"
                  />
                  <Input
                    label="Phone Number *"
                    value={formData.phone}
                    onChange={(v) => setFormData({ ...formData, phone: v })}
                    type="tel"
                    placeholder="+91 XXXXX XXXXX"
                  />
                </div>

                <Input
                  label="Email Address"
                  value={formData.email}
                  onChange={(v) => setFormData({ ...formData, email: v })}
                  type="email"
                  placeholder="you@example.com"
                />

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-service-select"
                    className="text-xs font-medium text-[#1D1D1F] dark:text-[#F5F5F7]"
                  >
                    Service Vertical / Specific Service *
                  </label>
                  <select
                    id="contact-service-select"
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full h-11 rounded-xl border border-[#E5E7EB] dark:border-white/15 bg-[#F5F5F7] dark:bg-[#161618] px-3.5 text-sm text-[#1D1D1F] dark:text-[#F5F5F7] outline-none focus:bg-[#FFFFFF] dark:focus:bg-[#1C1C1E] focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/15 transition-all"
                  >
                    <option value="">Select a financial service...</option>
                    <optgroup label="Core Verticals (General)">
                      {SERVICE_VERTICALS.map((v) => (
                        <option key={v.slug} value={v.contactServiceValue}>
                          {v.contactServiceValue}
                        </option>
                      ))}
                      <option value="Mutual Fund Portfolio & Goal Review">
                        Mutual Fund Portfolio &amp; Goal Review
                      </option>
                    </optgroup>
                    {SERVICE_VERTICALS.map((v) => (
                      <optgroup key={`group-${v.slug}`} label={`${v.number}. ${v.name}`}>
                        {getServicesByVertical(v.slug).map((svc) => (
                          <option key={svc.id} value={svc.enquiryValue}>
                            {svc.name} ({svc.authorization.verified ? 'Verified MFD' : svc.authorization.status})
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                </div>

                {selectedCatalogItem && (
                  <div className="rounded-2xl bg-[#F5F5F7] dark:bg-[#161618] border border-[#E5E7EB] dark:border-white/10 p-4 text-xs text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <Info className="w-3.5 h-3.5 text-[#059669] dark:text-[#D4AF37] shrink-0" aria-hidden="true" />
                      <span className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                        {selectedCatalogItem.name}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded-full border text-[10px] font-bold uppercase ${getAvailabilityBadgeClasses(
                          selectedCatalogItem.authorization.status
                        )}`}
                      >
                        {selectedCatalogItem.authorization.status}
                      </span>
                    </div>
                    <p>{selectedCatalogItem.authorization.providerScope}</p>
                  </div>
                )}

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-message-input"
                    className="text-xs font-medium text-[#1D1D1F] dark:text-[#F5F5F7]"
                  >
                    Message (optional)
                  </label>
                  <textarea
                    id="contact-message-input"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share your general mutual fund or literacy query (do not enter OTPs, PINs, passwords, UAN passwords, or Aadhaar/PAN numbers)..."
                    className="w-full min-h-[120px] resize-vertical rounded-xl border border-[#E5E7EB] dark:border-white/15 bg-[#F5F5F7] dark:bg-[#161618] px-3.5 py-3 text-sm text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#6E6E73]/75 dark:placeholder:text-[#A1A1A6]/70 outline-none focus:bg-[#FFFFFF] dark:focus:bg-[#1C1C1E] focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/15 transition-all"
                  />
                </div>

                <div className="rounded-2xl bg-[#F5F5F7] dark:bg-[#161618] border border-[#E5E7EB] dark:border-white/10 p-3.5 text-[11px] text-[#6E6E73] dark:text-[#A1A1A6] leading-relaxed">
                  <strong className="font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]">
                    Privacy &amp; Security Notice:
                  </strong>{' '}
                  {SITE_CONFIG.externalLinkNotices.whatsappPrivacyNotice} This website does not store enquiries in a database; data is formatted locally in your browser.
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#059669] hover:bg-[#047857] text-white text-sm font-semibold py-3.5 px-6 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-[#1C1C1E]"
                >
                  <span>Send Enquiry via WhatsApp (External)</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>

                {status && (
                  <div
                    role="status"
                    className={`p-4 rounded-2xl border text-center text-sm space-y-1.5 ${
                      status.type === 'success'
                        ? 'bg-[#059669]/8 border-[#059669]/35 text-[#047857] dark:text-[#34D399]'
                        : 'bg-red-500/8 border-red-500/35 text-red-700 dark:text-red-400'
                    }`}
                  >
                    <p>{status.msg}</p>
                    {status.whatsappUrl && (
                      <a
                        href={status.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-semibold underline hover:opacity-80"
                      >
                        Open WhatsApp Enquiry
                      </a>
                    )}
                  </div>
                )}
              </form>
            </PremiumCard>
          </AnimatedSection>
        </div>
      </EditorialSection>
    </PremiumPageLayout>
  );
};

const ContactItem = ({
  icon,
  label,
  value,
  href,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href: string;
}) => (
  <a
    href={href}
    target={href.startsWith('http') ? '_blank' : undefined}
    rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
    className="group flex items-start gap-4 rounded-2xl border border-[#E5E7EB] dark:border-white/10 bg-[#FFFFFF] dark:bg-[#1C1C1E] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#059669]/45 dark:hover:border-[#059669]/50"
  >
    <div className="w-10 h-10 rounded-xl bg-[#F5F5F7] dark:bg-[#161618] border border-[#E5E7EB] dark:border-white/10 flex items-center justify-center text-[#059669] dark:text-[#34D399] shrink-0 group-hover:scale-105 transition-transform">
      {icon}
    </div>
    <div className="min-w-0 flex-1">
      <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#6E6E73] dark:text-[#A1A1A6] mb-1">
        {label}
      </div>
      <div className="text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7] break-words">
        {value}
      </div>
    </div>
    <ArrowUpRight
      className="w-4 h-4 text-[#6E6E73]/60 dark:text-[#A1A1A6]/60 group-hover:text-[#059669] dark:group-hover:text-[#34D399] transition-colors shrink-0 mt-1"
      aria-hidden="true"
    />
  </a>
);

const Input = ({
  label,
  value,
  onChange,
  type = 'text',
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder: string;
}) => (
  <div className="flex flex-col gap-1.5">
    <label className="text-xs font-medium text-[#1D1D1F] dark:text-[#F5F5F7]">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full h-11 rounded-xl border border-[#E5E7EB] dark:border-white/15 bg-[#F5F5F7] dark:bg-[#161618] px-3.5 text-sm text-[#1D1D1F] dark:text-[#F5F5F7] placeholder:text-[#6E6E73]/75 dark:placeholder:text-[#A1A1A6]/70 outline-none focus:bg-[#FFFFFF] dark:focus:bg-[#1C1C1E] focus:border-[#059669] focus:ring-2 focus:ring-[#059669]/15 transition-all"
    />
  </div>
);
