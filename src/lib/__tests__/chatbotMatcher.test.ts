import { describe, it, expect } from 'vitest';
import { matchTopics, detectDirectIntent, isInsuranceQuery, tokenizeQuery } from '../chatbotMatcher';

describe('Rule-based chatbotMatcher', () => {
  it('matches financial abbreviations and onboarding topics accurately', () => {
    expect(matchTopics('what is sip')[0].topic.id).toBe('sip');
    expect(matchTopics('mf')[0].topic.id).toBe('mutual_funds');
    expect(matchTopics('etf')[0].topic.id).toBe('etf');
    expect(matchTopics('swp')[0].topic.id).toBe('swp');
    expect(matchTopics('stp')[0].topic.id).toBe('stp');
    expect(matchTopics('reit')[0].topic.id).toBe('reits_invits');
    expect(matchTopics('nj wealth client login')[0].topic.id).toBe('nj_account_support');
  });

  it('handles common investment typos and synonyms', () => {
    expect(matchTopics('explain mutaul fnds')[0].topic.id).toBe('mutual_funds');
    expect(matchTopics('retirment plan')[0].topic.id).toBe('retirement_planning');
  });

  it('detects insurance queries so the assistant can decline politely', () => {
    expect(isInsuranceQuery('health insurance policy')).toBe(true);
    expect(isInsuranceQuery('aerofin term plan')).toBe(true);
    expect(isInsuranceQuery('car insurance quote')).toBe(true);
    expect(isInsuranceQuery('what is sip')).toBe(false);
  });

  it('detects direct advisor call and enquiry intents', () => {
    expect(detectDirectIntent('yes')).toBe('call_advisor');
    expect(detectDirectIntent('speak with advisor')).toBe('call_advisor');
    expect(detectDirectIntent('send enquiry form')).toBe('enquiry_form');
    expect(detectDirectIntent('open whatsapp')).toBe('enquiry_form');
    expect(detectDirectIntent('what is a mutual fund')).toBeNull();
  });

  it('returns empty array for unrelated nonsense input', () => {
    expect(tokenizeQuery('the is a')).toHaveLength(0);
    expect(matchTopics('quantum entanglement pizza recipe')).toHaveLength(0);
  });
});
