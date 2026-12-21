import React from 'react';

interface AnimatedDividerProps {
  variant?: 'light' | 'dark';
  dividerStyle?: 'drink' | 'liquid' | 'liquid-alt';
  compact?: boolean;
}

export const AnimatedDivider: React.FC<AnimatedDividerProps> = ({
  variant = 'light',
  dividerStyle = 'drink',
  compact = false,
}) => {
  const isDark = variant === 'dark';

  // Estilo 1 de líquido escorrendo (inspirado no recorte esquerdo da referência)
  if (dividerStyle === 'liquid') {
    return (
      <div className="w-full overflow-hidden py-2" aria-hidden="true">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <svg
            viewBox="0 0 1200 68"
            preserveAspectRatio="none"
            className="h-10 w-full sm:h-12"
          >
            <path
              d="M0,0 L1200,0 L1200,32 C1165,12 1135,44 1095,28 C1055,14 1020,56 975,44 C935,32 910,18 870,38 C830,58 795,24 750,36 C705,48 675,62 630,42 C585,22 545,48 500,32 C455,16 420,58 375,40 C330,22 295,12 255,34 C215,56 180,26 140,42 C100,58 65,24 30,46 C15,54 5,48 0,40 Z"
              fill={isDark ? '#E61E43' : '#0B1E3D'}
            />
            <path
              d="M0,0 L1200,0 L1200,10 C1050,18 920,6 760,14 C600,22 450,8 290,15 C150,21 60,10 0,14 Z"
              fill="#E61E43"
              opacity="0.85"
            />
          </svg>
        </div>
      </div>
    );
  }

  // Estilo 2 de líquido escorrendo (inspirado no recorte direito da referência, com ponta mais profunda)
  if (dividerStyle === 'liquid-alt') {
    return (
      <div className="w-full overflow-hidden py-2" aria-hidden="true">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <svg
            viewBox="0 0 1200 72"
            preserveAspectRatio="none"
            className="h-10 w-full sm:h-12"
          >
            <path
              d="M0,0 L1200,0 L1200,36 C1165,20 1135,68 1095,64 C1055,60 1030,22 985,34 C940,46 905,22 860,30 C815,38 780,54 735,36 C690,18 650,44 605,32 C560,20 520,58 475,44 C430,30 395,18 355,48 C315,62 280,24 235,38 C190,52 155,20 115,34 C75,48 45,16 0,28 Z"
              fill={isDark ? '#E61E43' : '#0B1E3D'}
            />
            <path
              d="M0,0 L1200,0 L1200,9 C1040,16 890,5 720,13 C550,21 380,6 210,14 C110,18 45,10 0,13 Z"
              fill="#E61E43"
              opacity="0.85"
            />
          </svg>
        </div>
      </div>
    );
  }

  // Estilo copo de drink com ondas orgânicas (SEM linha reta)
  return (
    <div
      className={`mx-auto flex w-full items-center justify-center gap-3 ${
        compact ? 'max-w-xs py-2' : 'max-w-7xl px-4 py-3 sm:px-6 lg:px-8'
      }`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 260 18" fill="none" className="h-4 flex-1" preserveAspectRatio="none">
        <path
          d="M0,9 Q32,1 65,9 T130,9 T195,9 T260,9"
          stroke={isDark ? 'rgba(255,255,255,0.45)' : '#0B1E3D'}
          strokeWidth="2"
          strokeLinecap="round"
          opacity={isDark ? '0.7' : '0.35'}
        />
      </svg>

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

      <svg viewBox="0 0 260 18" fill="none" className="h-4 flex-1" preserveAspectRatio="none">
        <path
          d="M0,9 Q32,17 65,9 T130,9 T195,9 T260,9"
          stroke={isDark ? 'rgba(255,255,255,0.45)' : '#0B1E3D'}
          strokeWidth="2"
          strokeLinecap="round"
          opacity={isDark ? '0.7' : '0.35'}
        />
      </svg>
    </div>
  );
};
