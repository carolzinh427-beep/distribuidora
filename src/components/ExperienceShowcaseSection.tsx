import React, { useState } from 'react';
import { X, Calculator } from 'lucide-react';
import type { ActiveRoute } from '../types';

interface ExperienceShowcaseSectionProps {
  onNavigate: (route: ActiveRoute) => void;
  onOpenPromos: () => void;
}

export const ExperienceShowcaseSection: React.FC<ExperienceShowcaseSectionProps> = ({
  onNavigate,
  onOpenPromos,
}) => {
  const [calcOpen, setCalcOpen] = useState(false);
  const [guests, setGuests] = useState(15);
  const [hours, setHours] = useState(4);

  // Cálculo estimado por convidado/hora para festa ou churrasco
  const beerCans = Math.ceil(guests * hours * 1.1);
  const spiritBottles = Math.max(1, Math.ceil(guests / 10));
  const softDrinkLiters = Math.ceil(guests * 0.6);
  const iceBags5kg = Math.max(1, Math.ceil(guests / 8));

  return (
    <section className="bg-white py-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Linha superior: 4 Cards de Destaque */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* 1. Super Ofertas */}
          <button
            type="button"
            onClick={onOpenPromos}
            className="group relative flex h-36 cursor-pointer flex-col items-center justify-center overflow-hidden border border-slate-200 bg-white p-4 text-center shadow-sm transition hover:-translate-y-0.5 hover:border-[#E61E43]"
          >
            <div
              className="pointer-events-none absolute inset-0 opacity-[0.05]"
              aria-hidden="true"
              style={{
                backgroundImage:
                  'repeating-linear-gradient(90deg, #0B1E3D 0, #0B1E3D 14px, transparent 14px, transparent 54px)',
              }}
            />
            <span className="relative z-10 bg-[#E61E43] px-3 py-0.5 font-display text-xl font-black uppercase text-white">
              Super
            </span>
            <span className="relative z-10 mt-1 bg-[#E61E43] px-3 py-0.5 font-display text-xl font-black uppercase text-white">
              Ofertas
            </span>
            <span className="relative z-10 mt-2 text-xs font-extrabold text-[#0B1E3D]">
              Ofertas imperdíveis
            </span>
          </button>

          {/* 2. Pedido Rápido */}
          <button
            type="button"
            onClick={() => onNavigate('/bebidas')}
            className="group relative flex h-36 cursor-pointer items-center overflow-hidden bg-[#E61E43] text-left text-white shadow-sm transition hover:-translate-y-0.5"
          >
            <img
              src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=800&q=80"
              alt=""
              loading="lazy"
              className="absolute right-0 top-0 h-full w-[62%] object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #E61E43 0%, #E61E43 38%, rgba(230,30,67,0.72) 56%, rgba(230,30,67,0) 82%)',
              }}
            />
            <div className="relative z-10 px-5">
              <h3 className="font-display text-xl font-black leading-tight text-white drop-shadow-sm">
                Pedido
                <br />
                Rápido
              </h3>
            </div>
          </button>

          {/* 3. Calculadora de Bebidas (Interativa) */}
          <button
            type="button"
            onClick={() => setCalcOpen(true)}
            className="group relative flex h-36 cursor-pointer items-center overflow-hidden bg-[#0B1E3D] text-left text-white shadow-sm transition hover:-translate-y-0.5"
          >
            <img
              src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80"
              alt=""
              loading="lazy"
              className="absolute right-0 top-0 h-full w-[62%] object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #0B1E3D 0%, #0B1E3D 38%, rgba(11,30,61,0.75) 56%, rgba(11,30,61,0) 84%)',
              }}
            />
            <div className="relative z-10 px-5">
              <h3 className="font-display text-xl font-black leading-tight text-white drop-shadow-sm">
                Calculadora
                <br />
                de Bebidas
              </h3>
            </div>
          </button>

          {/* 4. Drinks */}
          <button
            type="button"
            onClick={() => onNavigate('/bebidas')}
            className="group relative flex h-36 cursor-pointer items-center overflow-hidden bg-[#65A30D] text-left text-white shadow-sm transition hover:-translate-y-0.5"
          >
            <img
              src="https://images.unsplash.com/photo-1551538827-9c037cb4f32a?auto=format&fit=crop&w=800&q=80"
              alt=""
              loading="lazy"
              className="absolute right-0 top-0 h-full w-[62%] object-cover object-center transition-transform duration-500 group-hover:scale-105"
            />
            <div
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, #65A30D 0%, #65A30D 36%, rgba(101,163,13,0.72) 55%, rgba(101,163,13,0) 82%)',
              }}
            />
            <div className="relative z-10 px-5">
              <h3 className="font-display text-2xl font-black text-white drop-shadow-sm">
                Drinks
              </h3>
            </div>
          </button>
        </div>

        {/* Banner Largo Inferior: Peça GELANDO — Bebidas na caixa com muito gelo! */}
        <button
          type="button"
          onClick={() => onNavigate('/bebidas')}
          className="group mt-6 grid w-full cursor-pointer grid-cols-1 overflow-hidden border border-slate-200 text-left shadow-md transition hover:shadow-xl md:grid-cols-12"
        >
          {/* Esquerda Azul Escuro */}
          <div className="flex flex-col items-center justify-center bg-[#0B1E3D] px-6 py-7 text-center text-white md:col-span-3">
            <span className="font-brand text-sm font-bold uppercase tracking-[0.14em] text-white">
              Distribuidora
            </span>
            <span className="font-display text-2xl font-black uppercase tracking-wider text-[#38BDF8]">
              IMPERIAL
            </span>
            <span className="mt-1 text-xs font-extrabold uppercase tracking-[0.22em] text-white">
              GELANDO
            </span>
          </div>

          {/* Centro Imagem Real de Gelo */}
          <div className="relative h-44 overflow-hidden bg-sky-100 md:col-span-4 md:h-auto">
            <img
              src="/images/gelo.jpg"
              alt="Cubos de gelo cristalinos"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </div>

          {/* Direita Azul Gelo */}
          <div className="flex flex-col items-center justify-center bg-[#0284C7] px-6 py-7 text-center text-white md:col-span-5">
            <p className="font-display text-3xl font-black tracking-tight sm:text-4xl">
              Peça <span className="text-[#0B1E3D]">GELANDO</span>
            </p>
            <p className="mt-2 text-sm font-bold text-white sm:text-base">
              Bebidas na caixa com{' '}
              <span className="bg-[#0B1E3D] px-2.5 py-0.5 font-extrabold text-white">
                muito gelo!
              </span>
            </p>
          </div>
        </button>
      </div>

      {/* Modal da Calculadora de Bebidas */}
      {calcOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#061226]/75 p-4 backdrop-blur-sm animate-modal-backdrop"
          onClick={() => setCalcOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Calculadora de Bebidas"
        >
          <div
            className="w-full max-w-lg bg-white p-6 shadow-2xl animate-modal-content sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <div className="flex items-center gap-2.5">
                <Calculator className="h-5 w-5 text-[#E61E43]" />
                <h3 className="font-display text-xl font-black uppercase text-[#0B1E3D]">
                  Calculadora de Bebidas
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setCalcOpen(false)}
                className="cursor-pointer p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase text-[#0B1E3D]">
                  Convidados
                </label>
                <input
                  type="number"
                  min={2}
                  max={500}
                  value={guests}
                  onChange={(e) => setGuests(Math.max(1, Number(e.target.value)))}
                  className="w-full border border-slate-300 px-3.5 py-2.5 text-sm font-bold text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold uppercase text-[#0B1E3D]">
                  Duração (horas)
                </label>
                <input
                  type="number"
                  min={1}
                  max={24}
                  value={hours}
                  onChange={(e) => setHours(Math.max(1, Number(e.target.value)))}
                  className="w-full border border-slate-300 px-3.5 py-2.5 text-sm font-bold text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border border-slate-200 bg-slate-50 p-4 text-center">
              <div className="bg-white p-3 border border-slate-100">
                <p className="font-display text-2xl font-black text-[#E61E43]">{beerCans}</p>
                <p className="text-xs font-bold text-[#0B1E3D]">Latas de Cerveja (350ml)</p>
              </div>
              <div className="bg-white p-3 border border-slate-100">
                <p className="font-display text-2xl font-black text-[#0B1E3D]">{spiritBottles}</p>
                <p className="text-xs font-bold text-[#0B1E3D]">Garrafa(s) Destilado</p>
              </div>
              <div className="bg-white p-3 border border-slate-100">
                <p className="font-display text-2xl font-black text-[#0B1E3D]">
                  {softDrinkLiters}L
                </p>
                <p className="text-xs font-bold text-[#0B1E3D]">Refri / Água / Suco</p>
              </div>
              <div className="bg-white p-3 border border-slate-100">
                <p className="font-display text-2xl font-black text-[#0284C7]">{iceBags5kg}</p>
                <p className="text-xs font-bold text-[#0B1E3D]">Pacote(s) de Gelo 5kg</p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setCalcOpen(false);
                onNavigate('/bebidas');
              }}
              className="mt-6 w-full cursor-pointer bg-[#E61E43] py-3.5 text-xs font-extrabold uppercase tracking-widest text-white transition hover:bg-[#C81235]"
            >
              Ir para o Catálogo e Montar Pedido
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
