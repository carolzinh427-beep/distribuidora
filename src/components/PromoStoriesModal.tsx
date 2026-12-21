import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ActiveRoute, PromoSlide } from '../types';

interface PromoStoriesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (route: ActiveRoute) => void;
}

const ADMIN_PROMO_SLIDES_KEY = 'imperial_admin_promo_slides';

const DEFAULT_PROMO_SLIDES: PromoSlide[] = [
  {
    id: 'slide-ofertas',
    title: 'Ofertas da Semana',
    highlight: 'ATÉ 18% OFF + CUPOM IMPERIAL10',
    subtitle: 'Cervejas geladas, destilados selecionados e combos prontos para o fim de semana.',
    ctaLabel: 'Ver mais',
    ctaRoute: '/bebidas',
    couponCode: 'IMPERIAL10',
  },
  {
    id: 'slide-frete',
    title: 'Frete Grátis & Recorrência',
    highlight: 'FRETE GRÁTIS ACIMA DE R$ 180,00',
    subtitle: 'Ou ative o Imperial Recorrente e ganhe frete grátis a partir da 2ª entrega acima de R$ 100,00.',
    ctaLabel: 'Conhecer Recorrente',
    ctaRoute: '/recorrente',
  },
  {
    id: 'slide-combos',
    title: 'Combos Imperiais',
    highlight: 'VODKA, GIN & CHURRASCO COM DESCONTO',
    subtitle: 'Combos completos com bebidas e gelo filtrado para economizar sem perder qualidade.',
    ctaLabel: 'Ver Combos',
    ctaRoute: '/bebidas',
  },
];

function loadPromoSlides(): PromoSlide[] {
  try {
    const raw = localStorage.getItem(ADMIN_PROMO_SLIDES_KEY);
    if (!raw) return DEFAULT_PROMO_SLIDES;
    const parsed = JSON.parse(raw) as PromoSlide[];
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_PROMO_SLIDES;
  } catch {
    return DEFAULT_PROMO_SLIDES;
  }
}

export const PromoStoriesModal: React.FC<PromoStoriesModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [slides, setSlides] = useState<PromoSlide[]>(DEFAULT_PROMO_SLIDES);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    setSlides(loadPromoSlides());
    setCurrentIndex(0);
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setCurrentIndex((prev) => (prev + 1) % loadPromoSlides().length);
      }
      if (e.key === 'ArrowLeft') {
        const len = loadPromoSlides().length;
        setCurrentIndex((prev) => (prev - 1 + len) % len);
      }
    };
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  // Troca automática a cada 5 segundos
  useEffect(() => {
    if (!isOpen || slides.length <= 1) return;
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isOpen, slides.length]);

  if (!isOpen || slides.length === 0) return null;

  const slide = slides[currentIndex] || slides[0];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handleCta = () => {
    onClose();
    onNavigate(slide.ctaRoute);
  };

  return (
    <div
      className="fixed inset-0 z-[95] flex flex-col items-center justify-center bg-[#061226]/65 p-4 backdrop-blur-md animate-modal-backdrop sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Promoções em destaque"
    >
      <div
        className="relative w-full max-w-5xl animate-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botão Fechar */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar promoções"
          className="absolute -top-11 right-0 flex h-9 w-9 cursor-pointer items-center justify-center bg-white text-[#0B1E3D] shadow-md transition hover:bg-[#E61E43] hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Banner Centralizado */}
        <div className="relative overflow-hidden border border-slate-200 bg-white shadow-2xl">
          {/* Barrinhas superiores de progresso (estilo stories) */}
          <div className="absolute left-4 right-4 top-3 z-20 flex gap-2">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                aria-label={`Ir para promoção ${idx + 1}`}
                className="h-1 flex-1 cursor-pointer bg-slate-300/80 transition"
              >
                <span
                  className={`block h-full transition-all duration-300 ${
                    idx === currentIndex
                      ? 'w-full bg-[#E61E43]'
                      : idx < currentIndex
                        ? 'w-full bg-[#0B1E3D]'
                        : 'w-0'
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Conteúdo do Slide (imagem pronta do admin OU layout editorial limpo com marca d'água de garrafas) */}
          {slide.imageUrl ? (
            <div className="relative min-h-[260px] sm:min-h-[340px]">
              <img
                src={slide.imageUrl}
                alt={slide.title}
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <div className="relative flex min-h-[270px] flex-col items-center justify-center px-12 py-14 text-center sm:min-h-[340px] sm:px-20">
              {/* Marca d'água sutil de garrafas ao fundo */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.04]"
                aria-hidden="true"
                style={{
                  backgroundImage:
                    'repeating-linear-gradient(90deg, #0B1E3D 0, #0B1E3D 18px, transparent 18px, transparent 90px)',
                }}
              />

              <div className="relative z-10 flex flex-col items-center">
                <span className="bg-[#E61E43] px-5 py-2 font-display text-xl font-black uppercase tracking-wide text-white sm:text-3xl">
                  {slide.title}
                </span>

                <p className="mt-5 bg-[#0B1E3D] px-4 py-1.5 font-display text-sm font-extrabold uppercase tracking-wider text-white sm:text-lg">
                  {slide.highlight}
                </p>

                <p className="mt-4 max-w-2xl text-sm font-medium leading-relaxed text-slate-700 sm:text-base">
                  {slide.subtitle}
                </p>

                {slide.couponCode && (
                  <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[#E61E43]">
                    Cupom: <span className="font-mono text-sm font-black">{slide.couponCode}</span>
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Setas Laterais < e > */}
          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Promoção anterior"
                className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center border border-[#E61E43] bg-white/95 text-[#0B1E3D] shadow transition hover:bg-[#E61E43] hover:text-white"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Próxima promoção"
                className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center border border-[#E61E43] bg-white/95 text-[#0B1E3D] shadow transition hover:bg-[#E61E43] hover:text-white"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}
        </div>

        {/* Botão Ver mais > centralizado abaixo do banner */}
        <div className="mt-4 flex justify-center">
          <button
            type="button"
            onClick={handleCta}
            className="inline-flex cursor-pointer items-center gap-1.5 bg-white/95 px-6 py-2.5 text-xs font-extrabold uppercase tracking-wider text-[#0B1E3D] shadow-lg transition hover:bg-[#E61E43] hover:text-white"
          >
            {slide.ctaLabel}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
