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

  // Divider de líquido de ponta a ponta (sem margens laterais e sem bloco reto superior)
  if (dividerStyle === 'liquid') {
    return (
      <div className="w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 54"
          preserveAspectRatio="none"
          className="block h-8 w-full sm:h-11"
        >
          <path
            d="M0,18 C45,4 85,40 135,24 C185,8 225,44 280,26 C335,8 380,48 440,28 C500,8 550,42 610,24 C670,6 715,50 775,30 C835,10 885,44 945,26 C1005,8 1055,46 1115,28 C1175,10 1225,48 1285,26 C1345,6 1395,38 1440,20 L1440,34 C1395,50 1345,20 1285,40 C1225,58 1175,24 1115,42 C1055,56 1005,22 945,40 C885,54 835,24 775,44 C715,58 670,20 610,38 C550,52 500,22 440,42 C380,58 335,22 280,40 C225,54 185,22 135,38 C85,52 45,18 0,32 Z"
            fill={isDark ? '#E61E43' : '#0B1E3D'}
          />
          <path
            d="M0,22 C90,10 180,36 270,22 C360,8 450,38 540,22 C630,6 720,36 810,22 C900,8 990,38 1080,22 C1170,6 1260,36 1350,22 C1395,15 1420,24 1440,22"
            fill="none"
            stroke="#E61E43"
            strokeWidth="2.5"
            opacity="0.85"
          />
        </svg>
      </div>
    );
  }

  // Segundo padrão orgânico de líquido escorrendo de ponta a ponta (sem topo reto)
  if (dividerStyle === 'liquid-alt') {
    return (
      <div className="w-full overflow-hidden leading-none" aria-hidden="true">
        <svg
          viewBox="0 0 1440 58"
          preserveAspectRatio="none"
          className="block h-8 w-full sm:h-12"
        >
          <path
            d="M0,20 C55,34 105,6 165,24 C225,42 270,12 330,30 C390,48 440,10 505,28 C570,46 620,12 685,32 C750,52 805,14 870,30 C935,46 990,8 1055,28 C1120,48 1175,16 1240,36 C1305,54 1370,12 1440,26 L1440,38 C1370,26 1305,64 1240,48 C1175,30 1120,58 1055,40 C990,22 935,56 870,42 C805,26 750,62 685,44 C620,26 570,56 505,40 C440,24 390,58 330,42 C270,26 225,52 165,36 C105,20 55,46 0,32 Z"
            fill={isDark ? '#E61E43' : '#0B1E3D'}
          />
          <path
            d="M0,25 C110,36 210,12 320,26 C430,40 540,12 660,28 C780,44 890,14 1010,28 C1130,42 1260,16 1440,30"
            fill="none"
            stroke="#E61E43"
            strokeWidth="2.5"
            opacity="0.85"
          />
        </svg>
      </div>
    );
  }

  // Divider em linha reta animada com o copo de drink ao centro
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
