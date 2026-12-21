import React from 'react';
import { ArrowRight, Flame, Snowflake, Zap, ShieldCheck } from 'lucide-react';

interface HeroBannerProps {
  onShopNow: () => void;
  onViewOffers: () => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onShopNow, onViewOffers }) => {
  return (
    <section className="relative overflow-hidden bg-[#061226] text-white">
      {/* Studio Hero Image */}
      <div className="absolute inset-0">
        <img
          src="/images/hero-banner.jpg"
          alt="Seleção premium de bebidas geladas, destilados, cervejas e espumantes"
          className="h-full w-full object-cover object-center opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061226] via-[#0B1E3D]/90 to-[#0B1E3D]/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#061226] via-transparent to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#E61E43]/20 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-rose-200 ring-1 ring-[#E61E43]/50 backdrop-blur-sm">
            <Flame className="h-3.5 w-3.5 text-[#F43F5E]" />
            Delivery Expresso • Bebidas Geladas & Originais
          </div>

          <h1 className="font-display text-3xl font-black uppercase leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[54px]">
            SUA BEBIDA FAVORITA, A UM CLIQUE DE DISTÂNCIA!
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
            Variedade, qualidade e praticidade para todos os momentos. Cervejas trincando,
            destilados selecionados, vinhos, combos especiais e gelo entregues direto na sua porta.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onShopNow}
              className="group inline-flex cursor-pointer items-center gap-2.5 rounded-xl bg-[#E61E43] px-7 py-4 text-sm font-extrabold uppercase tracking-wide text-white shadow-xl shadow-rose-900/40 transition-all hover:bg-[#C81235] hover:-translate-y-0.5 active:scale-[0.98]"
            >
              COMPRE AGORA
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>

            <button
              type="button"
              onClick={onViewOffers}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-bold uppercase tracking-wide text-white backdrop-blur-sm transition-all hover:bg-white/20"
            >
              <Flame className="h-4 w-4 text-[#F43F5E]" />
              Ver Ofertas & Combos
            </button>
          </div>

          {/* Trust Bar */}
          <div className="mt-10 grid grid-cols-1 gap-3 border-t border-white/15 pt-7 sm:grid-cols-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-sky-300 ring-1 ring-white/10">
                <Snowflake className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Entrega Gelada</p>
                <p className="text-xs text-blue-200/75">Pronta para abrir e brindar</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#F43F5E] ring-1 ring-white/10">
                <Zap className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">Pagamento via PIX</p>
                <p className="text-xs text-blue-200/75">Checkout rápido no site</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-emerald-300 ring-1 ring-white/10">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <p className="text-sm font-bold text-white">100% Procedência</p>
                <p className="text-xs text-blue-200/75">Bebidas lacradas e originais</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
