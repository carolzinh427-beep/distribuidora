import React, { useEffect, useState } from 'react';
import {
  X,
  Minus,
  Plus,
  ShoppingCart,
  MapPin,
  Factory,
  Wine,
  Sparkles,
  Utensils,
  Snowflake,
  ShieldAlert,
  Lock,
  Package,
} from 'lucide-react';
import type { Product } from '../types';
import { formatCurrency, getDiscountPercent } from '../utils/format';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  isRestricted: boolean;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
  isRestricted,
}) => {
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setQuantity(1);
    setImgError(false);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose]);

  if (!product) return null;

  const discount = getDiscountPercent(product.price, product.originalPrice);
  const totalPrice = product.price * quantity;

  const handleConfirmAdd = () => {
    if (isRestricted || !product.inStock) return;
    onAddToCart(product, quantity);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center bg-[#061226]/80 p-3 sm:p-6 backdrop-blur-sm animate-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-slate-200 animate-modal-content lg:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#0B1E3D] shadow-md backdrop-blur-sm transition hover:bg-[#E61E43] hover:text-white"
          aria-label="Fechar detalhes do produto"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left: Enlarged Product Photo */}
        <div className="relative flex w-full shrink-0 items-center justify-center bg-slate-100 lg:w-[44%]">
          <div className="relative h-64 w-full sm:h-80 lg:h-full">
            {!imgError ? (
              <img
                src={product.image}
                alt={product.name}
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0B1E3D] to-[#1D3D72] p-6 text-center text-white">
                <span className="font-display text-2xl font-extrabold">{product.name}</span>
                <span className="mt-2 text-sm text-blue-200">{product.volume}</span>
              </div>
            )}

            {/* Badges on Image */}
            <div className="absolute left-4 top-4 flex flex-wrap gap-2">
              {product.badge && (
                <span className="rounded-lg bg-[#E61E43] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg">
                  {product.badge}
                </span>
              )}
              {discount && (
                <span className="rounded-lg bg-[#0B1E3D] px-2.5 py-1 text-xs font-extrabold text-white shadow-lg">
                  -{discount}% OFF
                </span>
              )}
              {product.chilled && (
                <span className="inline-flex items-center gap-1 rounded-lg bg-sky-500/95 px-2.5 py-1 text-xs font-bold text-white shadow">
                  <Snowflake className="h-3.5 w-3.5" />
                  Entrega Gelada
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Right: Detailed Product Information */}
        <div className="flex flex-1 flex-col overflow-y-auto p-5 sm:p-7">
          <div className="pr-8">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#0B1E3D]/10 px-3 py-0.5 text-xs font-bold uppercase tracking-wider text-[#0B1E3D]">
                {product.category.replace('-', ' & ')}
              </span>
              {product.isAlcoholic && (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-900">
                  <ShieldAlert className="h-3.5 w-3.5 text-amber-600" />
                  Venda proibida -18
                </span>
              )}
            </div>

            <h2
              id="product-modal-title"
              className="font-display text-2xl font-extrabold leading-tight text-[#0B1E3D] sm:text-3xl"
            >
              {product.name}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {product.fullDescription}
            </p>
          </div>

          {/* Technical Specs Grid */}
          <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-4">
            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E61E43]" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Origem
                </p>
                <p className="text-xs font-bold text-[#0B1E3D]">{product.origin}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Factory className="mt-0.5 h-4 w-4 shrink-0 text-[#E61E43]" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Fabricante
                </p>
                <p className="text-xs font-bold text-[#0B1E3D]">{product.manufacturer}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Package className="mt-0.5 h-4 w-4 shrink-0 text-[#E61E43]" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Volume
                </p>
                <p className="text-xs font-bold text-[#0B1E3D]">{product.volume}</p>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Wine className="mt-0.5 h-4 w-4 shrink-0 text-[#E61E43]" />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                  Teor Alcoólico
                </p>
                <p className="text-xs font-bold text-[#0B1E3D]">
                  {product.abv ? product.abv : 'Não alcoólico (0,0%)'}
                </p>
              </div>
            </div>
          </div>

          {/* Flavor Profile */}
          <div className="mt-5">
            <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B1E3D]">
              <Sparkles className="h-4 w-4 text-[#E61E43]" />
              Características e Perfil de Sabor
            </h3>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.flavorProfile.map((note) => (
                <span
                  key={note}
                  className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700"
                >
                  {note}
                </span>
              ))}
            </div>
          </div>

          {/* Serving Suggestions */}
          <div className="mt-5 rounded-2xl border border-blue-100 bg-blue-50/50 p-4">
            <h3 className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#0B1E3D]">
              <Utensils className="h-4 w-4 text-[#E61E43]" />
              Sugestões de Consumo
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
              {product.servingSuggestions}
            </p>
          </div>

          {/* Price + Quantity + CTA */}
          <div className="mt-6 border-t border-slate-200 pt-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Preço unitário
                </p>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-3xl font-black text-[#0B1E3D]">
                    {formatCurrency(product.price)}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-sm font-medium text-slate-400 line-through">
                      {formatCurrency(product.originalPrice)}
                    </span>
                  )}
                </div>
              </div>

              {/* Quantity Stepper */}
              <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-white text-[#0B1E3D] shadow-sm transition hover:bg-slate-100"
                  aria-label="Diminuir quantidade"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center font-display text-base font-extrabold text-[#0B1E3D]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-white text-[#0B1E3D] shadow-sm transition hover:bg-slate-100"
                  aria-label="Aumentar quantidade"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-4">
              {!product.inStock ? (
                <button
                  type="button"
                  disabled
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-slate-200 py-4 text-sm font-bold text-slate-500 cursor-not-allowed"
                >
                  Produto temporariamente indisponível
                </button>
              ) : isRestricted ? (
                <div className="flex items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3.5 text-xs font-bold text-amber-900">
                  <Lock className="h-4 w-4 text-amber-600" />
                  Bebida alcoólica bloqueada: confirme ter 18 anos ou mais para comprar.
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handleConfirmAdd}
                  className="flex w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-[#E61E43] px-6 py-4 text-sm font-extrabold uppercase tracking-wide text-white shadow-lg shadow-rose-600/25 transition-all hover:bg-[#C81235] active:scale-[0.98]"
                >
                  <ShoppingCart className="h-5 w-5" />
                  ADICIONAR AO CARRINHO • {formatCurrency(totalPrice)}
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
