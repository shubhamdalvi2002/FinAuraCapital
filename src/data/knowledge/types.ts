import { CalcType } from '../../lib/calculatorMath';

export type KnowledgeSubjectCategorySlug =
  | 'investments'
  | 'insurance'
  | 'banking'
  | 'loans'
  | 'tax-gst-accounting'
  | 'pf-epfo'
  | 'personal-finance';

export type KnowledgeCategorySlug = KnowledgeSubjectCategorySlug | 'glossary';

export type KnowledgeDifficulty = 'Beginner' | 'Intermediate';

export interface KnowledgeCategoryMeta {
  slug: KnowledgeCategorySlug;
  number: string;
  name: string;
  shortName: string;
  description: string;
  isGlossary?: boolean;
  defaultDisclosure: string;
  officialAuthority: string;
  relatedServiceVerticalSlug?:
    | 'investments'
    | 'insurance'
    | 'banking'
    | 'loans'
    | 'taxation-gst-accounting'
    | 'pf-epfo';
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface OfficialReference {
  label: string;
  url: string;
  authority: string;
}

export interface KnowledgeArticle {
  id: string;
  slug: string;
  categorySlug: KnowledgeSubjectCategorySlug;
  title: string;
  summary: string;
  readingTimeMinutes: number;
  difficulty: KnowledgeDifficulty;
  lastVerifiedDate: string;
  featured?: boolean;
  keywords: string[];
  sections: ArticleSection[];
  illustrativeExample: {
    title: string;
    scenario: string;
    outcome: string;
    caveat: string;
  };
  keyTakeaways: string[];
  relatedCalculatorIds: CalcType[];
  relatedServiceIds: string[];
  relatedArticleIds: string[];
  officialReferences: OfficialReference[];
  regulatoryDisclosure: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  shortCode?: string;
  categorySlug: KnowledgeSubjectCategorySlug;
  definition: string;
  example?: string;
  relatedArticleIds: string[];
  relatedCalculatorIds: CalcType[];
}

export interface GuideChecklist {
  id: string;
  slug: string;
  title: string;
  categorySlug: KnowledgeSubjectCategorySlug;
  summary: string;
  lastVerifiedDate: string;
  generalDocuments: string[];
  providerOrEligibilityNotes: string[];
  safetyReminder: string;
  relatedCalculatorIds: CalcType[];
  relatedServiceIds: string[];
  relatedArticleIds: string[];
  officialReferences: OfficialReference[];
}

export interface QuizQuestion {
  id: string;
  categorySlug: KnowledgeSubjectCategorySlug;
  difficulty: KnowledgeDifficulty;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}
