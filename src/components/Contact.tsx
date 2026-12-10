import React, { useEffect, useState } from 'react';
import { Phone, MessageCircle, Mail, Instagram, ExternalLink, Facebook, Linkedin } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { SERVICE_VERTICALS } from '../data/servicesData';

interface ContactProps {
  preselectedService?: string;
}

export const Contact: React.FC<ContactProps> = ({ preselectedService }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: preselectedService || '',
    message: '',
  });
  const [status, setStatus] = useState<{ type: 'success' | 'error'; msg: string } | null>(null);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.service) {
      setStatus({ type: 'error', msg: 'Please fill in all required fields (*)' });
      return;
    }

    const text =
      `*New Financial Enquiry - ${SITE_CONFIG.brandName}*\n\n` +
      `Name: ${formData.name}\n` +
      `Phone: ${formData.phone}\n` +
      `Email: ${formData.email || 'Not provided'}\n` +
      `Service Vertical: ${formData.service}\n` +
      `Message: ${formData.message || 'No additional message'}\n\n` +
      `_Submitted via website form_`;

    const encodedText = encodeURIComponent(text);
    const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodedText}`;

    // Store inquiry in localStorage for the Partner Portal
    try {
      const existingEnquiries = JSON.parse(localStorage.getItem('finaura_enquiries') || '[]');
      const newEnquiry = {
        id: Date.now().toString(),
        name: formData.name,
        phone: formData.phone,
        email: formData.email || 'Not provided',
        service: formData.service,
        message: formData.message || 'No additional message',
        date: new Date().toISOString(),
        status: 'Pending',
      };
      existingEnquiries.unshift(newEnquiry);
      localStorage.setItem('finaura_enquiries', JSON.stringify(existingEnquiries));
    } catch (err) {
      console.error('Failed to store enquiry in localStorage:', err);
    }

    setStatus({ type: 'success', msg: 'Redirecting to WhatsApp to send your enquiry...' });

    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setFormData({ name: '', phone: '', email: '', service: '', message: '' });
      setStatus(null);
    }, 1500);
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
          Connect with us across Investments, Insurance, Banking, Loans, Taxation/GST, or PF &amp; EPFO Services.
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
            icon={<ExternalLink size={18} />}
            label="Start Investing (NJ Wealth)"
            value="Open your mutual fund account now →"
            href={SITE_CONFIG.investNowUrl}
          />
          <ContactItem
            icon={<ExternalLink size={18} />}
            label="Client Desk (NJ EWA)"
            value="Login to existing portfolio →"
            href={SITE_CONFIG.clientLoginUrl}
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
              Service Vertical / Requirement *
            </label>
            <select
              id="contact-service-select"
              value={formData.service}
              onChange={(e) => setFormData({ ...formData, service: e.target.value })}
              className="bg-surface-elevated border border-gold/25 rounded-lg text-foreground text-sm p-3 outline-none focus:border-gold transition-all"
            >
              <option value="">Select a financial service...</option>
              <optgroup label="Core Verticals">
                {SERVICE_VERTICALS.map((v) => (
                  <option key={v.slug} value={v.contactServiceValue}>
                    {v.contactServiceValue}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Specific Investment & Planning Needs">
                <option value="Investments — SIP / SWP / STP">Investments — SIP / SWP / STP</option>
                <option value="Investments — Retirement & Goal Planning">
                  Investments — Retirement &amp; Goal Planning
                </option>
                <option value="Insurance — Term Life / Health Policy Audit">
                  Insurance — Term Life / Health Policy Audit
                </option>
                <option value="Loans — Loan Against Mutual Funds (LAMF)">
                  Loans — Loan Against Mutual Funds (LAMF)
                </option>
                <option value="Taxation — ITR & Capital Gains Filing">
                  Taxation — ITR &amp; Capital Gains Filing
                </option>
                <option value="PF & EPFO — Transfer / Withdrawal / KYC">
                  PF &amp; EPFO — Transfer / Withdrawal / KYC
                </option>
                <option value="Comprehensive Financial Review">Comprehensive Financial Review</option>
              </optgroup>
            </select>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="contact-message-input" className="text-xs text-muted-foreground">
              Message (optional)
            </label>
            <textarea
              id="contact-message-input"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us about your goals, policy, loan, tax, or EPFO query..."
              className="bg-surface-elevated border border-gold/25 rounded-lg text-foreground text-sm p-3 outline-none focus:border-gold transition-all min-h-[110px] resize-vertical"
            />
          </div>

          <button
            type="submit"
            className="bg-gold text-stone-950 py-4 rounded-full font-bold hover:bg-gold-light transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            Send Enquiry via WhatsApp
          </button>

          {status && (
            <div
              className={`p-3 rounded-lg border text-center text-sm ${
                status.type === 'success'
                  ? 'bg-gold/10 border-gold text-gold-dim dark:text-gold'
                  : 'bg-red-500/10 border-red-500 text-red-500'
              }`}
            >
              {status.msg}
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
