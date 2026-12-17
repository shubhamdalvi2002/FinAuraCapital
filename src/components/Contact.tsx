import React, { useEffect, useMemo, useState } from 'react';
import { Phone, MessageCircle, Mail, Instagram, Globe, Facebook, Linkedin, Info } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import {
  SERVICE_VERTICALS,
  findServiceByEnquiryOrName,
  getServicesByVertical,
} from '../data/servicesData';
import { getAvailabilityBadgeClasses } from './VerticalIcon';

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
    <section id="contact" className="py-24 px-6 bg-bg-dark-2 relative overflow-hidden">
      <div className="text-center mb-14 relative z-10">
        <div className="text-[0.72rem] tracking-[0.14em] uppercase text-gold-dim dark:text-gold font-bold mb-2">
          Get In Touch
        </div>
        <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 text-stone-900 dark:text-white">
          Let&apos;s Start Your Financial Journey
        </h2>
        <p className="text-muted-foreground max-w-xl mx-auto text-sm md:text-base">
          Connect for Regular Plan Mutual Fund Distribution (AMFI {SITE_CONFIG.amfiArn}) or educational queries across Protection, Banking Liquidity, Credit Readiness, Tax/GST Prep &amp; EPFO Literacy.
        </p>
      </div>

      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12 lg:gap-16 relative z-10">
        <div className="flex flex-col gap-4">
          <ContactItem
            icon={<Phone size={18} />}
            label="Call Us"
            value={SITE_CONFIG.phoneDisplay}
            href={SITE_CONFIG.phoneHref}
          />
          <ContactItem
            icon={<MessageCircle size={18} />}
            label="WhatsApp Support"
            value={SITE_CONFIG.whatsappDisplay}
            href={SITE_CONFIG.whatsappHref}
          />
          <ContactItem
            icon={<Mail size={18} />}
            label="Email Desk"
            value={SITE_CONFIG.email}
            href={SITE_CONFIG.emailHref}
          />
          <ContactItem
            icon={<Globe size={18} />}
            label="NJ Wealth Partner Portal (External)"
            value={`Regular Plan onboarding • Partner Code ${SITE_CONFIG.njPartnerCode}`}
            href={SITE_CONFIG.investNowUrl}
          />

          {/* Social Media Channels Panel */}
          <div className="mt-2 bg-surface-card border border-gold/15 rounded-xl p-5">
            <div className="text-[10px] uppercase font-mono tracking-widest text-muted-foreground block mb-4">
              Follow Us On Social Media
            </div>
            <div className="grid grid-cols-3 gap-3">
              <a
                href={SITE_CONFIG.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-3 rounded-lg border border-gold/10 bg-surface-elevated hover:border-gold/40 hover:bg-gold/5 transition-all text-center gap-2 group"
              >
                <Instagram size={20} className="text-gold-dim dark:text-gold group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-semibold text-muted-foreground group-hover:text-gold-dim dark:group-hover:text-gold transition-colors">
                  Instagram
                </span>
              </a>
              <a
                href={SITE_CONFIG.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-3 rounded-lg border border-gold/10 bg-surface-elevated hover:border-gold/40 hover:bg-gold/5 transition-all text-center gap-2 group"
              >
                <Facebook size={20} className="text-gold-dim dark:text-gold group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-semibold text-muted-foreground group-hover:text-gold-dim dark:group-hover:text-gold transition-colors">
                  Facebook
                </span>
              </a>
              <a
                href={SITE_CONFIG.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center p-3 rounded-lg border border-gold/10 bg-surface-elevated hover:border-gold/40 hover:bg-gold/5 transition-all text-center gap-2 group"
              >
                <Linkedin size={20} className="text-gold-dim dark:text-gold group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-semibold text-muted-foreground group-hover:text-gold-dim dark:group-hover:text-gold transition-colors">
                  LinkedIn
                </span>
              </a>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 bg-surface-card border border-gold/15 rounded-2xl p-6 md:p-8 shadow-lg">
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
          <Input
            label="Email Address"
            value={formData.email}
            onChange={(v) => setFormData({ ...formData, email: v })}
            type="email"
            placeholder="you@example.com"
          />

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-service-select" className="text-xs text-muted-foreground">
              Service Vertical / Specific Service *
            </label>
            <select
              id="contact-service-select"
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className="bg-surface-elevated border border-gold/25 rounded-lg text-foreground text-sm p-3 outline-none focus:border-gold transition-all"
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
            <div className="rounded-lg bg-surface-elevated border border-gold/20 p-3 text-[11px] text-muted-foreground leading-relaxed space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <Info className="w-3.5 h-3.5 text-gold-dim dark:text-gold shrink-0" />
                <span className="font-bold text-stone-900 dark:text-white">
                  {selectedCatalogItem.name}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full border text-[9px] font-bold uppercase ${getAvailabilityBadgeClasses(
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
            <label htmlFor="contact-message-input" className="text-xs text-muted-foreground">
              Message (optional)
            </label>
            <textarea
              id="contact-message-input"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Share your general mutual fund or literacy query (do not enter OTPs, PINs, passwords, UAN passwords, or Aadhaar/PAN numbers)..."
              className="bg-surface-elevated border border-gold/25 rounded-lg text-foreground text-sm p-3 outline-none focus:border-gold transition-all min-h-[110px] resize-vertical"
            />
          </div>

          <div className="rounded-lg bg-surface-elevated border border-gold/15 p-3 text-[11px] text-muted-foreground leading-relaxed">
            <strong className="text-stone-900 dark:text-white">Privacy &amp; Security Notice:</strong>{' '}
            {SITE_CONFIG.externalLinkNotices.whatsappPrivacyNotice} This website does not store enquiries in a database; data is formatted locally in your browser.
          </div>

          <button
            type="submit"
            className="bg-gold text-stone-950 py-4 rounded-full font-bold hover:bg-gold-light transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            Send Enquiry via WhatsApp (External)
          </button>

          {status && (
            <div
              className={`p-3 rounded-lg border text-center text-sm space-y-1.5 ${
                status.type === 'success'
                  ? 'bg-gold/10 border-gold text-gold-dim dark:text-gold'
                  : 'bg-red-500/10 border-red-500 text-red-500'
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
      </div>
    </section>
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
    className="flex items-start gap-4 bg-surface-card border border-gold/15 rounded-xl p-5 hover:border-gold/40 hover:translate-x-1 transition-all group"
  >
    <div className="text-gold-dim dark:text-gold mt-1 group-hover:scale-110 transition-transform">
      {icon}
    </div>
    <div>
      <div className="text-[0.72rem] tracking-widest uppercase text-gold-dim dark:text-gold font-bold mb-1">
        {label}
      </div>
      <div className="text-sm font-medium text-stone-900 dark:text-white">{value}</div>
    </div>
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
    <label className="text-xs text-muted-foreground">{label}</label>
    <input
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="bg-surface-elevated border border-gold/25 rounded-lg text-foreground text-sm p-3 outline-none focus:border-gold transition-all"
    />
  </div>
);
