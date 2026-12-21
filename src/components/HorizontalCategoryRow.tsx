import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { AgeStatus, Product } from '../types';
import { MinimalProductCard } from './MinimalProductCard';

interface HorizontalCategoryRowProps {
  id: string;
  title: string;
  products: Product[];
  onOpenModal: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  ageStatus: AgeStatus;
}

export const HorizontalCategoryRow: React.FC<HorizontalCategoryRowProps> = ({
  id,
  title,
  products,
  onOpenModal,
  onAddToCart,
  ageStatus,
}) => {
  const trackRef = useRef<HTMLDivElement>(null);

  if (products.length === 0) return null;

  const scrollByAmount = (direction: 'left' | 'right') => {
    const el = trackRef.current;
    if (!el) return;
    const distance = Math.max(280, el.clientWidth * 0.72);
    el.scrollBy({
      left: direction === 'right' ? distance : -distance,
      behavior: 'smooth',
    });
  };

  return (
    <section id={id} className="scroll-mt-28 bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-black tracking-tight text-[#0B1E3D] sm:text-3xl">
            {title}
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByAmount('left')}
              aria-label={`Ver itens anteriores de ${title}`}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B1E3D] shadow-xs transition hover:border-[#E61E43] hover:bg-[#E61E43] hover:text-white"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => scrollByAmount('right')}
              aria-label={`Passar para o lado em ${title}`}
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-[#0B1E3D] shadow-xs transition hover:border-[#E61E43] hover:bg-[#E61E43] hover:text-white"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          ref={trackRef}
          className="flex gap-5 overflow-x-auto pb-3 scroll-smooth no-scrollbar"
        >
          {products.map((product) => (
            <MinimalProductCard
              key={product.id}
              product={product}
              onOpenModal={onOpenModal}
              onAddToCart={onAddToCart}
              isRestricted={ageStatus === 'underage' && product.isAlcoholic}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
