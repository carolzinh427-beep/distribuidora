import React from 'react';
import { AnimatedDivider } from './AnimatedDivider';

export const HeroBanner: React.FC = () => {
  return (
    <section className="relative overflow-hidden bg-[#0B1E3D] text-white">
      {/* Imagem de fundo com alta visibilidade */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-banner.jpg"
          alt="Distribuidora Imperial"
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#061226]/55 via-[#0B1E3D]/45 to-[#061226]/70" />
      </div>

      <div className="relative mx-auto flex min-h-[320px] max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:min-h-[390px] sm:px-6 sm:py-28">
        <h1 className="font-brand text-3xl font-bold uppercase tracking-[0.14em] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.65)] sm:text-5xl lg:text-6xl">
          DISTRIBUIDORA IMPERIAL
        </h1>

        <div className="my-5 w-full max-w-xs">
          <AnimatedDivider variant="dark" dividerStyle="drink" compact />
        </div>

        <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-white/95 drop-shadow sm:text-sm">
          SUA BEBIDA FAVORITA, A UM CLIQUE DE DISTÂNCIA!
        </p>
      </div>
    </section>
  );
};
