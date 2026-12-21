import React from 'react';

interface AnimatedDividerProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export const AnimatedDivider: React.FC<AnimatedDividerProps> = ({
  variant = 'light',
  compact = false,
}) => {
  const isDark = variant === 'dark';

  return (
    <div
      className={`mx-auto flex w-full items-center justify-center gap-3 ${
        compact ? 'max-w-xs py-2' : 'max-w-7xl px-4 py-3 sm:px-6 lg:px-8'
      }`}
      aria-hidden="true"
    >
      <div
        className={`relative h-[2px] flex-1 overflow-hidden ${
          isDark ? 'bg-white/20' : 'bg-slate-200'
        }`}
      >
        <div
          className={`absolute inset-y-0 left-0 w-1/3 animate-divider-sweep ${
            isDark
              ? 'bg-gradient-to-r from-transparent via-[#E61E43] to-transparent'
              : 'bg-gradient-to-r from-transparent via-[#E61E43] to-[#0B1E3D]'
          }`}
        />
      </div>

      <span
        className={`h-2.5 w-2.5 shrink-0 rotate-45 border ${
          isDark ? 'border-[#E61E43] bg-[#E61E43]' : 'border-[#E61E43] bg-[#0B1E3D]'
        }`}
      />

      <div
        className={`relative h-[2px] flex-1 overflow-hidden ${
          isDark ? 'bg-white/20' : 'bg-slate-200'
        }`}
      >
        <div
          className={`absolute inset-y-0 left-0 w-1/3 animate-divider-sweep ${
            isDark
              ? 'bg-gradient-to-r from-transparent via-[#E61E43] to-transparent'
              : 'bg-gradient-to-r from-[#0B1E3D] via-[#E61E43] to-transparent'
          }`}
        />
      </div>
    </div>
  );
};
