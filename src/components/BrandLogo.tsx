import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'light', compact = false }) => {
  const isLight = variant === 'light';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#E61E43] to-[#B90E2E] shadow-lg shadow-red-950/30 ring-1 ring-white/20">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-6 w-6 text-white"
          aria-hidden="true"
        >
          <path
            d="M14 5h8v3l2.5 5.2A5 5 0 0 1 25 15.4V29a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2V15.4a5 5 0 0 1 .5-2.2L14 8V5Z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M13 18h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <path d="M15 23h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity="0.85" />
          <path d="M15 5h6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      </div>
      {!compact && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-lg sm:text-xl font-extrabold tracking-tight ${
              isLight ? 'text-white' : 'text-[#0B1E3D]'
            }`}
          >
            IMPERIAL<span className="text-[#E61E43]">.</span>BEBIDAS
          </span>
          <span
            className={`mt-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] ${
              isLight ? 'text-blue-200/80' : 'text-slate-500'
            }`}
          >
            Distribuidora & Delivery
          </span>
        </div>
      )}
    </div>
  );
};
