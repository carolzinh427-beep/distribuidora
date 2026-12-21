import React, { useState } from 'react';
import { ShoppingCart, Snowflake, Plus, Lock, Eye, Check } from 'lucide-react';
import type { Product } from '../types';
import { formatCurrency, getDiscountPercent } from '../utils/format';

interface ProductCardProps {
  product: Product;
  onOpenModal: (product: Product) => void;
  onAddToCart: (product: Product, qty?: number) => void;
  isRestricted: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onOpenModal,
  onAddToCart,
  isRestricted,
}) => {
  const [imgError, setImgError] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const discount = getDiscountPercent(product.price, product.originalPrice);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isRestricted || !product.inStock) return;
    onAddToCart(product, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article
      onClick={() => onOpenModal(product)}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0B1E3D]/25 hover:shadow-xl hover:shadow-[#0B1E3D]/10"
    >
      {/* Image Area */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1E3D] to-[#1D3D72] p-4 text-center text-white">
            <span className="font-display text-lg font-extrabold">{product.name}</span>
            <span className="mt-1 text-xs text-blue-200">{product.volume}</span>
          </div>
        )}

        {/* Top Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.badge && (
            <span className="rounded-lg bg-[#E61E43] px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-md">
              {product.badge}
            </span>
          )}
          {discount && !product.badge?.includes('%') && (
            <span className="rounded-lg bg-[#0B1E3D] px-2 py-1 text-[10px] font-extrabold text-white shadow-md">
              -{discount}%
            </span>
          )}
        </div>

        {/* Right Indicators */}
        <div className="absolute right-3 top-3 flex flex-col items-end gap-1.5">
          {product.chilled && (
            <span
              className="inline-flex items-center gap-1 rounded-full bg-sky-500/90 px-2 py-0.5 text-[10px] font-bold text-white backdrop-blur-sm shadow"
              title="Entregue gelada"
            >
              <Snowflake className="h-3 w-3" />
              Gelada
            </span>
          )}
          {product.isAlcoholic && (
            <span className="rounded-full bg-[#061226]/80 px-2 py-0.5 text-[10px] font-bold text-amber-300 backdrop-blur-sm">
              +18
            </span>
          )}
        </div>

        {/* Hover Details Overlay */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-center bg-gradient-to-t from-[#061226]/75 via-[#061226]/20 to-transparent p-3 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#0B1E3D] shadow">
            <Eye className="h-3.5 w-3.5 text-[#E61E43]" />
            Ver detalhes completos
          </span>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex flex-1 flex-col p-4">
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <span className="inline-block rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-600">
            {product.volume}
          </span>
          {product.abv && (
            <span className="text-[11px] font-medium text-slate-400">Teor {product.abv}</span>
          )}
        </div>

        <h3 className="font-display text-base font-bold leading-snug text-[#0B1E3D] line-clamp-2 group-hover:text-[#E61E43] transition-colors">
          {product.name}
        </h3>

        <p className="mt-1.5 text-xs leading-relaxed text-slate-500 line-clamp-2">
          {product.shortDescription}
        </p>

        {/* Price & Action */}
        <div className="mt-auto pt-4">
          <div className="mb-3 flex items-baseline gap-2">
            <span className="font-display text-xl font-extrabold text-[#0B1E3D]">
              {formatCurrency(product.price)}
            </span>
            {product.originalPrice && product.originalPrice > product.price && (
              <span className="text-xs font-medium text-slate-400 line-through">
                {formatCurrency(product.originalPrice)}
              </span>
            )}
          </div>

          {!product.inStock ? (
            <button
              type="button"
              disabled
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-200 px-4 py-2.5 text-xs font-bold text-slate-500 cursor-not-allowed"
            >
              Indisponível no momento
            </button>
          ) : isRestricted ? (
            <button
              type="button"
              disabled
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-xs font-bold text-slate-500 cursor-not-allowed"
            >
              <Lock className="h-3.5 w-3.5" />
              Restrito para +18
            </button>
          ) : (
            <button
              type="button"
              onClick={handleQuickAdd}
              className={`flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-extrabold uppercase tracking-wide text-white shadow-sm transition-all active:scale-[0.97] ${
                justAdded
                  ? 'bg-emerald-600 hover:bg-emerald-600'
                  : 'bg-[#E61E43] hover:bg-[#C81235] shadow-rose-600/20'
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-4 w-4" />
                  Adicionado!
                </>
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4" />
                  Adicionar ao carrinho
                  <Plus className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
