# FinAura Capital — Phase 3 Regulatory Compliance Audit & Remediation Report

**Audit & Verification Date:** 15 December 2026  
**Audited Scope:** Website UI components, centralized configuration (`src/config/site.ts`), metadata (`index.html`, `metadata.json`), service data (`src/data/servicesData.ts`), financial calculators (`src/components/Calculators.tsx`), PDF & HTML summary sheet exports (`src/lib/*Export.ts`), assistant (`src/components/FinAuraAssistant.tsx`), legal & privacy disclosures (`src/components/Legal.tsx`), and automated test suite.  
**Positioning Maintained:** AMFI Registered Mutual Fund Distributor (`ARN-353581`, NISM Series V-A Certified) facilitating Regular Plan mutual fund execution alongside educational literacy modules and illustrative calculators — **not** a SEBI Registered Investment Adviser (RIA).

---

## 1. Executive Summary

A full statutory and regulatory compliance audit was conducted across the FinAura Capital web application. Phase 3 remediation removed prohibited advisory/planner terminology where appropriate, differentiated NISM Series V-A examination credentials from AMFI ARN registration, introduced explicit Regular Plan vs. Direct Plan trail-commission disclosures, scoped non-mutual-fund verticals (Insurance, Banking, Loans, Taxation/GST, PF/EPFO) strictly to educational or preparation scope unless underlying statutory registrations are independently confirmed, flagged the external partner short-URL scheme (`http://`) for HTTPS verification, and expanded the Privacy & Legal framework to reflect India's DPDP framework.

All Phase 1 PDF branding/exclusions and all Phase 2 financial calculator mathematics remain preserved without modification.

---

## 2. Official Regulatory Authorities & Citations (Verified 15 December 2026)

| Authority / Framework | Verified Provision / Rule | Source Root URL | Verification Date | Application to FinAura Capital |
| :--- | :--- | :--- | :--- | :--- |
| **SEBI** | SEBI (Investment Advisers) Regulations, 2013 — Regulation 3(3) & Regulation 4(d) (incidental distribution carve-out & prohibition on un-registered RIA advice); restriction on terms *Investment Adviser*, *Financial Advisor*, *Wealth Adviser*, *Financial Planner* without SEBI RIA registration | `https://www.sebi.gov.in/` | 2026-12-15 | Replaced `Advisor` / `Adviser` / `Advisory` / `Financial Planner` / `Wealth Planning` across UI, metadata, assistant, PDFs, and calculator labels; added explicit non-RIA disclosures. |
| **AMFI** | AMFI Code of Conduct & Nomenclature Circulars for Mutual Fund Distributors (ARN) — mandatory market risk warning, Regular vs. Direct Plan trail commission transparency, EUIN applicability, clear display of registered name & ARN | `https://www.amfiindia.com/` | 2026-12-15 | Added explicit Regular vs. Direct Plan trail commission and non-RIA notices across `Hero`, `FAQ`, `Services`, `About`, `Footer`, `Legal`, and `Calculators`. Flagged ARN validity & EUIN mapping for owner confirmation. |
| **NISM** | NISM Series V-A: Mutual Fund Distributors Certification Examination — 3-year certificate validity & CPE/e-CPE renewal requirement before expiry; distinct from AMFI ARN registration | `https://www.nism.ac.in/` | 2026-12-15 | Separated NISM Series V-A exam credential from AMFI ARN registration in `TrustStrip`, `FAQ`, `About`, and `Legal`; marked NISM validity date as pending owner confirmation. |
| **IRDAI** | Insurance Act, 1938 Section 42D & IRDAI Registration Regulations — active Certificate of Registration (Broker / Corporate Agent / Individual Agent / POSP) mandatory prior to insurance solicitation or claims intermediation | `https://irdai.gov.in/` | 2026-12-15 | Reframed Vertical `02` (`Insurance`) into **Educational Protection & Policy Awareness** with an amber unverified-registration banner (`verified: false`) until owner confirms an active IRDAI license. |
| **RBI** | Reserve Bank of India (Digital Lending) Directions & Master Regulatory Framework — only RBI-regulated entities (REs) may sanction credit; Key Fact Statement (KFS) & APR governed by lender; DICGC deposit rules apply to banks | `https://www.rbi.org.in/` | 2026-12-15 | Reframed Vertical `03` (`Banking`) and Vertical `04` (`Loans`) with explicit `"Not a Bank, NBFC, or RBI-Regulated Lending Entity (RE)"` disclosures (`verified: false`). |
| **Income Tax Dept. / ICAI** | Finance Act / Income-tax Act provisions (Slabs, Sec 87A/156, 80C Old Regime cap, 80D, 4% H&E Cess); only qualified professionals / statutory practitioners perform statutory audits & certified opinions | `https://www.incometax.gov.in/` | 2026-12-15 | Updated Vertical `05` (`Taxation, GST & Accounting`) and Tax calculator/PDF disclaimers to state non-CA / non-GSTP educational and record-organization scope (`verified: false`). |
| **EPFO** | Employees' Provident Fund Organisation statutory portal & security advisories — private websites must not claim government affiliation or collect UAN passwords/OTPs | `https://www.epfindia.gov.in/` | 2026-12-15 | Updated Vertical `06` (`PF & EPFO`) and EPF calculator CTA (`EPFO LITERACY GUIDE`) with `"No Affiliation with EPFO or Govt. of India"`, no-guarantee claim rules, and strict Never-Share-OTP/Password notice. |
| **MeitY** | Digital Personal Data Protection Act, 2023 (DPDP Act) & DPDP Rules, 2025 (`G.S.R. 843(E)` / `G.S.R. 846(E)`, 13 Nov 2025 — phased commencement: DPBI Nov 2025, Consent Managers Nov 2026, Data Fiduciary obligations Sec 3–17 May 2027) | `https://www.meity.gov.in/` | 2026-12-15 | Expanded Section 1 of `/legal` with DPDP processing scope, zero-DB browser-local flow, third-party platform disclaimers, consent/erasure contact instructions, and legal-counsel review note. |

---

## 3. Audit Findings & Remediation Matrix

| Severity | File / Area | Issue Identified | Remediation Implemented | Status |
| :--- | :--- | :--- | :--- | :--- |
| **Critical** | `metadata.json`, `index.html`, `src/App.tsx`, `src/components/About.tsx`, `src/components/FAQ.tsx`, `src/components/Hero.tsx` | Platform metadata and copy described "advisory", "Financial Planning", "Wealth Planning", and generic goal guidance without clearly stating AMFI Regular Plan distributor status and non-SEBI-RIA standing. | Updated positioning to `"Your Partner in Financial Well-being"` (`platformTagline`), replaced forbidden planning/advisory wording, and explicitly stated AMFI ARN-353581 Regular Plan distribution & non-RIA status. | **Resolved** |
| **Critical** | `src/data/servicesData.ts`, `src/components/Services.tsx` | Insurance, Banking, Loans, Taxation/GST, and PF/EPFO verticals implied regulated solicitation, claims support, or direct statutory filing without confirmed licenses/registrations. | Introduced typed `serviceAuthorizations` in `src/config/site.ts` (`investments: verified: true`; all 5 non-MF verticals `verified: false`). Added prominent spotlight authorization banners and reframed non-MF copy strictly to educational/preparation scope. | **Resolved** |
| **High** | `src/components/FinAuraAssistant.tsx` | Assistant displayed `"Advisory Desk"`, `"Financial Advisor"`, `advisor_prompt`, and `handleCallAdvisor` without explicit non-RIA / non-insurance disclaimers or OTP/password warnings. | Renamed visible labels to `"Distributor & Support Desk"` / `"Support Desk"`, strengthened header & footer disclaimers, and added explicit Never-Share-OTP/PIN/Password notice. | **Resolved** |
| **High** | `src/components/Legal.tsx`, `src/components/Contact.tsx` | Legal page had `"Advisory & Support Phone"` and lacked structured sections for DPDP Act 2023 / Rules 2025, Regular vs. Direct commissions, ARN/NISM validity status, calculator exclusions, and external `http://` link warnings. | Upgraded `Legal.tsx` to 8 complete sections, renamed grievance phone label to `"Distributor & Support Phone"`, added explicit DPDP privacy & credential-safety notices in `Contact.tsx` and `Legal.tsx`. | **Resolved** |
| **High** | `src/components/Calculators.tsx`, `src/components/BulkExportModal.tsx`, `src/lib/*PdfExport.ts`, `src/lib/*SummaryExport.ts` | Calculator tabs/modals/PDFs used `"Retirement Planner"`, `"Goal SIP Planner"`, `"Comprehensive Financial Plan(ning) Report"`, `"Active Plans Included"`, `"TAX & ITR CONSULTATION"`, `"DISCUSS STRATEGY"`, and `"EPFO ASSISTANCE"`; footer disclaimers lacked explicit `"not personalized investment advice"` language. | Renamed UI, PDF, and modal headings/buttons to compliant estimator/report terminology and updated all 9 PDF footers, 4 HTML summary sheets, and 4 modal footers with concise non-advisory illustrative disclaimers (keeping single-page PDFs within 1 page). | **Resolved** |
| **Medium** | `src/config/site.ts`, `src/components/TrustStrip.tsx`, `src/components/About.tsx` | Combined NISM Series V-A certification and AMFI ARN as if identical and lacked visible confirmation status for EUIN, ARN validity, and NISM 3-year expiry/CPE renewal. | Explicitly separated NISM exam from AMFI ARN registration and surfaced confirmation-pending status across `site.ts`, `About.tsx`, `FAQ.tsx`, and `Legal.tsx`. | **Resolved (Pending Owner Data)** |
| **Medium** | `src/config/site.ts` (`investNowUrl`) | Partner execution link uses non-HTTPS short URL (`http://p.njw.bz/103924`). | Preserved functional partner link on website per project rules while adding `externalLinkNotices.njWealthHttpWarning` and tooltip disclosures; flagged for owner HTTPS confirmation. | **Flagged for Owner** |

---

## 4. Credential & Vertical Authorization Inventory

| Category | Claimed / Displayed Value | Verification Status | Website Scope |
| :--- | :--- | :--- | :--- |
| **AMFI Mutual Fund Distributor** | `ARN-353581` (Shubham Dalvi) | **Declared**; active expiry date & entity mapping pending owner confirmation on `amfiindia.com` | Active — Regular Plans via NJ Wealth (`Partner Code 103924`) |
| **EUIN** | Not displayed | **Pending Owner Confirmation** (required if corporate employees/execution-only interactions apply) | Not displayed |
| **NISM Series V-A** | `NISM Series V-A Certified` (Certificate link present) | **Exam credential linked**; 3-year validity & CPE renewal window pending owner confirmation | Displayed distinctly from AMFI ARN |
| **SEBI Investment Adviser (RIA)** | None | **Not Registered** | Explicitly disclaimed site-wide |
| **IRDAI Insurance License** | None displayed | **Unverified / Pending Owner Confirmation** | Educational awareness only (`verified: false`) |
| **RBI Bank / NBFC / Lending RE** | None | **Not an RE** | Educational liquidity & EMI readiness only (`verified: false`) |
| **ICAI CA / Statutory GSTP** | None displayed | **Pending Owner Confirmation** | Tax estimates & record preparation only (`verified: false`) |
| **EPFO Affiliation** | None | **No Government / EPFO Affiliation** | Procedural literacy only (`verified: false`) |

---

## 5. Owner Confirmation Action Checklist (Required Before Production Sign-Off)

1. **Confirm Active AMFI ARN Status (`ARN-353581`):** Verify registered holder spelling (Individual vs. Entity), validity end date on `amfiindia.com`, and whether a separate EUIN should be displayed.
2. **Confirm NISM Series V-A Validity:** Check issue/expiry dates and ensure timely CPE/e-CPE renewal within 12 months before expiry.
3. **Insurance Vertical Decision:** Either provide a verified IRDAI Broker / Corporate Agent / POSP license number and entity name to authorize insurance UI, or keep Section `02` strictly in educational-only mode.
4. **Taxation & GST Vertical Decision:** If statutory ITR/GST filing services are offered, specify whether filings are executed via an enrolled/licensed CA or GST Practitioner (and provide their disclosure details).
5. **Upgrade NJ Partner URL to HTTPS:** Confirm with NJ Wealth whether `https://p.njw.bz/103924` or a canonical HTTPS NJ E-Wealth link can replace `http://p.njw.bz/103924`.
6. **Legal & Correspondence Address Review:** Have legal counsel review the `/legal` DPDP notice and confirm a physical business correspondence address to satisfy commercial disclosure best practices.

---

## 6. Operational Safeguards & Remaining Limitations

- **Zero Server-Side PII Storage:** The contact form formats user enquiries client-side for WhatsApp without writing PII to a database; light/dark theme selection is stored only in `localStorage`.
- **Anti-Social-Engineering Guardrails:** Multiple components (`Contact.tsx`, `FinAuraAssistant.tsx`, `Legal.tsx`, and `servicesData.ts`) warn users never to share OTPs, UPI PINs, passwords, or Aadhaar/PAN images on forms or chat.
- **Automated Compliance Regression Tests:** Unit tests in `src/lib/__tests__/sipSummaryExport.test.ts` enforce mandatory FinAura Capital branding, strict NJ Wealth/social exclusions across all 9 PDFs and 4 HTML summary sheets, single-page A4 preservation for summary sheets, presence of `"not personalized"` disclaimers, and absence of prohibited advisory titles.
