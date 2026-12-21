import React, { useState } from 'react';
import { Flame, Tag, Sparkles } from 'lucide-react';
import type { AgeStatus, Product } from '../types';
import { ProductCard } from './ProductCard';

interface OffersSectionProps {
  products: Product[];
  onOpenModal: (product: Product) => void;
  onAddToCart: (product: Product, qty?: number) => void;
  ageStatus: AgeStatus;
}

export const OffersSection: React.FC<OffersSectionProps> = ({
  products,
  onOpenModal,
  onAddToCart,
  ageStatus,
}) => {
  const [tab, setTab] = useState<'all' | 'combos' | 'weekly'>('all');

  const promoProducts = products.filter(
    (p) => p.isWeeklyDeal || p.isCombo || (p.originalPrice && p.originalPrice > p.price)
  );

  const visibleProducts = promoProducts.filter((p) => {
    if (tab === 'combos') return Boolean(p.isCombo);
    if (tab === 'weekly') return Boolean(p.isWeeklyDeal && !p.isCombo);
    return true;
  });

  return (
    <section
      id="ofertas"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-[#0B1E3D] to-[#091730] py-16 text-white sm:py-20"
    >
      {/* Subtle decorative glow */}
      <div className="pointer-events-none absolute -right-24 top-0 h-80 w-80 rounded-full bg-[#E61E43]/15 blur-3xl" />
      <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#E61E43] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg shadow-rose-900/40">
              <Flame className="h-3.5 w-3.5" />
              Ofertas da Semana & Combos
            </div>
            <h2 className="mt-3 font-display text-3xl font-black tracking-tight text-white sm:text-4xl">
              Preços Especiais para Abastecer Agora
            </h2>
            <p className="mt-2 max-w-xl text-sm text-blue-200/80 sm:text-base">
              Combos prontos para churrasco, esquenta e festas, além de descontos imperdíveis em
              rótulos selecionados. Use o cupom{' '}
              <span className="rounded bg-white/15 px-2 py-0.5 font-mono text-xs font-bold text-white">
                IMPERIAL10
              </span>{' '}
              no carrinho.
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="inline-flex self-start rounded-xl bg-white/10 p-1 backdrop-blur-sm md:self-auto">
            {[
              { id: 'all', label: 'Todas as Ofertas', icon: Sparkles },
              { id: 'combos', label: 'Combos', icon: Tag },
              { id: 'weekly', label: 'Ofertas da Semana', icon: Flame },
            ].map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id as 'all' | 'combos' | 'weekly')}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'bg-[#E61E43] text-white shadow'
                      : 'text-blue-100 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleProducts.slice(0, 8).map((product) => (
            <ProductCard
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
