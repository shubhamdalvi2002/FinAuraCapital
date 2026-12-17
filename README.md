# FinAura Capital

FinAura Capital is a React 19 Single-Page Application (SPA) built with TypeScript, Vite, Tailwind CSS v4, and React Router DOM, led by AMFI Registered Mutual Fund Distributor Shubham Vilas Dalvi (`ARN-353581`, NJ Wealth Partner Code `103924`, NISM Series V-A Certified).

## Overview

- **Mutual Funds & Goal Planning**: Primary focus on SIP, Lumpsum, ELSS (Section 80C), SWP, STP, ETFs, and goal-based portfolio planning executed digitally via NJ Wealth.
- **Six Integrated Service Verticals (56 Individual Service Guides)** (`/services` and `/services/:vertical/:slug`):
  1. Investments (`/services/investments` — 11 services; Regular Plan MF distribution via NJ Wealth ARN-353581 + educational Equity/ETF/Bond/Gold guides)
  2. Insurance (`/services/insurance` — 7 educational guides)
  3. Banking (`/services/banking` — 7 educational guides)
  4. Loans (`/services/loans` — 10 educational guides)
  5. Taxation, GST & Accounting (`/services/taxation-gst-accounting` — 8 educational guides)
  6. PF & EPFO Services (`/services/pf-epfo` — 13 independent procedural guides)
- **Nineteen Interactive Financial Calculators Across 7 Categories** (`/calculators` and `/calculators/:tab`):
  - *Investments*: `sip` (SIP), `step-up-sip` (Step-up SIP Comparison), `lumpsum`, `elss`, `swp`, `stp`, `cagr` (CAGR)
  - *Banking and Savings*: `fd` (Fixed Deposit), `rd` (Recurring Deposit), `ppf` (Public Provident Fund — 7.1% default, ₹1.5L cap & 5th-of-month rule)
  - *Insurance*: `hlv` (Human Life Value Protection Gap — educational only)
  - *Loans*: `emi` (Reducing-balance Loan EMI)
  - *Taxation*: `tax` (FY 2026–27 & FY 2025–26 Old vs. New Income Tax), `gst` (GST Inclusive/Exclusive & CGST+SGST / IGST)
  - *Financial Planning Tools*: `retirement`, `goal`, `inflation` (Future Cost & Purchasing Power), `emergency-fund` (3–12m Contingency Reserve)
  - *PF and EPFO*: `epf` (EPF / PF Corpus at 8.25% default)
- **Interactive Visualizations & Export Suite**:
  - **Interactive Charts** (`CalculatorCharts.tsx`): Recharts Area/Line trajectory toggle, Donut/Pie maturity breakdown toggle with hover/click slice inspection, and Old vs. New tax bracket comparison chart.
  - **Individual Summary Sheets & Direct Vector PDFs**: Printable HTML summary modals and vector PDF exports (`jsPDF`, dynamically code-split on demand) for **SIP**, **Step-up SIP**, **SWP**, **Lumpsum**, **ELSS**, **FD**, **RD**, **PPF**, **GST**, **CAGR**, **HLV**, **Inflation**, and **Emergency Fund**, plus standalone branded vector PDF reports for **Retirement** (`retirementPdfExport.ts`) and **Income Tax** (`taxPdfExport.ts`).
  - **Bulk PDF Report** (`BulkExportModal.tsx` & `bulkPdfExport.ts`): Cross-tab state persistence in `Calculators.tsx` plus an interactive report builder that aggregates any subset or all 19 calculators into a single multi-page comprehensive PDF report.
- **Enquiry Flow, Assistant & Scenarios**:
  - **WhatsApp Enquiry Desk** (`/contact` & Consultation Calculators): Structured contact form plus plan-prefilled non-PII WhatsApp enquiry links (`+91 94236 69236`) alongside direct phone (`+91 72189 18236`), email, and social channels.
  - **FinAura Assistant** (`FinAuraAssistant.tsx`): Rule-based floating helper with instant search across all 56 services and 19 calculators, direct dial, and enquiry routing.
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
- `/services`, `/services/:vertical`, and `/services/:vertical/:slug` — Directory, vertical pages, and 56 detailed service guides
- `/calculators` and `/calculators/:tab` (all 19 slugs: `sip`, `step-up-sip`, `lumpsum`, `elss`, `swp`, `stp`, `cagr`, `fd`, `rd`, `ppf`, `hlv`, `emi`, `tax`, `gst`, `retirement`, `goal`, `inflation`, `emergency-fund`, `epf`) — Searchable, category-filtered calculators & Bulk PDF export
- `/about` — Founder profile, principles, and AMFI/NISM credentials
- `/contact` — WhatsApp enquiry generator and direct contact channels
- `/legal` — Privacy Policy, Terms of Use, Mutual Fund & Insurance Disclosures, and Grievance Contact

## Project Structure

```text
.
├── .github/workflows/ci.yml      # GitHub Actions: npm ci, lint, test, build
├── ADVANCED-CALCULATOR-AUDIT.md  # Phase 5 formula audit, PPF/GST references & exclusions
├── FINANCIAL-CALCULATOR-AUDIT.md # Phase 2 formula audit, tax/EPF references & validation log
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
│   └── sitemap.xml               # Lists all routes including 56 services & 19 calculators
└── src/
    ├── main.tsx                  # App mount + BrowserRouter
    ├── App.tsx                   # Routes, lazy Calculators route, per-page SEO & canonical meta
    ├── index.css                 # Tailwind v4 theme variables, light/dark tokens & @media print
    ├── config/site.ts            # Verified contact, URLs, ARN, NJ Wealth & NISM metadata
    ├── data/                     # Modular 6-vertical, 56-service catalogue
    ├── hooks/useTheme.ts         # Light/Dark theme persistence via localStorage
    ├── lib/
    │   ├── calculatorMath.ts     # Pure formulas for all 19 calculators & tax bracket comparison
    │   ├── calculatorRegistry.ts # Metadata, categories, search & cross-links for 19 calculators
    │   ├── seo.ts                # Route metadata & Schema.org JSON-LD builders
    │   ├── utils.ts              # Indian currency formatting utilities
    │   ├── advancedSummaryExport.ts # Shared Phase 5 HTML report builder
    │   ├── advancedPdfExport.ts  # Shared Phase 5 vector PDF generator (jsPDF)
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
    │   ├── bulkPdfExport.ts      # Multi-calculator aggregator & 19-module Bulk PDF generator
    │   └── __tests__/
    │       ├── advancedCalculators.test.ts
    │       ├── calculatorMath.test.ts
    │       ├── donutMotion.test.ts
    │       ├── serviceCatalogue.test.ts
    │       └── sipSummaryExport.test.ts
    └── components/
        ├── calculators/          # Shared CalculatorPrimitives, 9 AdvancedCalculators & summary modal
        ├── About.tsx
        ├── BulkExportModal.tsx   # Multi-calculator Bulk PDF selection & preview modal
        ├── CalculatorCharts.tsx  # Lazy-loaded Recharts Donut/Pie, Area/Line & Tax comparison charts
        ├── Calculators.tsx       # 19-module searchable Calculator Hub & export controls
        └── ...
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
