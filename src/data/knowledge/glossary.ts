import { GLOSSARY_PART_A } from './glossary/glossaryPartA';
import { GLOSSARY_PART_B } from './glossary/glossaryPartB';
import { GlossaryTerm, KnowledgeSubjectCategorySlug } from './types';

export const GLOSSARY_TERMS: ReadonlyArray<GlossaryTerm> = [
  ...GLOSSARY_PART_A,
  ...GLOSSARY_PART_B,
].sort((a, b) => a.term.localeCompare(b.term));

export const GLOSSARY_BY_ID: Record<string, GlossaryTerm> = GLOSSARY_TERMS.reduce(
  (acc, term) => {
    acc[term.id] = term;
    return acc;
  },
  {} as Record<string, GlossaryTerm>
);

export function getGlossaryLetters(): string[] {
  const letters = new Set<string>();
  for (const entry of GLOSSARY_TERMS) {
    const ch = entry.term.trim().charAt(0).toUpperCase();
    if (/[A-Z]/.test(ch)) letters.add(ch);
  }
  return Array.from(letters).sort();
}

export interface GlossarySearchFilters {
  query?: string;
  categorySlug?: KnowledgeSubjectCategorySlug | 'all';
  letter?: string | 'ALL';
}

export function searchGlossary({
  query = '',
  categorySlug = 'all',
  letter = 'ALL',
}: GlossarySearchFilters = {}): GlossaryTerm[] {
  const q = query.trim().toLowerCase();
  const targetLetter = letter.toUpperCase();

  return GLOSSARY_TERMS.filter((entry) => {
    if (categorySlug !== 'all' && entry.categorySlug !== categorySlug) return false;
    if (targetLetter !== 'ALL' && entry.term.trim().charAt(0).toUpperCase() !== targetLetter) {
      return false;
    }
    if (!q) return true;

    const haystack = [entry.term, entry.shortCode ?? '', entry.definition, entry.example ?? '']
      .join(' ')
      .toLowerCase();
    return haystack.includes(q);
  });
}
