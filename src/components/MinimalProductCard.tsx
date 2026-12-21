import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus, Check } from 'lucide-react';
import type { Product } from '../types';
import { formatCurrency } from '../utils/format';

interface MinimalProductCardProps {
  product: Product;
  onOpenModal: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  isRestricted?: boolean;
  fullWidth?: boolean;
}

export const MinimalProductCard: React.FC<MinimalProductCardProps> = ({
  product,
  onOpenModal,
  onAddToCart,
  isRestricted = false,
  fullWidth = false,
}) => {
  const [imgError, setImgError] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isRestricted || !product.inStock) return;
    onAddToCart(product, quantity);
    setJustAdded(true);
    setTimeout(() => {
      setJustAdded(false);
      setQuantity(1);
    }, 1100);
  };

  return (
    <article
      onClick={() => onOpenModal(product)}
      className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-[#E61E43]/50 hover:shadow-xl hover:shadow-[#0B1E3D]/10 ${
        fullWidth ? 'w-full' : 'w-[240px] shrink-0 sm:w-[260px]'
      }`}
    >
      {/* Imagem limpa sem nenhum selo ou tag */}
      <div className="aspect-[4/3] w-full overflow-hidden bg-slate-50">
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#0B1E3D] p-4 text-center text-white">
            <span className="font-display text-sm font-bold">{product.name}</span>
          </div>
        )}
      </div>

      {/* Apenas título, valor, quantidade e ícone de carrinho */}
      <div className="flex flex-1 flex-col justify-between p-4">
        <h3 className="font-display text-base font-bold leading-snug text-[#0B1E3D] line-clamp-2 transition-colors group-hover:text-[#E61E43]">
          {product.name}
        </h3>

        <div className="mt-3 flex items-baseline gap-2">
          <span className="font-display text-lg font-extrabold text-[#E61E43]">
            {formatCurrency(product.price)}
          </span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="text-xs font-medium text-slate-400 line-through">
              {formatCurrency(product.originalPrice)}
            </span>
          )}
        </div>

        <div
          className="mt-4 flex items-center justify-between gap-2"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5">
            <button
              type="button"
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white text-[#0B1E3D] transition hover:bg-slate-100"
              aria-label="Diminuir quantidade"
            >
              <Minus className="h-3.5 w-3.5" />
            </button>
            <span className="w-8 text-center text-xs font-extrabold text-[#0B1E3D]">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => setQuantity((q) => q + 1)}
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg bg-white text-[#0B1E3D] transition hover:bg-slate-100"
              aria-label="Aumentar quantidade"
            >
              <Plus className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            disabled={isRestricted || !product.inStock}
            aria-label={`Adicionar ${quantity} unidade(s) de ${product.name} ao carrinho`}
            className={`flex h-9 w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl text-white shadow-sm transition-all active:scale-95 disabled:cursor-not-allowed disabled:bg-slate-300 ${
              justAdded ? 'bg-emerald-600' : 'bg-[#E61E43] hover:bg-[#C81235]'
            }`}
          >
            {justAdded ? (
              <Check className="h-4 w-4" />
            ) : (
              <ShoppingCart className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
