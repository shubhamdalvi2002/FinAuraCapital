import type { jsPDF as JsPdfInstance } from 'jspdf';
import { SITE_CONFIG } from '../config/site';

export const REPORT_BRAND_INFO = {
  businessName: SITE_CONFIG.brandName,
  tagline: SITE_CONFIG.tagline,
  founderName: SITE_CONFIG.founderName,
  designation: SITE_CONFIG.reportDesignation,
  certification: SITE_CONFIG.certification,
  amfiArn: SITE_CONFIG.amfiArn,
  contactNumber1: SITE_CONFIG.phoneDisplay,
  contactNumber2: SITE_CONFIG.secondaryPhoneDisplay,
  email: SITE_CONFIG.email,
  logoPath: SITE_CONFIG.logoImagePath,
} as const;

export const PDF_LAYOUT = {
  pageWidth: 210,
  pageHeight: 297,
  marginX: 14,
  marginTop: 12,
  contentWidth: 182,
  footerLineY: 279,
  maxContentY: 274,
} as const;

export const PDF_COLORS = {
  navy: [15, 35, 66] as const,
  navyMuted: [30, 58, 95] as const,
  gold: [201, 168, 76] as const,
  goldDeep: [154, 116, 32] as const,
  goldTint: [251, 249, 244] as const,
  inkDark: [28, 25, 23] as const,
  inkMuted: [87, 83, 78] as const,
  inkSubtle: [120, 113, 108] as const,
  borderSoft: [226, 232, 240] as const,
  surfaceTint: [248, 250, 252] as const,
  white: [255, 255, 255] as const,
} as const;

export interface LoadedPdfLogo {
  dataUrl: string;
  format: 'PNG';
  naturalWidth: number;
  naturalHeight: number;
  aspectRatio: number;
}

export interface PdfHeaderLayout {
  headerBottomY: number;
  contentStartY: number;
  maxContentY: number;
  availableContentHeight: number;
  marginX: number;
  contentWidth: number;
}

export interface BrandedPdfHeaderOptions {
  reportTitle: string;
  generatedDate: string;
  metaRight?: string;
  logo?: LoadedPdfLogo | null;
}

export interface CompactPdfHeaderOptions {
  reportTitle: string;
  generatedDate: string;
  logo?: LoadedPdfLogo | null;
}

export interface PdfFooterOptions {
  disclaimer: string;
}

let cachedLogo: LoadedPdfLogo | null = null;
let pendingLogoPromise: Promise<LoadedPdfLogo | null> | null = null;

function decodeImageElement(src: string, useCrossOrigin = false): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    if (useCrossOrigin) {
      img.crossOrigin = 'anonymous';
    }
    img.onload = async () => {
      if (typeof img.decode === 'function') {
        await img.decode().catch(() => {});
      }
      resolve(img);
    };
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function rasterizeImageToPng(img: HTMLImageElement): LoadedPdfLogo | null {
  const natW = img.naturalWidth || img.width || 512;
  const natH = img.naturalHeight || img.height || 512;
  if (natW <= 0 || natH <= 0) return null;

  const targetMax = Math.max(natW, natH, 512);
  const scale = targetMax / Math.max(natW, natH);
  const canvasW = Math.round(natW * scale);
  const canvasH = Math.round(natH * scale);

  const canvas = document.createElement('canvas');
  canvas.width = canvasW;
  canvas.height = canvasH;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  // White backing ensures crisp print output with zero alpha artifacts
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, canvasW, canvasH);
  ctx.drawImage(img, 0, 0, canvasW, canvasH);

  const dataUrl = canvas.toDataURL('image/png');
  if (!dataUrl || !dataUrl.startsWith('data:image/png')) {
    return null;
  }

  return {
    dataUrl,
    format: 'PNG',
    naturalWidth: natW,
    naturalHeight: natH,
    aspectRatio: natW / natH,
  };
}

/**
 * Loads the official FinAura Capital logo from project assets once and caches a
 * high-resolution print-safe PNG data URL preserving its original aspect ratio.
 */
export async function loadCompanyLogo(): Promise<LoadedPdfLogo | null> {
  if (cachedLogo) return cachedLogo;
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return null;
  }
  if (pendingLogoPromise) return pendingLogoPromise;

  pendingLogoPromise = (async () => {
    let objectUrl: string | null = null;
    try {
      let img: HTMLImageElement;
      if (typeof fetch === 'function') {
        try {
          const response = await fetch(REPORT_BRAND_INFO.logoPath);
          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }
          const blob = await response.blob();
          objectUrl = URL.createObjectURL(blob);
          img = await decodeImageElement(objectUrl, false);
        } catch {
          img = await decodeImageElement(REPORT_BRAND_INFO.logoPath, true);
        }
      } else {
        img = await decodeImageElement(REPORT_BRAND_INFO.logoPath, true);
      }

      const rasterized = rasterizeImageToPng(img);
      if (rasterized) {
        cachedLogo = rasterized;
      }
      return rasterized;
    } catch {
      return null;
    } finally {
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
      pendingLogoPromise = null;
    }
  })();

  return pendingLogoPromise;
}

export function getCachedCompanyLogo(): LoadedPdfLogo | null {
  return cachedLogo;
}

export function resetCachedCompanyLogoForTests(): void {
  cachedLogo = null;
  pendingLogoPromise = null;
}

export function formatReportDate(dateObj: Date = new Date()): string {
  return dateObj.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function calculateAvailableContentArea(headerBottomY: number): PdfHeaderLayout {
  const contentStartY = Number((headerBottomY + 4.2).toFixed(2));
  const availableContentHeight = Number(
    Math.max(0, PDF_LAYOUT.maxContentY - contentStartY).toFixed(2)
  );
  return {
    headerBottomY,
    contentStartY,
    maxContentY: PDF_LAYOUT.maxContentY,
    availableContentHeight,
    marginX: PDF_LAYOUT.marginX,
    contentWidth: PDF_LAYOUT.contentWidth,
  };
}

export function renderGoldSeparator(
  doc: JsPdfInstance,
  y: number,
  options?: { lineWidth?: number; marginX?: number; width?: number }
): void {
  const mx = options?.marginX ?? PDF_LAYOUT.marginX;
  const w = options?.width ?? PDF_LAYOUT.contentWidth;
  doc.setDrawColor(PDF_COLORS.gold[0], PDF_COLORS.gold[1], PDF_COLORS.gold[2]);
  doc.setLineWidth(options?.lineWidth ?? 0.55);
  doc.line(mx, y, mx + w, y);
}

function drawLogoMark(
  doc: JsPdfInstance,
  logo: LoadedPdfLogo | null | undefined,
  x: number,
  y: number,
  boxSize: number
): void {
  if (logo?.dataUrl) {
    const ratio = logo.aspectRatio > 0 ? logo.aspectRatio : 1;
    let drawW = boxSize;
    let drawH = boxSize / ratio;
    if (drawH > boxSize) {
      drawH = boxSize;
      drawW = boxSize * ratio;
    }
    const drawX = x + (boxSize - drawW) / 2;
    const drawY = y + (boxSize - drawH) / 2;
    doc.addImage(logo.dataUrl, logo.format, drawX, drawY, drawW, drawH, 'finaura-logo', 'FAST');
    return;
  }

  // Fallback seal outline when rendering headless without browser canvas (e.g., Node tests)
  const r = boxSize / 2;
  const cx = x + r;
  const cy = y + r;
  doc.setFillColor(PDF_COLORS.white[0], PDF_COLORS.white[1], PDF_COLORS.white[2]);
  doc.setDrawColor(PDF_COLORS.gold[0], PDF_COLORS.gold[1], PDF_COLORS.gold[2]);
  doc.setLineWidth(0.5);
  doc.circle(cx, cy, r - 0.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(Math.max(6, boxSize * 0.45));
  doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.text('FC', cx, cy + boxSize * 0.12, { align: 'center' });
}

/**
 * Renders the standard business contact block inside the top-right header area.
 * Strictly displays business mobile numbers and email only.
 */
export function renderPdfContactBlock(
  doc: JsPdfInstance,
  boxX: number,
  boxY: number,
  boxW: number,
  boxH = 21
): void {
  doc.setFillColor(PDF_COLORS.goldTint[0], PDF_COLORS.goldTint[1], PDF_COLORS.goldTint[2]);
  doc.setDrawColor(PDF_COLORS.borderSoft[0], PDF_COLORS.borderSoft[1], PDF_COLORS.borderSoft[2]);
  doc.setLineWidth(0.25);
  doc.roundedRect(boxX, boxY, boxW, boxH, 1.8, 1.8, 'FD');

  // Left gold accent bar
  doc.setFillColor(PDF_COLORS.gold[0], PDF_COLORS.gold[1], PDF_COLORS.gold[2]);
  doc.rect(boxX, boxY, 1.1, boxH, 'F');

  const padX = boxX + 3.4;
  const valueX = padX + 12.2;
  const labelMaxW = 11.8;
  const valueMaxW = boxX + boxW - valueX - 2.4;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.6);
  doc.setTextColor(PDF_COLORS.goldDeep[0], PDF_COLORS.goldDeep[1], PDF_COLORS.goldDeep[2]);
  doc.text('BUSINESS CONTACT', padX, boxY + 4.3, { maxWidth: boxW - 5.2 });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(PDF_COLORS.inkMuted[0], PDF_COLORS.inkMuted[1], PDF_COLORS.inkMuted[2]);
  doc.text('Phone:', padX, boxY + 8.9, { maxWidth: labelMaxW });
  doc.text('Email:', padX, boxY + 17.6, { maxWidth: labelMaxW });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.text(REPORT_BRAND_INFO.contactNumber1, valueX, boxY + 8.9, {
    maxWidth: valueMaxW,
  });
  doc.text(REPORT_BRAND_INFO.contactNumber2, valueX, boxY + 13.1, {
    maxWidth: valueMaxW,
  });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.6);
  doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.text(REPORT_BRAND_INFO.email, valueX, boxY + 17.6, {
    maxWidth: valueMaxW,
  });
}

/**
 * Renders the full corporate FinAura Capital header on Page 1, followed by a thin gold
 * horizontal separator and the financial report title band below the separator.
 */
export function renderBrandedPdfHeader(
  doc: JsPdfInstance,
  options: BrandedPdfHeaderOptions
): PdfHeaderLayout {
  const marginX = PDF_LAYOUT.marginX;
  const contentW = PDF_LAYOUT.contentWidth;
  const topY = PDF_LAYOUT.marginTop;

  // Logo on left (square 20x20mm container, original aspect ratio preserved)
  const logoSize = 20;
  drawLogoMark(doc, options.logo, marginX, topY + 0.5, logoSize);

  // Brand identity & credentials beside logo
  const infoX = marginX + logoSize + 3.5; // 37.5mm
  const contactBoxW = 66;
  const contactBoxX = marginX + contentW - contactBoxW; // 130mm
  const infoMaxW = contactBoxX - infoX - 3; // 89.5mm

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15.5);
  doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.text(REPORT_BRAND_INFO.businessName, infoX, topY + 4.8, { maxWidth: infoMaxW });

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.2);
  doc.setTextColor(PDF_COLORS.goldDeep[0], PDF_COLORS.goldDeep[1], PDF_COLORS.goldDeep[2]);
  doc.text(REPORT_BRAND_INFO.tagline, infoX, topY + 9.4, { maxWidth: infoMaxW });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.0);
  doc.setTextColor(PDF_COLORS.inkDark[0], PDF_COLORS.inkDark[1], PDF_COLORS.inkDark[2]);
  doc.text(
    `${REPORT_BRAND_INFO.founderName}  |  ${REPORT_BRAND_INFO.designation}`,
    infoX,
    topY + 14.3,
    { maxWidth: infoMaxW }
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.7);
  doc.setTextColor(PDF_COLORS.inkMuted[0], PDF_COLORS.inkMuted[1], PDF_COLORS.inkMuted[2]);
  doc.text(
    `${REPORT_BRAND_INFO.certification}  |  AMFI Registration: ${REPORT_BRAND_INFO.amfiArn}`,
    infoX,
    topY + 18.7,
    { maxWidth: infoMaxW }
  );

  // Right-aligned contact card
  renderPdfContactBlock(doc, contactBoxX, topY, contactBoxW, 21);

  // Thin gold horizontal separator below complete header
  const separatorY = topY + 23.6; // 35.6mm
  renderGoldSeparator(doc, separatorY, { lineWidth: 0.55 });

  // Financial report title band below gold separator
  const titleY = separatorY + 5.8; // 41.4mm
  doc.setFillColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.rect(marginX, titleY - 3.6, 1.4, 4.4, 'F');

  const metaText = options.metaRight ?? `Generated on ${options.generatedDate}`;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.text(options.reportTitle, marginX + 3.2, titleY, { maxWidth: 118 });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(PDF_COLORS.inkSubtle[0], PDF_COLORS.inkSubtle[1], PDF_COLORS.inkSubtle[2]);
  doc.text(metaText, marginX + contentW, titleY, { align: 'right' });

  const headerBottomY = titleY + 3.0; // 44.4mm
  doc.setDrawColor(PDF_COLORS.borderSoft[0], PDF_COLORS.borderSoft[1], PDF_COLORS.borderSoft[2]);
  doc.setLineWidth(0.2);
  doc.line(marginX, headerBottomY, marginX + contentW, headerBottomY);

  return calculateAvailableContentArea(headerBottomY);
}

/**
 * Renders the compact branded header for pages 2..N of multipage PDF reports.
 */
export function renderCompactPdfHeader(
  doc: JsPdfInstance,
  options: CompactPdfHeaderOptions
): PdfHeaderLayout {
  const marginX = PDF_LAYOUT.marginX;
  const contentW = PDF_LAYOUT.contentWidth;
  const topY = 9.5;
  const logoSize = 8.5;

  drawLogoMark(doc, options.logo, marginX, topY, logoSize);

  const infoX = marginX + logoSize + 2.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
  doc.text(REPORT_BRAND_INFO.businessName, infoX, topY + 3.8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.setTextColor(PDF_COLORS.inkMuted[0], PDF_COLORS.inkMuted[1], PDF_COLORS.inkMuted[2]);
  doc.text(
    `${REPORT_BRAND_INFO.founderName}  |  ${REPORT_BRAND_INFO.certification}  |  AMFI ${REPORT_BRAND_INFO.amfiArn}`,
    infoX,
    topY + 7.4
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(PDF_COLORS.goldDeep[0], PDF_COLORS.goldDeep[1], PDF_COLORS.goldDeep[2]);
  doc.text(options.reportTitle, marginX + contentW, topY + 3.8, { align: 'right' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.8);
  doc.setTextColor(PDF_COLORS.inkSubtle[0], PDF_COLORS.inkSubtle[1], PDF_COLORS.inkSubtle[2]);
  doc.text(`Generated on ${options.generatedDate}`, marginX + contentW, topY + 7.4, {
    align: 'right',
  });

  const separatorY = topY + 10.3; // 19.8mm
  renderGoldSeparator(doc, separatorY, { lineWidth: 0.4 });

  return calculateAvailableContentArea(separatorY);
}

/**
 * Adds a new A4 page and automatically renders the compact branded header,
 * returning the updated PdfHeaderLayout so content starts cleanly below it.
 */
export function addBrandedContinuationPage(
  doc: JsPdfInstance,
  options: CompactPdfHeaderOptions
): PdfHeaderLayout {
  doc.addPage();
  return renderCompactPdfHeader(doc, options);
}

/**
 * Renders minimal footers across every page containing only the applicable
 * regulatory disclaimer, business registration tag, and page numbers.
 */
export function renderPdfFooters(doc: JsPdfInstance, options: PdfFooterOptions): void {
  const totalPages = doc.getNumberOfPages();
  const marginX = PDF_LAYOUT.marginX;
  const contentW = PDF_LAYOUT.contentWidth;
  const lineY = PDF_LAYOUT.footerLineY;
  const disclaimerMaxW = contentW - 34;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.4);
  const wrappedDisclaimer = doc.splitTextToSize(options.disclaimer, disclaimerMaxW).slice(0, 3);

  for (let p = 1; p <= totalPages; p++) {
    doc.setPage(p);
    doc.setDrawColor(PDF_COLORS.borderSoft[0], PDF_COLORS.borderSoft[1], PDF_COLORS.borderSoft[2]);
    doc.setLineWidth(0.25);
    doc.line(marginX, lineY, marginX + contentW, lineY);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.4);
    doc.setTextColor(PDF_COLORS.inkSubtle[0], PDF_COLORS.inkSubtle[1], PDF_COLORS.inkSubtle[2]);
    doc.text(wrappedDisclaimer, marginX, lineY + 3.6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(6.6);
    doc.setTextColor(PDF_COLORS.inkMuted[0], PDF_COLORS.inkMuted[1], PDF_COLORS.inkMuted[2]);
    doc.text(
      `${REPORT_BRAND_INFO.businessName} · ${REPORT_BRAND_INFO.amfiArn}`,
      marginX + contentW,
      lineY + 3.6,
      { align: 'right' }
    );

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(PDF_COLORS.navy[0], PDF_COLORS.navy[1], PDF_COLORS.navy[2]);
    doc.text(`Page ${p} of ${totalPages}`, marginX + contentW, lineY + 7.6, {
      align: 'right',
    });
  }
}

function escapeBrandingHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function getHtmlBrandingStyles(): string {
  return `
    .brand-header-wrap {
      margin-bottom: 22px;
    }
    .brand-top {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 18px;
      padding-bottom: 16px;
      border-bottom: 2px solid #C9A84C;
    }
    .brand-identity {
      display: flex;
      align-items: center;
      gap: 14px;
      min-width: 0;
    }
    .brand-logo {
      width: 68px;
      height: 68px;
      object-fit: contain;
      flex-shrink: 0;
      background: #FFFFFF;
    }
    .brand-name {
      font-size: 21px;
      font-weight: 800;
      letter-spacing: -0.01em;
      color: #0F2342;
      margin: 0 0 2px 0;
      line-height: 1.15;
    }
    .brand-tagline {
      font-size: 12px;
      font-style: italic;
      font-weight: 600;
      color: #9A7420;
      margin: 0 0 6px 0;
    }
    .brand-founder {
      font-size: 11.5px;
      color: #1E293B;
      margin: 0 0 2px 0;
    }
    .brand-founder strong {
      color: #0F2342;
      font-weight: 700;
    }
    .brand-creds {
      font-size: 11px;
      color: #57534E;
      margin: 0;
    }
    .brand-contact-card {
      background: #FBF9F4;
      border: 1px solid #E2E8F0;
      border-left: 3px solid #C9A84C;
      border-radius: 8px;
      padding: 10px 14px;
      min-width: 245px;
    }
    .brand-contact-eyebrow {
      font-size: 9.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: #9A7420;
      margin: 0 0 6px 0;
    }
    .brand-contact-grid {
      display: grid;
      grid-template-columns: auto 1fr;
      column-gap: 10px;
      row-gap: 3px;
      align-items: start;
      font-size: 11px;
      line-height: 1.45;
    }
    .brand-contact-label {
      color: #64748B;
      font-weight: 600;
    }
    .brand-contact-values {
      color: #0F2342;
      font-weight: 600;
      font-variant-numeric: tabular-nums;
    }
    .brand-contact-email {
      color: #0F2342;
      font-weight: 500;
      word-break: break-all;
    }
    .report-title-bar {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: baseline;
      gap: 10px;
      padding: 12px 0 10px 0;
      border-bottom: 1px solid #E2E8F0;
    }
    .report-title-main {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 15.5px;
      font-weight: 700;
      color: #0F2342;
      margin: 0;
    }
    .report-title-accent {
      width: 4px;
      height: 16px;
      background: #0F2342;
      display: inline-block;
      border-radius: 1px;
    }
    .report-date-label {
      font-size: 11.5px;
      color: #64748B;
      margin: 0;
    }
    .minimal-footer {
      padding-top: 14px;
      border-top: 1px solid #E2E8F0;
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: flex-start;
      gap: 12px;
      font-size: 10.5px;
      line-height: 1.5;
      color: #64748B;
    }
    .minimal-footer-reg {
      font-weight: 600;
      color: #0F2342;
      white-space: nowrap;
    }
    @media (max-width: 720px) {
      .brand-contact-card { width: 100%; }
      .minimal-footer { flex-direction: column; }
    }
    @media print {
      @page {
        size: A4 portrait;
        margin: 10mm;
      }
      .brand-header-wrap { margin-bottom: 12px; }
      .brand-top { padding-bottom: 10px; gap: 12px; }
      .brand-logo { width: 56px; height: 56px; }
      .brand-name { font-size: 18px; }
      .brand-tagline { font-size: 11px; margin-bottom: 4px; }
      .brand-founder, .brand-creds { font-size: 10.5px; }
      .brand-contact-card { padding: 7px 10px; min-width: 215px; }
      .brand-contact-grid { font-size: 10px; }
      .report-title-bar { padding: 8px 0 6px 0; }
      .report-title-main { font-size: 14px; }
      .minimal-footer { padding-top: 8px; font-size: 9.5px; }
    }
  `;
}

export function buildHtmlBrandedHeader(options: {
  reportTitle: string;
  formattedDate: string;
  logoSrc?: string;
}): string {
  const resolvedLogoSrc = options.logoSrc ?? cachedLogo?.dataUrl ?? REPORT_BRAND_INFO.logoPath;
  return `
    <header class="brand-header-wrap">
      <div class="brand-top">
        <div class="brand-identity">
          <img src="${escapeBrandingHtml(resolvedLogoSrc)}" alt="${escapeBrandingHtml(REPORT_BRAND_INFO.businessName)} Logo" class="brand-logo" />
          <div>
            <h1 class="brand-name">${escapeBrandingHtml(REPORT_BRAND_INFO.businessName)}</h1>
            <p class="brand-tagline">${escapeBrandingHtml(REPORT_BRAND_INFO.tagline)}</p>
            <p class="brand-founder"><strong>${escapeBrandingHtml(REPORT_BRAND_INFO.founderName)}</strong> &middot; ${escapeBrandingHtml(REPORT_BRAND_INFO.designation)}</p>
            <p class="brand-creds">${escapeBrandingHtml(REPORT_BRAND_INFO.certification)} &middot; AMFI Registration: <strong>${escapeBrandingHtml(REPORT_BRAND_INFO.amfiArn)}</strong></p>
          </div>
        </div>
        <div class="brand-contact-card">
          <p class="brand-contact-eyebrow">Business Contact</p>
          <div class="brand-contact-grid">
            <span class="brand-contact-label">Phone:</span>
            <div class="brand-contact-values">
              <div>${escapeBrandingHtml(REPORT_BRAND_INFO.contactNumber1)}</div>
              <div>${escapeBrandingHtml(REPORT_BRAND_INFO.contactNumber2)}</div>
            </div>
            <span class="brand-contact-label">Email:</span>
            <div class="brand-contact-email">${escapeBrandingHtml(REPORT_BRAND_INFO.email)}</div>
          </div>
        </div>
      </div>
      <div class="report-title-bar">
        <p class="report-title-main"><span class="report-title-accent" aria-hidden="true"></span>${escapeBrandingHtml(options.reportTitle)}</p>
        <p class="report-date-label">Generated on ${escapeBrandingHtml(options.formattedDate)}</p>
      </div>
    </header>
  `;
}

export function buildHtmlMinimalFooter(disclaimerHtml: string): string {
  return `
    <footer class="minimal-footer">
      <div style="flex: 1 1 420px;">${disclaimerHtml}</div>
      <div class="minimal-footer-reg">${escapeBrandingHtml(REPORT_BRAND_INFO.businessName)} &middot; AMFI ${escapeBrandingHtml(REPORT_BRAND_INFO.amfiArn)}</div>
    </footer>
  `;
}
