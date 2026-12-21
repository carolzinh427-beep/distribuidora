import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'light', compact = false }) => {
  const isLight = variant === 'light';

  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <img
        src="/images/logo.jpg"
        alt="Distribuidora Imperial"
        className="h-11 w-14 shrink-0 object-contain mix-blend-lighten"
      />
      {!compact && (
        <span
          className={`font-brand text-xs sm:text-sm font-bold uppercase tracking-[0.16em] ${
            isLight ? 'text-white' : 'text-[#0B1E3D]'
          }`}
        >
          Distribuidora <span className="text-[#E61E43]">Imperial</span>
        </span>
      )}
    </div>
  );
};
