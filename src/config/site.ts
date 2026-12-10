export const SITE_CONFIG = {
  brandName: 'FinAura Capital',
  tagline: 'Grow With Clarity, Invest With Confidence',
  platformTagline: 'Integrated Wealth, Protection, Credit, Tax & EPFO Advisory',
  founderName: 'Shubham Dalvi',
  founderFullName: 'Shubham Vilas Dalvi',
  designation: 'Founder & NISM Series V-A Certified Mutual Fund Distributor',
  amfiArn: 'ARN-353581',
  njPartnerCode: '103924',
  siteUrl: 'https://finncap-in.vercel.app',
  phoneDisplay: '+91 72189 18236',
  phoneDial: '+917218918236',
  phoneHref: 'tel:+917218918236',
  whatsappDisplay: '+91 94236 69236',
  whatsappDigits: '919423669236',
  whatsappHref:
    'https://wa.me/919423669236?text=Hi%20FinAura%20Capital!%20I%20would%20like%20to%20enquire%20about%20your%20integrated%20financial%20services.',
  email: 'finnauracapital@gmail.com',
  emailHref: 'mailto:finnauracapital@gmail.com',
  investNowUrl: 'http://p.njw.bz/103924',
  clientLoginUrl: 'https://ewa.njindiaonline.com/ewa/login',
  njPartnerDeskUrl: 'https://pdesk.njwealth.in/pdesk/login',
  njClassicDeskUrl: 'https://www.njindiaonline.in/pdesk/login.fin?cmdAction=login',
  googleFormUrl: 'https://forms.gle/mnC4LFNZMtRZ1MPd9',
  nismCertificateUrl:
    'https://drive.google.com/file/d/16VAKCq27GVd9-KcBID1b8h7cPZJPV8r3/view?usp=sharing',
  founderPortfolioUrl: 'https://shubhamdalviportfolio.vercel.app',
  founderImagePath: '/images/founder.png',
  logoImagePath: '/assets/aistudio/finauracapital_24375669.png',
  socials: {
    instagram: 'https://www.instagram.com/finnauracapital',
    facebook: 'https://www.facebook.com/share/18ehkCsPPh/?mibextid=wwXIfr',
    linkedin: 'https://www.linkedin.com/in/finaura-capital-813770388/',
  },
} as const;

export function buildWhatsAppUrl(serviceName?: string): string {
  const message = serviceName
    ? `Hi FinAura Capital! I would like to enquire about ${serviceName}.`
    : 'Hi FinAura Capital! I would like to enquire about your integrated financial services.';
  return `https://wa.me/${SITE_CONFIG.whatsappDigits}?text=${encodeURIComponent(message)}`;
}
