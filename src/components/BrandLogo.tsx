import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'light', compact = false }) => {
  const isLight = variant === 'light';

  return (
    <div className="inline-flex items-center gap-3 select-none">
      <img
        src="/images/logo.jpg"
        alt="Distribuidora Imperial"
        className="h-11 w-14 shrink-0 rounded-xl object-cover shadow-md ring-1 ring-white/15"
      />
      {!compact && (
        <span
          className={`font-display text-lg sm:text-xl font-extrabold tracking-tight ${
            isLight ? 'text-white' : 'text-[#0B1E3D]'
          }`}
        >
          DISTRIBUIDORA <span className="text-[#E61E43]">IMPERIAL</span>
        </span>
      )}
    </div>
  );
};
