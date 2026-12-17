# FinAura Capital

FinAura Capital is a React 19 Single-Page Application (SPA) built with TypeScript, Vite, Tailwind CSS v4, and React Router DOM, led by AMFI Registered Mutual Fund Distributor Shubham Vilas Dalvi (`ARN-353581`, NJ Wealth Partner Code `103924`, NISM Series V-A Certified).

## Overview

- **Mutual Funds & Goal Planning**: Primary focus on SIP, Lumpsum, ELSS (Section 80C), SWP, STP, ETFs, and goal-based portfolio planning executed digitally via NJ Wealth.
- **Six Integrated Service Verticals**:
  1. Investments (`/services/investments`)
  2. Insurance (`/services/insurance`)
  3. Banking (`/services/banking`)
  4. Loans (`/services/loans`)
  5. Taxation, GST & Accounting (`/services/taxation-gst-accounting`)
  6. PF & EPFO Services (`/services/pf-epfo`)
- **Ten Interactive Financial Calculators** (`/calculators` and `/calculators/:tab`):
  1. **SIP Calculator** (`sip`) — Monthly SIP with optional percentage (`%`) or fixed amount (`₹`) annual step-up.
  2. **Lumpsum Calculator** (`lumpsum`) — One-time capital compounding projection.
  3. **ELSS Tax-Saver Calculator** (`elss`) — Monthly SIP or Lump Sum with 3-year lock-in and Section 80C tax savings (up to ₹1,50,000/yr under Old Regime).
  4. **SWP Calculator** (`swp`) — Monthly cash-flow sustainability up to a 50-year cap.
  5. **STP Calculator** (`stp`) — Phased transfer from source liquid/debt fund into target equity fund.
  6. **Retirement Corpus Planner** (`retirement`) — Inflation-adjusted pre-retirement accumulation, existing savings corpus offset, & post-retirement real-return corpus sizing.
  7. **Loan EMI Calculator** (`emi`) — Monthly EMI, interest burden, and amortization curve.
  8. **Goal SIP Planner** (`goal`) — Inflation-adjusted milestone target, existing savings offset, and monthly SIP requirement.
  9. **EPF / PF Corpus Calculator** (`epf`) — Salary-growth-adjusted employee + employer provident fund compounding (`8.25%` FY 2025-26 EPFO default rate, `₹25,000` wage ceiling note per S.O. 5109(E)).
  10. **Income Tax Regime Estimator** (`tax`) — Selectable `FY 2026-27 (AY 2027-28)` and `FY 2025-26 (AY 2026-27)` Old vs. New regime breakdown (including Sec 87A/156 marginal relief and surcharge > ₹50L) plus multi-bracket (`₹5L`–`₹50L`) comparison chart.
- **Interactive Visualizations & Export Suite**:
  - **Interactive Charts** (`CalculatorCharts.tsx`): Recharts Area/Line trajectory toggle, Donut/Pie maturity breakdown toggle with hover/click slice inspection, and Old vs. New tax bracket comparison chart.
  - **Individual Summary Sheets & Direct Vector PDFs**: Printable HTML summary modals and vector PDF exports (`jsPDF`, dynamically code-split on demand) for **SIP**, **SWP**, **Lumpsum**, and **ELSS**, plus standalone branded vector PDF reports for **Retirement** (`retirementPdfExport.ts`) and **Income Tax** (`taxPdfExport.ts`).
  - **Bulk PDF Report** (`BulkExportModal.tsx` & `bulkPdfExport.ts`): Cross-tab state persistence in `Calculators.tsx` plus an interactive report builder that aggregates either visited calculators or all 10 calculators into a single multi-page comprehensive PDF report.
- **Enquiry Flow, Assistant & Scenarios**:
  - **WhatsApp Enquiry Desk** (`/contact` & Consultation Calculators): Structured contact form plus plan-prefilled non-PII WhatsApp enquiry links from `SWP`, `EMI`, `EPF`, and `Tax` calculators (`+91 94236 69236`) alongside direct phone (`+91 72189 18236`), email, and social channels.
  - **FinAura Assistant** (`FinAuraAssistant.tsx`): Rule-based floating helper with instant search, service topics, direct dial, and enquiry routing.
  - **Illustrative Scenarios Carousel** (`TestimonialsCarousel.tsx`): Accessible, keyboard-navigable showcase of common multi-vertical planning workflows.

## Tech Stack

- **UI & Routing**: React 19, TypeScript (`~5.8`), React Router DOM v7 (`BrowserRouter` with real paths)
- **Build & Styling**: Vite 6, Tailwind CSS v4, Motion (`motion/react`), Lucide React
- **Charts & PDF**: Recharts 3 (lazy vendor chunk), `jsPDF` 4 (dynamically imported per export)
- **Testing & Type-Checking**: Vitest 5, `tsc --noEmit`
- **Package Manager**: **npm** (`package-lock.json` is the single canonical lockfile across local dev, GitHub Actions, and Vercel)
- **Hosting**: Static SPA deployment on Vercel (`vercel.json` catch-all rewrite + security headers)

## Routes

- `/` — Hero (Mutual Funds & Goal Planning + supporting services strip), Trust Strip, How We Work, Illustrative Scenarios Carousel, and FAQ
- `/services` and `/services/:slug` — Overview and detailed pages for all 6 financial verticals
- `/calculators` and `/calculators/:tab` (`sip`, `lumpsum`, `elss`, `swp`, `stp`, `retirement`, `emi`, `goal`, `epf`, `tax`) — Interactive calculators & Bulk PDF export
- `/about` — Founder profile, principles, and AMFI/NISM credentials
- `/contact` — WhatsApp enquiry generator and direct contact channels
- `/legal` — Privacy Policy, Terms of Use, Mutual Fund & Insurance Disclosures, and Grievance Contact

## Project Structure

```text
.
├── .github/workflows/ci.yml      # GitHub Actions: npm ci, lint, test, build
├── FINANCIAL-CALCULATOR-AUDIT.md # Formula audit, tax/EPF references & validation log
├── index.html                    # Entry HTML, canonical, OpenGraph & Schema.org JSON-LD
├── package.json                  # npm dependencies & scripts
├── package-lock.json             # Canonical npm lockfile
├── tsconfig.json
├── vercel.json                   # Vercel SPA rewrites, cache & security headers
├── vite.config.ts                # Manual vendor chunking & dev/preview config
├── public/
│   ├── assets/aistudio/          # WebP brand logo
│   ├── images/                   # WebP founder portrait & 6 vertical visuals
│   ├── og-image.png              # 1200x630 OpenGraph / Twitter social card
│   ├── robots.txt
│   └── sitemap.xml               # Lists all routes including 10 calculators
└── src/
    ├── main.tsx                  # App mount + BrowserRouter
    ├── App.tsx                   # Routes, lazy Calculators route, per-page SEO & canonical meta
    ├── index.css                 # Tailwind v4 theme variables, light/dark tokens & @media print
    ├── config/site.ts            # Verified contact, URLs, ARN, NJ Wealth & NISM metadata
    ├── data/servicesData.ts      # Centralized catalogue of the 6 verticals & related calculators
    ├── hooks/useTheme.ts         # Light/Dark theme persistence via localStorage
    ├── lib/
    │   ├── calculatorMath.ts     # Pure formulas for all 10 calculators & tax bracket comparison
    │   ├── utils.ts              # Indian currency formatting utilities
    │   ├── sipSummaryExport.ts   # SIP HTML report builder & SVG trajectory geometry
    │   ├── sipPdfExport.ts       # SIP vector PDF generator (jsPDF)
    │   ├── swpSummaryExport.ts   # SWP HTML report builder
    │   ├── swpPdfExport.ts       # SWP vector PDF generator (jsPDF)
    │   ├── lumpsumSummaryExport.ts # Lumpsum HTML report builder
    │   ├── lumpsumPdfExport.ts   # Lumpsum vector PDF generator (jsPDF)
    │   ├── elssSummaryExport.ts  # ELSS HTML report builder
    │   ├── elssPdfExport.ts      # ELSS vector PDF generator (jsPDF)
    │   ├── retirementPdfExport.ts # Retirement Readiness vector PDF generator (jsPDF)
    │   ├── taxPdfExport.ts       # Income Tax Comparison vector PDF generator (jsPDF)
    │   ├── pdfBranding.ts        # Centralized corporate PDF header, logo & footer engine
    │   ├── bulkPdfExport.ts      # Multi-calculator aggregator & comprehensive Bulk PDF generator
    │   └── __tests__/
    │       ├── calculatorMath.test.ts
    │       ├── donutMotion.test.ts
    │       └── sipSummaryExport.test.ts
    └── components/
        ├── About.tsx
        ├── BulkExportModal.tsx   # Multi-calculator Bulk PDF selection & preview modal
        ├── CalculatorCharts.tsx  # Lazy-loaded Recharts Donut/Pie, Area/Line & Tax comparison charts
        ├── Calculators.tsx       # 10 calculator UIs, lifted cross-tab state & export controls
        ├── Contact.tsx           # WhatsApp enquiry generator & contact channels
        ├── ELSSSummarySheetModal.tsx
        ├── FAQ.tsx
        ├── FinAuraAssistant.tsx
        ├── FinauraLogo.tsx
        ├── Footer.tsx
        ├── Hero.tsx
        ├── HeroBackground.tsx
        ├── HowWeWork.tsx
        ├── Legal.tsx
        ├── LumpsumSummarySheetModal.tsx
        ├── Navbar.tsx
        ├── Services.tsx
        ├── SIPSummarySheetModal.tsx
        ├── SWPSummarySheetModal.tsx
        ├── TestimonialsCarousel.tsx
        ├── TrustStrip.tsx
        ├── VerticalIcon.tsx
        └── WhatsAppButton.tsx
```

## Security & Architecture Decisions

- **Static-First, Zero-PII Backend**: FinAura Capital operates strictly as a client-side static SPA with no server database, no partner portal, and no persistence of client PII, PAN, Aadhaar, or portfolio records. Enquiry submissions are formatted locally in the browser and dispatched directly to WhatsApp by user action; only the UI theme preference (`light`/`dark`) is stored in `localStorage`.
- **Safe Rendering & Encoding**: Calculator summary exports (`HTML` and `jsPDF` vector PDFs) use deterministic numeric formatting, ASCII `Rs.` currency normalization inside Helvetica WinAnsi PDF contexts, and explicit HTML escaping (`escapeHtml`) for printable summary outputs.
- **HTTP Hardening (`vercel.json`)**: Configures `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, and immutable caching for hashed `/assets/*` bundles.
- **Source Control Hygiene**: `.gitignore` and `.vercelignore` exclude `node_modules/`, `dist/`, `.env*`, `.aistudio/artifacts/`, temporary media directories, and agent logs while preserving all `public/` website assets.

## Verification, CI & Deployment

```bash
npm ci           # Clean deterministic install from package-lock.json
npm run lint     # TypeScript strict typecheck (tsc --noEmit)
npm run test     # Vitest unit test suite (39 tests)
npm run build    # Production Vite build into dist/
npm run preview  # Preview built app locally
```

- **CI**: `.github/workflows/ci.yml` runs `npm ci`, `npm run lint`, `npm run test`, and `npm run build` on pushes and pull requests to `main` and `feature/integrated-financial-platform`.
- **Vercel Deployment**: `vercel.json` builds with `npm run build`, serves `dist/`, and rewrites all paths to `/index.html` so direct URL navigation and page refreshes on `/services/:slug`, `/calculators/:tab`, `/about`, `/contact`, and `/legal` resolve cleanly.

## Regulatory Notice

Mutual fund investments are subject to market risks, read all scheme-related documents carefully. Distributed under AMFI Registration `ARN-353581` (NJ Wealth Partner Code `103924`).
