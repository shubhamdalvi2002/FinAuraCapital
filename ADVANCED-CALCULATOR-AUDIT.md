# FinAura Capital — Phase 5 & Phase 5.1 Advanced Calculator Audit

**Initial Phase 5 Audit Date**: `2026-12-15`  
**Phase 5.1 Stabilization & Verification Date**: `2026-12-16`  
**Scope**: Audit and stabilization of all 19 financial calculators (`sip`, `lumpsum`, `elss`, `swp`, `stp`, `retirement`, `emi`, `goal`, `epf`, `tax`, plus `step-up-sip`, `fd`, `rd`, `ppf`, `gst`, `cagr`, `hlv`, `inflation`, `emergency-fund`) in `src/lib/calculatorMath.ts` and their individual/bulk summary exports.

---

## 1. Architecture & Non-Duplication Guarantee

- **Single Pure Math Module**: All 19 mathematical engines live in `src/lib/calculatorMath.ts` with finite-number (`Number.isFinite`), rate-cap, and boundary sanitization so invalid or extreme inputs never produce `NaN`, `Infinity`, or crashed UI/PDF exports.
- **Step-up SIP Reuse**: `calculateStepUpSIPComparison()` strictly delegates to the verified Phase 2 `calculateSIP()` engine for both the stepped-up series and the flat baseline (`stepUp = 0`). `StepUpSIPCalculator` uses `SIPStepUpType` (`'percentage' | 'amount'`) and feeds a unified `comparison` block into `downloadSipSummaryPdf()`, `downloadSipSummarySheet()`, `SIPSummarySheetModal`, and `createBulkSummaryPdfDocument()`.
- **Export Invalid-State Guards**: All Phase 5 calculator `ReportActionBar` controls check engine validity (`isValid`) and disable PDF/Summary downloads when mandatory rules fail (e.g., PPF ₹0 or <₹500/FY or invalid extension tenure, GST amount `<= ₹0.00`, CAGR invalid base/duration, Emergency Fund zero essential outflow).
- **Corporate Report Branding**: All PDF and printable HTML exports reuse `src/lib/pdfBranding.ts` (`Business Contact`, verified FinAura Capital logo, AMFI `ARN-353581`, NISM Series V-A badge, zero NJ Wealth details, zero website URLs, zero social handles, and full non-advisory disclosures).

---

## 2. Calculator Formulas, Statutory Sources & Phase 5.1 Updates

### 2.1 Step-up SIP Calculator (`/calculators/step-up-sip`)
- **Formula**: Reuses `calculateSIP()` month-by-month simulation supporting start-of-month (`beginning`) and end-of-month (`end`) contribution timing, plus percentage (`% p.a.`) or fixed-rupee (`+₹/yr`, `stepUpType = 'amount'`) annual increments.
- **Phase 5.1 Side-by-Side Comparison Exports**: Individual PDF reports, interactive/HTML summary sheets, and the 19-module executive bulk PDF all output:
  - Standard SIP Total Invested & Estimated Corpus
  - Step-up SIP Total Invested & Estimated Corpus
  - Additional Invested Capital, Additional Estimated Gains, and Difference in Final Corpus
  - Dual-series trajectory chart (`Standard SIP` vs `Step-up SIP`) and side-by-side period schedule (`Std SIP Invested`, `Std SIP Value`, `Step-up Invested`, `Step-up Value`, `Corpus Diff`).
- **Disclosure**: Mutual fund investments are subject to market risks; constant return rates are illustrative only and exclude capital gains taxes and exit loads.

### 2.2 Fixed Deposit (FD) Calculator (`/calculators/fd`)
- **Formula**:
  $$A = P \times \left(1 + \frac{r}{100 \times k}\right)^{k \times t}$$
  where $k \in \{12, 4, 2, 1\}$ for monthly, quarterly, half-yearly, and annual compounding, and $t$ supports both years and exact months ($t = \text{months}/12$). Rate is bounded `[0%, 50%]`.
- **Effective Annual Yield**: $(1 + r/(100k))^k - 1$.
- **Exclusions**: TDS under Section 194A, marginal income-tax slab liability, Form 15G/15H rules, and premature withdrawal penalties. FinAura Capital is not a bank.

### 2.3 Recurring Deposit (RD) Calculator (`/calculators/rd`)
- **Convention**: Standard Indian Scheduled Bank / IBA / India Post quarterly compounding convention for start-of-month deposits:
  $$M = \sum_{m=1}^{N} P \times \left(1 + \frac{r}{400}\right)^{\frac{N - m + 1}{3}}$$
- **Exclusions**: TDS deductions, slab taxation, delayed installment fees, and premature closure reductions.

### 2.4 Public Provident Fund (PPF) Calculator (`/calculators/ppf`) — Phase 5.1 Corrected
- **Official Source Verified (`2026-12-16`)**:
  - Ministry of Finance / Department of Economic Affairs / National Savings Institute — Public Provident Fund Scheme, 2019 (`https://www.nsiindia.gov.in/`, `https://dea.gov.in/`).
  - Current notified PPF rate verified at **7.1% p.a.** for **Q3 FY 2026-27 (Oct 1 - Dec 31, 2026)** (`PPF_RATE_EFFECTIVE_PERIOD`, `PPF_RATE_VERIFIED_DATE = '2026-12-16'`, `PPF_RATE_SOURCE`).
- **Statutory Rules Modeled**:
  - **Opening FY + 15 Complete FY Maturity Rule (Scheme 2019)**: Maturity completes after 15 complete financial years measured from the *end* of the account-opening financial year (e.g., an account opened in `FY 2026-27` models 1 Opening FY + 15 subsequent complete FYs = 16 FY ledger entries, reaching statutory maturity on **`01 Apr 2042`**).
  - **5-Year Extension Blocks**: Permitted strictly in 5-year blocks (`15, 20, 25, 30, 35, 40` post-opening complete FYs) with or without fresh contributions (Form 4); non-block tenures fail validation (`isInvalidExtensionBlock = true`). Both initial statutory maturity date (`statutoryMaturityDateLabel`) and final projected horizon (`projectedWithdrawalDateLabel`) are displayed side by side.
  - **Statutory Deposit Floor & Ceiling**: ₹500 minimum and ₹1,50,000 maximum per FY. Zero (`₹0`) or sub-`₹500` annual deposits set `isValid = false` (account default / discontinued warning) and block report downloads; deposits above ₹1,50,000 warn `isExceedingAnnualCap` and cap compounding interest at ₹1,50,000/FY.
  - **5th-of-Month Interest Rule**: Monthly interest ($1/12$ of annual rate) applies to the lowest balance between close of the 5th day and end of each month, credited annually on March 31 (`before-5th` vs. `after-5th`).

### 2.5 GST Calculator (`/calculators/gst`) — Phase 5.1 Corrected
- **Official Source Verified (`2026-12-16`)**:
  - CBIC / 56th GST Council Notifications (`https://www.gst.gov.in/`, `https://cbic-gst.gov.in/`) — **GST 2.0 Standard Presets**: `0%`, `0.25%`, `3%`, `5%`, `18%`, `40%` (effective September 22, 2025; legacy `12%` and `28%` slabs phased out under GST 2.0 remain accessible via the custom rate selector).
- **Exact 2-Decimal INR Formatting & Paise Reconciliation**:
  - Uses dedicated `formatExactInr(value, prefix)` (`₹1,00,000.00` in UI/HTML, `Rs. 1,00,000.00` in PDF/Bulk PDF) across every field and summary export—never abbreviated into Lakhs (`L`) or Crores (`Cr`).
  - Uses integer-paise arithmetic guaranteeing `cgstAmount + sgstAmount + igstAmount === totalGstAmount` and `taxableAmount + totalGstAmount === finalInvoiceAmount` (`isReconciled: true`), with mutually exclusive Intra-State (`CGST + SGST`) vs. Inter-State (`IGST`) outputs and invalid-amount blocking (`amount <= 0`).
- **Disclosure**: Illustrative arithmetic utility only; not formal HSN/SAC classification, ITC reconciliation, or statutory GST filing advice.

### 2.6 CAGR Calculator (`/calculators/cagr`)
- **Formula**:
  $$\text{CAGR} = \left(\left(\frac{\text{Final Value}}{\text{Initial Value}}\right)^{\frac{1}{t}} - 1\right) \times 100$$
- **Guardrails**: Rejects `initialValue <= 0`, `finalValue < 0`, or invalid/zero duration cleanly with human-readable validation feedback (`isValid = false`, exports disabled). Handles negative growth and total loss (`finalValue = 0 -> -100%`). Explicitly discloses point-to-point return vs. XIRR.

### 2.7 Human Life Value (HLV) Calculator (`/calculators/hlv`)
- **Formula (Zero Double-Counting)**:
  - $\text{Net Annual Contribution} = \max(0, \text{Annual Income} - \text{Self Personal Expenses})$.
  - $\text{PV} = \sum_{t=1}^{T} \frac{\text{NetContribution} \times (1 + g)^{t - 1}}{(1 + d)^t}$.
  - $\text{Gross Need} = \text{PV} + \text{Existing Liabilities}$.
  - $\text{Total Requirement} = \max(0, \text{Gross Need} - \text{Existing Financial Assets})$.
  - $\text{Estimated Protection Gap} = \max(0, \text{Total Requirement} - \text{Existing Life Cover})$.
- **Disclosure**: FinAura Capital is **not** an IRDAI-licensed insurance broker or agent; illustrative educational protection sizing only.

### 2.8 Inflation Calculator (`/calculators/inflation`)
- **Formulas**:
  - Future Cost: $C_{\text{future}} = C_{\text{today}} \times (1 + i)^t$.
  - Present Purchasing Power: $P_{\text{real}} = \frac{A_{\text{future}}}{(1 + i)^t}$.

### 2.9 Emergency Fund Calculator (`/calculators/emergency-fund`) — Phase 5.1 Corrected
- **Formula**:
  - $\text{Total Monthly Outflow} = \text{Living Expenses} + \text{Monthly EMIs} + \text{Other Essential Obligations}$ (distinct fields prevent EMI double-counting).
  - $\text{Target Fund} = \text{Total Monthly Outflow} \times \text{Months Cover}$.
  - $\text{Gap} = \max(0, \text{Target} - \text{Existing Liquid Savings})$; $\text{Months to Goal} = \lceil \text{Gap} / \text{Monthly Savings} \rceil$.
- **Phase 5.1 Corrections**:
  - **Exact Partial Final Month**: The accumulation schedule records `actualAdded = newReserve - prevReserve`, so the closing month logs the exact partial contribution needed to close the remaining gap rather than repeating a full monthly installment.
  - **Zero-Outflow Guard**: When `totalMonthlyOutflow === 0`, `isValid = false`, `coverageProgressPct = 0`, and exports are guarded with a clear validation banner. Zero monthly savings with a positive gap renders a static baseline snapshot (`estimatedMonthsToGoal = null`).
  - **Explicit Schedule/Chart Truncation Disclosures**: Both UI (`GrowthChart` + `ExpandableScheduleTable`), HTML summary sheets (`40`-row modal cap and `120`-month engine cap), PDFs, and Bulk PDFs explicitly disclose when accumulation exceeds `EMERGENCY_FUND_SCHEDULE_LIMIT_MONTHS` (`120` months).
- **Disclosure**: Advises keeping emergency buffers in instant-liquidity, capital-preserving bank/sweep-FD/liquid options rather than volatile equities.

---

## 3. Compliance & Regression Checklist

1. Zero `NaN` or `Infinity` outputs across negative/zero/extreme numeric inputs across all 19 engines.
2. PPF Scheme 2019 Opening FY + 15 complete post-opening FYs, 5-year block enforcement, ₹500 min / ₹1,50,000 cap validation, and Q3 FY 2026-27 verified rate notice.
3. Exact 2-decimal `formatExactInr` formatting and paise-level reconciliation across all GST UI/PDF/Bulk exports without `L`/`Cr` abbreviation.
4. Full Step-up SIP vs Standard SIP comparison across UI, Summary Sheet modal, HTML download, individual PDF, and 19-module Bulk PDF via shared `calculateSIP()`.
5. Exact final partial-month recording and explicit 120-month / 40-row schedule truncation disclosures in Emergency Fund UI & exports.
6. Strict corporate branding (`Business Contact`, FinAura Capital logo, AMFI `ARN-353581`, NISM Series V-A, zero NJ Wealth / external URLs / advisory claims) across all exported artifacts.
