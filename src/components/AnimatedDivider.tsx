import React from 'react';

interface AnimatedDividerProps {
  variant?: 'light' | 'dark';
  dividerStyle?: 'drink' | 'liquid';
  compact?: boolean;
}

export const AnimatedDivider: React.FC<AnimatedDividerProps> = ({
  variant = 'light',
  dividerStyle = 'drink',
  compact = false,
}) => {
  const isDark = variant === 'dark';

  if (dividerStyle === 'liquid') {
    return (
      <div
        className={`mx-auto w-full overflow-hidden ${
          compact ? 'max-w-xs py-2' : 'max-w-7xl px-4 py-2 sm:px-6 lg:px-8'
        }`}
        aria-hidden="true"
      >
        <div className="relative h-10 w-full">
          {/* Onda superior simulando líquido escorrendo */}
          <svg
            viewBox="0 0 1200 44"
            preserveAspectRatio="none"
            className="h-8 w-full"
          >
            <path
              d="M0,4 L1200,4 L1200,10 C1120,10 1080,26 1010,14 C940,2 890,28 820,14 C740,0 680,32 600,18 C520,4 460,30 380,14 C300,-2 240,26 170,14 C100,2 50,18 0,10 Z"
              fill={isDark ? 'rgba(230,30,67,0.65)' : '#0B1E3D'}
              opacity={isDark ? '0.85' : '0.12'}
            />
            <path
              d="M0,2 L1200,2 L1200,6 C1050,6 980,20 880,10 C780,0 700,22 600,12 C500,2 410,20 310,10 C210,0 110,14 0,6 Z"
              fill="#E61E43"
              opacity="0.85"
            />
          </svg>

          {/* Gotas animadas caindo em pontos alternados */}
          <span
            className="absolute top-3 left-[18%] h-2.5 w-1.5 bg-[#E61E43] animate-liquid-drop"
            style={{ animationDelay: '0s', borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%' }}
          />
          <span
            className="absolute top-3 left-[50%] h-3 w-2 bg-[#E61E43] animate-liquid-drop"
            style={{ animationDelay: '0.8s', borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%' }}
          />
          <span
            className="absolute top-3 left-[80%] h-2.5 w-1.5 bg-[#0B1E3D] animate-liquid-drop"
            style={{ animationDelay: '1.5s', borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%' }}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`mx-auto flex w-full items-center justify-center gap-3.5 ${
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

      {/* Símbolo de copo de drink ao centro */}
      <svg
        viewBox="0 0 28 28"
        fill="none"
        stroke={isDark ? '#F43F5E' : '#E61E43'}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5 shrink-0"
      >
        <path d="M5 6h18l-9 10L5 6Z" />
        <path d="M14 16v7" />
        <path d="M10 23h8" />
        <circle cx="16.5" cy="9.5" r="1.3" fill={isDark ? '#FFFFFF' : '#0B1E3D'} stroke="none" />
      </svg>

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
