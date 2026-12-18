import { describe, expect, it } from 'vitest';
import { OFFICIAL_PORTALS, SITE_CONFIG } from '../../config/site';
import { AMFI_DISTRIBUTOR_LOCATOR_URL } from '../../components/AmfiVerificationModal';

describe('AMFI ARN-353581 Compliance Verification Modal Data', () => {
  it('displays Shubham Dalvi’s declared ARN-353581 and NISM Series V-A credentials without inventing expiry dates', () => {
    expect(SITE_CONFIG.founderName).toBe('Shubham Dalvi');
    expect(SITE_CONFIG.founderFullName).toBe('Shubham Vilas Dalvi');
    expect(SITE_CONFIG.amfiArn).toBe('ARN-353581');
    expect(SITE_CONFIG.credentials.amfiArn).toBe('ARN-353581');
    expect(SITE_CONFIG.credentials.arnValidityStatus.toLowerCase()).toContain('pending');
    expect(SITE_CONFIG.credentials.nismValidityStatus.toLowerCase()).toContain('pending');
    expect(SITE_CONFIG.credentials.sebiRiaStatus.toLowerCase()).toContain('not registered');
  });

  it('points to official AMFI distributor locator, AMFI portal, SEBI SCORES, and NISM certificate copy', () => {
    expect(AMFI_DISTRIBUTOR_LOCATOR_URL).toContain('https://www.amfiindia.com/');
    expect(OFFICIAL_PORTALS.amfiIndia.url).toBe('https://www.amfiindia.com/');
    expect(OFFICIAL_PORTALS.sebiScores.url).toBe('https://scores.sebi.gov.in/');
    expect(SITE_CONFIG.nismCertificateUrl).toContain('https://');
  });
});
