import { ServiceAvailabilityStatus } from '../config/site';
import { CalcType } from '../lib/calculatorMath';

export type ServiceVerticalSlug =
  | 'investments'
  | 'insurance'
  | 'banking'
  | 'loans'
  | 'taxation-gst-accounting'
  | 'pf-epfo';

export type ServiceIconName =
  | 'TrendingUp'
  | 'Repeat'
  | 'ArrowUpRight'
  | 'Layers'
  | 'ArrowDownToLine'
  | 'ArrowRightLeft'
  | 'BadgePercent'
  | 'CandlestickChart'
  | 'PieChart'
  | 'Landmark'
  | 'Coins'
  | 'HeartPulse'
  | 'ShieldCheck'
  | 'Car'
  | 'Bike'
  | 'ShieldAlert'
  | 'Activity'
  | 'PlusCircle'
  | 'PiggyBank'
  | 'Briefcase'
  | 'CreditCard'
  | 'Globe'
  | 'Wallet'
  | 'Home'
  | 'Building2'
  | 'GraduationCap'
  | 'FileText'
  | 'FileCheck2'
  | 'Receipt'
  | 'Scale'
  | 'Calculator'
  | 'BookOpen'
  | 'Percent'
  | 'KeyRound'
  | 'Fingerprint'
  | 'Banknote'
  | 'FolderSync'
  | 'UserCheck'
  | 'Calendar'
  | 'LogOut'
  | 'Shield'
  | 'Smartphone'
  | 'Users'
  | 'BookMarked';

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface OfficialResourceLink {
  label: string;
  url: string;
}

export interface FinancialServiceAuthorization {
  status: ServiceAvailabilityStatus;
  verified: boolean;
  badgeLabel: string;
  providerScope: string;
  pendingOwnerAction?: string;
}

export interface FinancialServiceItem {
  id: string;
  name: string;
  verticalSlug: ServiceVerticalSlug;
  slug: string;
  iconName: ServiceIconName;
  shortDescription: string;
  overview: string;
  keyFeatures: string[];
  whoMayBenefit: string[];
  eligibilityConsiderations: string[];
  requiredDocuments: string[];
  processSteps: string[];
  exclusionsOrRisks: string[];
  faqs: ServiceFAQ[];
  relatedServiceIds: string[];
  relatedCalculators: Array<{ tab: CalcType; label: string }>;
  officialResources?: OfficialResourceLink[];
  disclosure: string;
  enquiryValue: string;
  whatsappText: string;
  keywords: string[];
  supportsNjPortal?: boolean;
  requiresSensitiveCredentialWarning?: boolean;
  seo: {
    title: string;
    description: string;
  };
  authorization: FinancialServiceAuthorization;
}
