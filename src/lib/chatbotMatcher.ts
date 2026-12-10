import { CHATBOT_TOPICS, ChatbotTopic } from '../data/chatbotKnowledge';

export interface MatchResult {
  topic: ChatbotTopic;
  score: number;
  matchReason: string;
}

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'were', 'be', 'been', 'what', 'which',
  'who', 'whom', 'when', 'where', 'why', 'how', 'can', 'could', 'would', 'should',
  'do', 'does', 'did', 'tell', 'me', 'about', 'explain', 'define', 'meaning',
  'of', 'in', 'on', 'at', 'to', 'for', 'from', 'by', 'with', 'and', 'or', 'please',
  'want', 'know', 'i', 'my', 'you', 'your', 'need', 'help', 'info', 'information',
]);

const SYNONYM_MAP: Record<string, string> = {
  mutul: 'mutual',
  mutal: 'mutual',
  mutaul: 'mutual',
  fnds: 'funds',
  fnd: 'fund',
  retirment: 'retirement',
  retiremnt: 'retirement',
  penshon: 'pension',
  lumsum: 'lumpsum',
  lump: 'lumpsum',
  stoks: 'stocks',
  stok: 'stocks',
  shars: 'shares',
  equiti: 'equity',
  bnd: 'bond',
  bnds: 'bonds',
  divrsify: 'diversification',
  diversify: 'diversification',
  diversfy: 'diversification',
  divrsification: 'diversification',
  compunding: 'compounding',
  reits: 'reit',
  invits: 'invit',
  etfs: 'etf',
  sips: 'sip',
  swps: 'swp',
  stps: 'stp',
  mfs: 'mf',
  guaranted: 'guarantee',
  guaranteed: 'guarantee',
  safe: 'risk',
  safety: 'risk',
  beginer: 'beginner',
  start: 'how to start',
  open: 'onboarding',
  goal: 'goal planning',
  goals: 'goal planning',
};

export function normalizeText(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function tokenizeQuery(raw: string): string[] {
  const normalized = normalizeText(raw);
  if (!normalized) return [];
  const rawTokens = normalized.split(' ');
  const expanded: string[] = [];

  for (const token of rawTokens) {
    if (!token || STOP_WORDS.has(token)) continue;
    const mapped = SYNONYM_MAP[token] || token;
    for (const part of mapped.split(' ')) {
      if (part && !STOP_WORDS.has(part)) {
        expanded.push(part);
      }
    }
  }

  return Array.from(new Set(expanded));
}

export function levenshteinDistance(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;

  const dp: number[][] = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;

  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
}

function isFuzzyTokenMatch(queryToken: string, targetToken: string): boolean {
  if (queryToken === targetToken) return true;
  if (queryToken.length >= 3 && targetToken.startsWith(queryToken)) return true;
  if (targetToken.length >= 3 && queryToken.startsWith(targetToken)) return true;

  const maxDist = queryToken.length >= 7 ? 2 : queryToken.length >= 4 ? 1 : 0;
  if (maxDist === 0) return false;
  if (Math.abs(queryToken.length - targetToken.length) > maxDist) return false;
  return levenshteinDistance(queryToken, targetToken) <= maxDist;
}

export function matchTopics(query: string, limit = 5): MatchResult[] {
  const normalizedQuery = normalizeText(query);
  if (!normalizedQuery) return [];

  const tokens = tokenizeQuery(query);
  const queryTokensToScore = tokens.length > 0 ? tokens : normalizedQuery.split(' ').filter(Boolean);

  const scored: MatchResult[] = [];

  for (const topic of CHATBOT_TOPICS) {
    let score = 0;
    let matchReason = '';

    const normTitle = normalizeText(topic.title);
    const normLabel = normalizeText(topic.label);
    const normContent = normalizeText(topic.content);
    const normTag = normalizeText(topic.tag);

    for (const abbr of topic.abbreviations) {
      if (queryTokensToScore.includes(abbr)) {
        score += 100;
        matchReason = `Matched abbreviation "${abbr.toUpperCase()}"`;
      }
    }

    if (normTitle.includes(normalizedQuery) || normLabel.includes(normalizedQuery)) {
      score += 85;
      matchReason = matchReason || 'Direct topic match';
    }

    for (const kw of topic.keywords) {
      const normKw = normalizeText(kw);
      if (normalizedQuery === normKw) {
        score += 95;
        matchReason = matchReason || `Matched "${kw}"`;
      } else if (normalizedQuery.includes(normKw) && normKw.length >= 3) {
        score += 65;
        matchReason = matchReason || `Matched "${kw}"`;
      } else if (normKw.includes(normalizedQuery) && normalizedQuery.length >= 3) {
        score += 45;
        matchReason = matchReason || `Partial match "${kw}"`;
      }
    }

    const keywordWords = Array.from(
      new Set([
        ...normTitle.split(' '),
        ...normLabel.split(' '),
        ...normTag.split(' '),
        ...topic.keywords.flatMap((k) => normalizeText(k).split(' ')),
        ...topic.abbreviations,
      ])
    ).filter((w) => w.length >= 2);

    const contentWords = Array.from(new Set(normContent.split(' '))).filter((w) => w.length >= 4);

    for (const qToken of queryTokensToScore) {
      let tokenMatched = false;

      for (const kwWord of keywordWords) {
        if (qToken === kwWord) {
          score += 38;
          matchReason = matchReason || `Keyword "${kwWord}"`;
          tokenMatched = true;
          break;
        }
        if (qToken.length >= 3 && kwWord.startsWith(qToken)) {
          score += 24;
          matchReason = matchReason || `Partial match "${kwWord}"`;
          tokenMatched = true;
          break;
        }
        if (isFuzzyTokenMatch(qToken, kwWord)) {
          score += 20;
          matchReason = matchReason || `Closest match "${kwWord}"`;
          tokenMatched = true;
          break;
        }
      }

      if (!tokenMatched && qToken.length >= 4) {
        for (const cWord of contentWords) {
          if (cWord.includes(qToken)) {
            score += 10;
            matchReason = matchReason || 'Topic content match';
            break;
          }
        }
      }
    }

    if (score > 0) {
      scored.push({
        topic,
        score,
        matchReason: matchReason || 'Related topic',
      });
    }
  }

  return scored.sort((a, b) => b.score - a.score).slice(0, limit);
}

export function detectDirectIntent(query: string): 'call_advisor' | 'enquiry_form' | null {
  const norm = normalizeText(query);
  if (!norm) return null;

  if (
    norm === 'yes' ||
    norm.includes('call advisor') ||
    norm.includes('speak with advisor') ||
    norm.includes('talk to advisor') ||
    norm.includes('phone') ||
    norm.includes('7218918236') ||
    norm.includes('7218')
  ) {
    return 'call_advisor';
  }

  if (
    norm === 'enquiry' ||
    norm === 'enquire' ||
    norm === 'contact' ||
    norm.includes('enquiry form') ||
    norm.includes('google form') ||
    norm.includes('whatsapp')
  ) {
    return 'enquiry_form';
  }

  return null;
}

const INSURANCE_QUERY_TERMS = [
  'insurance',
  'insurence',
  'insurnce',
  'insuranse',
  'aerofin',
  'mediclaim',
  'medclaim',
  'health insurance',
  'health policy',
  'term plan',
  'term insurance',
  'life insurance',
  'life cover',
  'car insurance',
  'motor insurance',
  'vehicle insurance',
  'bike insurance',
  'third party',
  'zero dep',
  'sum insured',
  '80d',
  'hlv',
];

export function isInsuranceQuery(query: string): boolean {
  const norm = normalizeText(query);
  if (!norm) return false;
  return INSURANCE_QUERY_TERMS.some((term) => norm.includes(term));
}
