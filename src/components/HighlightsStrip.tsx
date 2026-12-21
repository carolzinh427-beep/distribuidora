import React from 'react';
import { Clock, Truck, PackageCheck, Snowflake } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

interface HighlightsStripProps {
  onSelectCategory: (target: 'promocao' | 'cervejas' | 'destilados' | 'bebidas') => void;
}

const SHOWCASE_CARDS: {
  title: string;
  bg: string;
  accent: string;
  image: string;
  target: 'cervejas' | 'destilados' | 'bebidas';
}[] = [
  {
    title: 'Cervejas',
    bg: 'bg-[#0B1E3D]',
    accent: 'bg-[#E61E43]',
    image: 'https://images.unsplash.com/photo-1618885472179-5e474019f2a9?auto=format&fit=crop&w=800&q=80',
    target: 'cervejas',
  },
  {
    title: 'Vinhos Tintos',
    bg: 'bg-[#8B0D27]',
    accent: 'bg-[#E61E43]',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=800&q=80',
    target: 'bebidas',
  },
  {
    title: 'Espumantes',
    bg: 'bg-[#0284C7]',
    accent: 'bg-[#0B1E3D]',
    image: 'https://images.unsplash.com/photo-1592483648228-b35146a4330c?auto=format&fit=crop&w=800&q=80',
    target: 'bebidas',
  },
  {
    title: 'Whisky',
    bg: 'bg-[#B45309]',
    accent: 'bg-[#0B1E3D]',
    image: 'https://images.unsplash.com/photo-1527281400683-1aae777175f8?auto=format&fit=crop&w=800&q=80',
    target: 'destilados',
  },
];

export const HighlightsStrip: React.FC<HighlightsStripProps> = ({ onSelectCategory }) => {
  return (
    <section className="bg-white">
      {/* Faixa de benefícios sem "Eventos e Palestras" */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 sm:px-6 lg:grid-cols-4 lg:gap-6 lg:px-8">
          <button
            type="button"
            onClick={() => onSelectCategory('promocao')}
            className="flex cursor-pointer items-center gap-3 text-left transition hover:opacity-80"
          >
            <Clock className="h-7 w-7 shrink-0 text-[#E61E43]" strokeWidth={1.7} />
            <div>
              <p className="font-display text-xs font-extrabold text-[#0B1E3D] sm:text-sm">
                Ofertas da Semana
              </p>
              <p className="text-[11px] text-slate-500">Ofertas por tempo limitado</p>
            </div>
          </button>

          <div className="flex items-center gap-3">
            <Truck className="h-7 w-7 shrink-0 text-[#E61E43]" strokeWidth={1.7} />
            <div>
              <p className="font-display text-xs font-extrabold text-[#0B1E3D] sm:text-sm">
                Frete Grátis
              </p>
              <p className="text-[11px] text-slate-500">
                acima de R$ {STORE_INFO.freeShippingThreshold},00
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <PackageCheck className="h-7 w-7 shrink-0 text-[#0B1E3D]" strokeWidth={1.7} />
            <div>
              <p className="font-display text-xs font-extrabold text-[#0B1E3D] sm:text-sm">
                Entrega Expressa
              </p>
              <p className="text-[11px] text-slate-500">Sua bebida em minutos</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Snowflake className="h-7 w-7 shrink-0 text-[#0284C7]" strokeWidth={1.7} />
            <div>
              <p className="font-display text-xs font-extrabold text-[#0B1E3D] sm:text-sm">
                Peça suas bebidas
              </p>
              <p className="font-display text-xs font-black uppercase tracking-wide text-[#0B1E3D]">
                GELANDO
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4 Cards Vibrantes de Destaque (Cervejas, Vinhos Tintos, Espumantes, Whisky) */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {SHOWCASE_CARDS.map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={() => onSelectCategory(card.target)}
              className={`group relative flex h-64 cursor-pointer flex-col justify-between overflow-hidden text-center text-white shadow-md transition-transform duration-300 hover:-translate-y-1 sm:h-80 ${card.bg}`}
            >
              {/* Detalhe geométrico diagonal ao fundo */}
              <div
                className={`pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 rotate-12 opacity-60 transition-transform duration-500 group-hover:scale-110 ${card.accent}`}
              />

              {/* Título centralizado no topo */}
              <div className="relative z-10 px-4 pt-6">
                <h3 className="font-display text-lg font-extrabold tracking-wide text-white sm:text-xl">
                  {card.title}
                </h3>
              </div>

              {/* Imagem em destaque */}
              <div className="relative z-10 mt-4 h-44 w-full overflow-hidden sm:h-56">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black/25 to-transparent" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
