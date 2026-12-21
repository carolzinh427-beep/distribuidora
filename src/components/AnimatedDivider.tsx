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
      className={`mx-auto flex w-full items-center justify-center ${
        compact ? 'max-w-xs py-2' : 'max-w-7xl px-4 py-2 sm:px-6 lg:px-8'
      }`}
      aria-hidden="true"
    >
      <div
        className={`relative h-[2px] w-full overflow-hidden rounded-full ${
          isDark ? 'bg-white/15' : 'bg-slate-200/80'
        }`}
      >
        <div
          className={`absolute inset-y-0 left-0 w-1/3 rounded-full animate-divider-sweep ${
            isDark
              ? 'bg-gradient-to-r from-transparent via-[#E61E43] to-transparent'
              : 'bg-gradient-to-r from-transparent via-[#E61E43] to-[#0B1E3D]'
          }`}
        />
      </div>
    </div>
  );
};
