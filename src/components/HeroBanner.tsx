import React from 'react';
import { AnimatedDivider } from './AnimatedDivider';

interface HeroBannerProps {
  onShopNow: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onShopNow }) => {
  return (
    <section className="relative overflow-hidden bg-[#0B1E3D] text-white">
      {/* Imagem de fundo da distribuidora */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-banner.jpg"
          alt="Distribuidora Imperial"
          className="h-full w-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#061226]/85 via-[#0B1E3D]/80 to-[#0B1E3D]/95" />
      </div>

      <div className="relative mx-auto flex max-w-4xl flex-col items-center justify-center px-4 py-20 text-center sm:px-6 sm:py-28 lg:py-32">
        <img
          src="/images/logo.jpg"
          alt="Logo Distribuidora Imperial"
          className="mb-6 h-24 w-36 rounded-2xl object-cover shadow-2xl ring-2 ring-white/20 sm:h-28 sm:w-44"
        />

        <h1 className="font-display text-4xl font-black uppercase tracking-[0.1em] text-white sm:text-6xl lg:text-7xl">
          DISTRIBUIDORA IMPERIAL
        </h1>

        <div className="my-6 w-full max-w-xs">
          <AnimatedDivider variant="dark" compact />
        </div>

        <p className="font-display text-lg font-bold uppercase tracking-wider text-blue-100 sm:text-2xl">
          SUA BEBIDA FAVORITA, A UM CLIQUE DE DISTÂNCIA!
        </p>

        <div className="mt-10">
          <button
            type="button"
            onClick={onShopNow}
            className="cursor-pointer rounded-xl bg-[#E61E43] px-9 py-4 text-sm font-extrabold uppercase tracking-widest text-white shadow-xl shadow-red-950/40 transition-all hover:bg-[#C81235] hover:-translate-y-0.5 active:scale-[0.98]"
          >
            COMPRE AGORA
          </button>
        </div>
      </div>
    </section>
  );
};
