# FinAura Capital 2.0 — Financial Calculator Accuracy & Testing Audit (Phase 2)

**Audit Scope:** All 10 calculators (`src/lib/calculatorMath.ts`), interactive UI controls (`src/components/Calculators.tsx`, `src/components/CalculatorCharts.tsx`), PDF/HTML summary export engines (`src/lib/*PdfExport.ts`, `src/lib/*SummaryExport.ts`, `src/lib/bulkPdfExport.ts`), and automated test suites (`src/lib/__tests__/*.ts`).  
**Audit Date:** December 15, 2026  
**Status:** Verified & Passing (`tsc --noEmit`, `npm run lint`, `npm run test` — 35/35 tests passed, `npm run build`)

---

## 1. Executive Summary

An independent quantitative, Indian taxation, and EPFO regulatory audit was performed across all ten FinAura Capital calculators:

1. **SIP Calculator** (`calculateSIP`)
2. **Lumpsum Calculator** (`calculateLumpsum`)
3. **ELSS Tax-Saver Calculator** (`calculateELSS`)
4. **SWP Sustainability Calculator** (`calculateSWP`)
5. **STP Migration Calculator** (`calculateSTP`)
6. **Retirement Planner** (`calculateRetirement`)
7. **Loan EMI Calculator** (`calculateEMI`)
8. **Goal SIP Planner** (`calculateGoal`)
9. **EPF / PF Corpus Calculator** (`calculateEPF`)
10. **Income Tax Comparison Calculator** (`calculateIncomeTax`, `calculateIncomeTaxBracketComparison`)

All core compounding conventions match Indian mutual fund industry standards (AMFI / SEBI illustrative projection conventions) and statutory regulatory rules. During the audit, edge-case input vulnerabilities, missing statutory surcharge calculations on high-income brackets (`> ₹50 lakh`), FY 2026–27 financial year selection support, and scope/tax-exclusion disclosures were identified, corrected, and verified with 35 independent unit and export tests.

---

## 2. Quantitative & Regulatory Audit by Calculator

### 2.1 SIP Calculator (`calculateSIP`)
- **Formula & Convention:**
  - Monthly rate: $r = \frac{R_{\text{annual}}}{100 \times 12}$ (nominal annual rate divided by 12, standard Indian MF SIP convention).
  - Month-by-month simulation supporting **beginning-of-month (annuity due, default)** and **end-of-month (ordinary annuity)** payment timing:
    - Beginning-of-month: $B_m = (B_{m-1} + C_m)(1 + r)$
    - End-of-month: $B_m = B_{m-1}(1 + r) + C_m$
  - Optional annual step-up applied once every completed 12-month block (`month % 12 === 0`): percentage ($C_{y+1} = C_y (1 + s/100)$) or fixed rupee ($C_{y+1} = C_y + \Delta C$).
  - When $r = 0$, future value reduces linearly to $\sum C_m$. Negative return rates are supported cleanly without artificially clamping `estimatedReturns` to `0`.
- **Key Assumptions:** Constant nominal monthly compounding, illustrative return assumptions (no exit load, expense ratio already factored or illustrative gross, no STCG/LTCG taxation).
- **Issues Found & Fixed:**
  - Extreme horizon values passed programmatically (`years = 500`) could cause overly large schedule arrays; added `MAX_HORIZON_YEARS = 100` cap and explicit `Number.isFinite` sanitization across all numeric arguments.
  - UI `Slider` input previously allowed out-of-max numbers (`e.g. 999999`) to reach calculator state before `onBlur`; added immediate upper-bound and non-negative clamping on typing in `Slider`.

---

### 2.2 Lumpsum Calculator (`calculateLumpsum`)
- **Formula & Convention:**
  - Annual compounding: $\text{FV} = P \cdot \left(1 + \frac{R}{100}\right)^t$
  - For horizons $\le 2$ years (`safeYears <= 2`), chart and PDF schedules emit monthly granularity using fractional exponent $t = m/12$ so short-term compounding curves match the endpoint exactly.
- **Key Assumptions:** One-time upfront investment at $t = 0$; floored integer year horizons (`Math.floor(years)`) matching the 1-year UI slider step.
- **Issues Found & Fixed:** Hardened `NaN`, `Infinity`, and extreme negative rate (`>= -100%`) sanitization with `MAX_HORIZON_YEARS = 100`.

---

### 2.3 ELSS Tax-Saver Calculator (`calculateELSS`)
- **Formula & Convention:**
  - Corpus growth reuses `calculateSIP` (beginning-of-month, `mode === 'sip'`) or `calculateLumpsum` (`mode === 'lumpsum'`).
  - **Section 80C Deduction (Old Tax Regime Only):**
    - Combined statutory cap: `SECTION_80C_LIMIT = ₹1,50,000` per financial year.
    - Remaining headroom: $\max(0, 150000 - \text{existing80C})$.
    - Eligible deduction: $\min(\text{annualContribution}, \text{remaining80CHeadroom})$.
    - Annual tax saved: $\text{eligible80C} \times \frac{\text{taxSlab}}{100} \times 1.04$ (includes 4% Health & Education Cess).
    - `totalTaxSaved`: `annualTaxSaved * years` in SIP mode; `annualTaxSaved` (Year 1 benefit) in Lumpsum mode.
    - Statutory lock-in: `3` years per SIP installment (or from lumpsum allotment date).
- **Issues Found & Fixed:**
  - Clamped `taxSlab` parameter cleanly to `[0, 30]` in `calculateELSS`.
  - Added explicit inline UI disclosure clarifying Section 80C applies **only under the Old Tax Regime**, marginal tax savings exclude surcharge, and each SIP installment carries an independent 3-year lock-in.

---

### 2.4 SWP Calculator (`calculateSWP`)
- **Formula & Convention:**
  - Month-by-month simulation (up to `maxMonths = 600` / 50 years):
    1. Monthly compounding factor: $\max(0, 1 + R / 100 / 12)$.
    2. Corpus grows first: $B_{\text{grown}} = B_{m-1} \cdot \text{monthlyFactor}$.
    3. End-of-month payout capped at available balance: $W_m = \min(B_{\text{grown}}, W_{\text{target}})$.
    4. $B_m = \max(0, B_{\text{grown}} - W_m)$.
  - `isSustainableIndefinitely`: `true` only when `withdrawal === 0` or monthly interest yield $B_0 \cdot r \ge W_{\text{target}}$; if corpus runs past 50 years while shrinking, `reachedMaxHorizon = true` and `isSustainableIndefinitely = false`.
- **Issues Found & Fixed:**
  - In the `withdrawal === 0` analytical fast path, added `Math.max(0, 1 + r)` guard before `Math.pow(..., maxMonths)` to prevent complex/NaN bases when `annualRate < -1200`.
  - Added exit-load, capital gains tax, and sequence-of-returns exclusion disclosures in UI (`Calculators.tsx`), SWP PDF (`swpPdfExport.ts`), SWP Summary HTML (`swpSummaryExport.ts`), and Bulk PDF (`bulkPdfExport.ts`).

---

### 2.5 STP Calculator (`calculateSTP`)
- **Formula & Convention:**
  - Monthly simulation (up to `maxMonths = 600`):
    1. Source fund grows for the month: $S_{\text{grown}} = \max(0, S_{m-1} \cdot \max(0, 1 + r_{\text{src}}))$.
    2. Month-end transfer: $T_m = \min(S_{\text{grown}}, \text{transferAmount})$.
    3. Target fund receives transfer and grows for the month: $G_m = \max(0, (G_{m-1} + T_m) \cdot \max(0, 1 + r_{\text{tgt}}))$.
- **Issues Found & Fixed:**
  - Added full `Number.isFinite` sanitization + lower `-100%` rate floor on `sourceAnnualRate` and `targetAnnualRate` plus `totalTransferred` output field on `STPResult`.
  - Added explicit UI & Bulk PDF disclosures noting exclusions for exit loads, source short-term/long-term capital gains tax on each transfer, and market volatility.

---

### 2.6 Retirement Planner (`calculateRetirement`)
- **Formula & Convention:**
  - Years to retire: $N_r = \text{retireAge} - \text{currentAge}$.
  - Monthly & annual expenses at retirement:
    $$E_{\text{retire}} = E_{\text{today}} \cdot \left(1 + \frac{i}{100}\right)^{N_r}, \quad A_{\text{retire}} = 12 \cdot E_{\text{retire}}$$
  - Fisher real post-retirement return:
    $$r_{\text{real}} = \frac{1 + R_{\text{post}}/100}{1 + i/100} - 1$$
  - Required retirement corpus (ordinary annuity present value over $N_p$ retirement years):
    - If $|r_{\text{real}}| < 10^{-7}$: $C_{\text{req}} = A_{\text{retire}} \cdot N_p$
    - Otherwise (valid for both $r_{\text{real}} > 0$ and $-1 < r_{\text{real}} < 0$): $C_{\text{req}} = A_{\text{retire}} \cdot \frac{1 - (1 + r_{\text{real}})^{-N_p}}{r_{\text{real}}}$
  - Pre-retirement beginning-of-month SIP required assuming `₹0` existing retirement corpus:
    $$\text{SIP} = \frac{C_{\text{req}}}{\frac{(1 + r_{\text{pre}})^{12 N_r} - 1}{r_{\text{pre}}} (1 + r_{\text{pre}})}$$
- **Issues Found & Fixed:**
  - Added `Number.isFinite` checks and lower bounds (`>= -99%`) across all 7 inputs, enforced `safeRetireAge >= safeCurrentAge + 1`, and aligned final chart label with `Age ${safeCurrentAge + yearsToRetire}`.
  - Added explicit UI disclosure noting `₹0` existing dedicated retirement corpus assumption and pre-tax modeling.

---

### 2.7 Loan EMI Calculator (`calculateEMI`)
- **Formula & Convention:**
  - Reducing-balance monthly EMI over $n = \text{round}(\text{tenureYears} \times 12)$ months at $r = \frac{R}{12 \times 100}$:
    $$\text{EMI} = \begin{cases} P / n & \text{if } |r| < 10^{-10} \\ \frac{P \cdot r \cdot (1+r)^n}{(1+r)^n - 1} & \text{otherwise} \end{cases}$$
  - Remaining principal after $m$ months: $P \cdot \frac{(1+r)^n - (1+r)^m}{(1+r)^n - 1}$.
- **Issues Found & Fixed:** Added `Number.isFinite` guards, fractional tenure month support (`Math.round(tenureYears * 12)`), and exact end-label formatting (`2y 6m` for non-integer tenures).

---

### 2.8 Goal SIP Planner (`calculateGoal`)
- **Formula & Convention:**
  - Inflation-adjusted target: $\text{Target}_{\text{adj}} = \text{Target}_0 \cdot \max\left(0, 1 + \frac{i}{100}\right)^{N}$.
  - Required beginning-of-month SIP assuming `₹0` existing dedicated savings: $\text{SIP} = \text{Target}_{\text{adj}} / \text{FV}_{\text{due}}(r, 12N)$ (or $\text{Target}_{\text{adj}} / (12N)$ at $r = 0$).
- **Issues Found & Fixed:** Hardened `NaN`/`Infinity` and extreme deflation (`inflationRate >= -99%`) guards and added explicit `₹0` existing savings disclosure in the UI.

---

### 2.9 EPF / PF Corpus Calculator (`calculateEPF`)
- **Formula & Convention (EPFO Accounting):**
  - Monthly basic pay grows once annually at the end of each 12-month year by `salaryGrowth%`.
  - Each month, employee contribution ($\text{Basic} \times \text{employeePct}\%$) + employer EPF share ($\text{Basic} \times \text{employerEpfPct}\%$) is added to the running balance, and monthly interest $\text{balance} \times \frac{R}{100 \times 12}$ is accumulated in a separate interest bucket.
  - At the end of each 12-month financial year, accrued annual interest is credited to the EPF balance (no intra-year interest compounding, matching EPFO rules).
- **Verified Official EPFO Regulatory Facts:**
  - **Interest Rate (`8.25% p.a.`):** Verified via Press Information Bureau (`pib.gov.in`) / Ministry of Labour & Employment — **8.25% p.a.** is the latest officially notified EPF interest rate for **FY 2025–26** (matching the prior FY 2024–25 notification). FY 2026–27 interest rate awaits official CBT/Finance Ministry notification after year-end; FinAura sets `8.25%` as an **editable illustrative default** based on FY 2025–26.
  - **Statutory Wage Ceiling Update (`₹25,000/month`):** Verified Gazette Notification **S.O. 5109(E)** effective **September 17, 2026**, enhancing the statutory EPFO wage ceiling from ₹15,000 to **₹25,000/month** (under 12% statutory employer split: 8.33% EPS up to **₹2,083/month** on statutory ceiling, and 3.67% EPF + differential on Basic + DA). FinAura models customizable `% of Basic + DA` (default `12%` employee / `3.67%` employer EPF) and discloses the statutory ceiling in UI & PDF reports.
- **Issues Found & Fixed:** Added `Number.isFinite` input guards, `MAX_HORIZON_YEARS = 100` cap, and explicit FY 2025–26 rate + S.O. 5109(E) ceiling disclosures.

---

### 2.10 Income Tax Calculator (`calculateIncomeTax` & `calculateIncomeTaxBracketComparison`)
- **Verified Official Sources for FY 2025–26 (AY 2026–27) & FY 2026–27 (Tax Year 2026–27 / AY 2027–28):**
  - Verified against Union Budget / Finance Act, 2026 (`indiabudget.gov.in`), Central Board of Direct Taxes / Income Tax Department (`incometax.gov.in`), and **Income-tax Act, 2025** (effective April 1, 2026, re-codifying Section 115BAC as Section 202 and Section 87A as Section 156 without altering the slab rates, standard deduction, or ₹12L rebate structure introduced in Finance Act, 2025).
  - **Financial Year Support:** Calculator now supports explicit selection between **`FY 2026-27` (AY 2027-28, default)** and **`FY 2025-26` (AY 2026-27)** in the UI, Bulk PDF report, and API (`financialYear?: '2025-26' | '2026-27'`).
- **Verified Statutory Rules (Resident Individual < 60 Years, Normal Slab-Rate Income):**
  - **New Tax Regime (Default — Sec 115BAC / Sec 202):**
    - Slabs: `₹0–4L: 0%`, `₹4L–8L: 5%`, `₹8L–12L: 10%`, `₹12L–16L: 15%`, `₹16L–20L: 20%`, `₹20L–24L: 25%`, `Above ₹24L: 30%`.
    - Standard Deduction: **`₹75,000`** for salaried/pensioners; `₹0` for self-employed.
    - Rebate (Sec 87A / Sec 156): Up to **`₹60,000`** for resident individuals with net taxable income `≤ ₹12,00,000` (effectively **zero tax up to ₹12,75,000 salaried gross**), plus **marginal relief** when net taxable income slightly exceeds `₹12,00,000` (`tax before surcharge & cess ≤ taxableIncome - 12,00,000`).
  - **Old Tax Regime (Opt-out — Resident < 60 yrs):**
    - Slabs: `₹0–2.5L: 0%`, `₹2.5L–5L: 5%`, `₹5L–10L: 20%`, `Above ₹10L: 30%`.
    - Standard Deduction: **`₹50,000`** for salaried/pensioners; Chapter VI-A deductions supported (`80C` capped at `₹1,50,000`, `80D`, and `Other` HRA/NPS/24b).
    - Rebate (Sec 87A): Up to **`₹12,500`** for net taxable income `≤ ₹5,00,000` (cliff without marginal relief above ₹5L).
  - **Surcharge with Statutory Marginal Relief (`> ₹50 Lakh`) — Added in Phase 2:**
    - `> ₹50L to ₹1 Cr`: `10%`
    - `> ₹1 Cr to ₹2 Cr`: `15%`
    - `> ₹2 Cr to ₹5 Cr`: `25%`
    - `> ₹5 Cr`: **`25%` capped (New Regime)** vs **`37%` (Old Regime)**
    - Marginal relief enforced at every tier threshold: $\text{Tax} + \text{Surcharge} \le (\text{Tax} + \text{Surcharge})_{\text{threshold}} + (\text{TaxableIncome} - \text{Threshold})$.
  - **Health & Education Cess:** `4%` on `(taxAfterRebate + surcharge)`.
- **Explicit Scope & Unsupported Scenarios Disclosed:**
  - Excludes senior citizen (60–80 yrs, ₹3L basic exemption) and super senior citizen (80+ yrs, ₹5L basic exemption) Old Regime slabs.
  - Excludes HUF / NRI status (non-residents are ineligible for Sec 87A/156 rebate).
  - Excludes special-rate income (STCG u/s 111A, LTCG u/s 112A/112, VDA/lottery) which are taxed at flat/special rates and excluded from 87A/156 rebate eligibility.
  - Excludes employer NPS contribution u/s 80CCD(2) (which is otherwise deductible under the New Regime).

---

## 3. PDF & Summary Sheet Export Verification

Reviewed all 9 export flows across `src/lib/sipPdfExport.ts`, `lumpsumPdfExport.ts`, `elssPdfExport.ts`, `swpPdfExport.ts`, `bulkPdfExport.ts`, and `src/lib/*SummaryExport.ts`:
- **Math Consistency:** Every export receives outputs computed directly from `src/lib/calculatorMath.ts` (bulk report computes all 10 sections directly via `calculatorMath.ts`).
- **Disclosures & Compliance:**
  - All investment reports explicitly state returns are mathematical illustrations and do not guarantee future performance.
  - `swpPdfExport.ts`, `swpSummaryExport.ts`, and `bulkPdfExport.ts` updated to explicitly exclude exit loads and capital gains taxation.
  - `bulkPdfExport.ts` updated to propagate `financialYear` (`FY 2026-27` / `AY 2027-28` or `FY 2025-26` / `AY 2026-27`) and EPF `8.25% (FY 2025-26)` rate context dynamically.
  - Official FinAura Capital business identity (`ARN-353581`, `Shubham Dalvi`, `Business Contact`, zero NJ Wealth or social links) remains strictly compliant.

---

## 4. Test Matrix & Actual Validation Output

All numeric test assertions in `src/lib/__tests__/calculatorMath.test.ts` were rewritten to verify against **independent closed-form equations, test-local month-by-month simulation loops, and hand-computed Indian statutory tax tables** (never asserting self-referentially against functions under test).

| Validation Command | Scope Covered | Actual Result |
|---|---|---|
| `npx tsc --noEmit --noUnusedLocals --noUnusedParameters` | Full TypeScript strict check + unused symbol detection | **Passed (exit 0)** |
| `npm run lint` (`tsc --noEmit`) | Project TypeScript validation | **Passed (exit 0)** |
| `npm run test` (`vitest run`) | `calculatorMath.test.ts` (18), `sipSummaryExport.test.ts` (10), `donutMotion.test.ts` (7) | **Passed — 3 files, 35/35 tests passed (1.46s)** |
| `npm run build` (`vite build`) | Production bundle across 3,024 modules | **Passed — built in 15.98s (`dist/` generated cleanly)** |

---

## 5. Modified Files in Phase 2

- `src/lib/calculatorMath.ts` — Added `MAX_HORIZON_YEARS`, `Number.isFinite` & negative-base guards, `totalTransferred` on `STPResult`, `TaxFinancialYear` (`2025-26` / `2026-27`), `surcharge` + marginal relief engine (`> ₹50L` with `25%` New Regime cap `> ₹5Cr`), and full JSDoc convention headers.
- `src/components/Calculators.tsx` — Fixed `Slider` upper-bound/negative input clamping, added `FY 2026-27` / `FY 2025-26` toggle + surcharge row + scope disclosure in `TaxCalculator`, and added domain exclusions/assumptions across `ELSS`, `SWP`, `STP`, `Retirement`, `Goal`, and `EPF` calculators.
- `src/components/CalculatorCharts.tsx` — Added `financialYear` label sync in `TaxComparisonChart`.
- `src/lib/bulkPdfExport.ts` — Added `financialYear` state/reporting and SWP/STP/EPF regulatory notes.
- `src/lib/swpPdfExport.ts` & `src/lib/swpSummaryExport.ts` — Clarified exit-load & capital-gains tax exclusion in footer disclosures.
- `src/lib/__tests__/calculatorMath.test.ts` & `src/lib/__tests__/sipSummaryExport.test.ts` — Expanded independent quantitative, statutory tax, edge-case, and FY export test coverage.
- `FINANCIAL-CALCULATOR-AUDIT.md` — Created this audit report.
