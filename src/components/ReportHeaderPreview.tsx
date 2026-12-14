import React from 'react';
import { REPORT_BRAND_INFO } from '../lib/pdfBranding';

interface ReportHeaderPreviewProps {
  reportTitle: string;
  generatedDate: string;
}

/**
 * Print-ready FinAura Capital report header shared by all on-screen
 * summary sheet modals so preview and exported PDF remain visually consistent.
 */
export const ReportHeaderPreview: React.FC<ReportHeaderPreviewProps> = ({
  reportTitle,
  generatedDate,
}) => {
  return (
    <header className="space-y-3">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-4 border-b-2 border-[#C9A84C]">
        <div className="flex items-center gap-3.5 min-w-0">
          <img
            src={REPORT_BRAND_INFO.logoPath}
            alt={`${REPORT_BRAND_INFO.businessName} Logo`}
            className="w-16 h-16 sm:w-[70px] sm:h-[70px] object-contain shrink-0 bg-white"
          />
          <div className="min-w-0">
            <h3 className="text-xl font-extrabold tracking-tight text-[#0F2342] leading-tight">
              {REPORT_BRAND_INFO.businessName}
            </h3>
            <p className="text-xs italic font-semibold text-[#9A7420] mt-0.5">
              {REPORT_BRAND_INFO.tagline}
            </p>
            <p className="text-[11.5px] text-slate-700 mt-1.5 leading-snug">
              <strong className="font-bold text-[#0F2342]">{REPORT_BRAND_INFO.founderName}</strong>{' '}
              &middot; {REPORT_BRAND_INFO.designation}
            </p>
            <p className="text-[11px] text-stone-600 mt-0.5 leading-snug">
              {REPORT_BRAND_INFO.certification} &middot; AMFI Registration:{' '}
              <strong className="font-semibold text-[#0F2342]">
                {REPORT_BRAND_INFO.amfiArn}
              </strong>
            </p>
          </div>
        </div>

        <div className="bg-[#FBF9F4] border border-slate-200 border-l-[3px] border-l-[#C9A84C] rounded-lg px-3.5 py-2.5 md:min-w-[232px] shrink-0">
          <p className="text-[9.5px] font-bold uppercase tracking-wider text-[#9A7420] mb-1">
            Advisory Contact
          </p>
          <p className="text-[11px] text-[#0F2342] tabular-nums leading-relaxed">
            <span className="font-semibold text-slate-500">Phone 1:</span>{' '}
            {REPORT_BRAND_INFO.contactNumber1}
          </p>
          <p className="text-[11px] text-[#0F2342] tabular-nums leading-relaxed">
            <span className="font-semibold text-slate-500">Phone 2:</span>{' '}
            {REPORT_BRAND_INFO.contactNumber2}
          </p>
          <p className="text-[11px] text-[#0F2342] leading-relaxed break-all">
            <span className="font-semibold text-slate-500">Email:</span>{' '}
            {REPORT_BRAND_INFO.email}
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 pb-2.5 border-b border-slate-200">
        <div className="inline-flex items-center gap-2">
          <span className="w-1 h-4 rounded-xs bg-[#0F2342] shrink-0" aria-hidden="true" />
          <p className="text-sm sm:text-base font-bold text-[#0F2342]">{reportTitle}</p>
        </div>
        <p className="text-xs text-slate-500">Generated on {generatedDate}</p>
      </div>
    </header>
  );
};
