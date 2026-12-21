import React, { useEffect, useState } from 'react';
import { X, Minus, Plus, ShoppingCart, Lock } from 'lucide-react';
import type { Product } from '../types';
import { formatCurrency } from '../utils/format';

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
        {/* Fechar */}
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#0B1E3D] shadow-md transition hover:bg-[#E61E43] hover:text-white"
          aria-label="Fechar detalhes do produto"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Foto ampliada 100% limpa, sem etiquetas */}
        <div className="relative flex w-full shrink-0 items-center justify-center bg-slate-50 lg:w-[44%]">
          <div className="h-64 w-full sm:h-80 lg:h-full">
            {!imgError ? (
              <img
                src={product.image}
                alt={product.name}
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-center bg-[#0B1E3D] p-6 text-center text-white">
                <span className="font-display text-2xl font-extrabold">{product.name}</span>
              </div>
            )}
          </div>
        </div>

        {/* Informações detalhadas dentro do modal */}
        <div className="flex flex-1 flex-col overflow-y-auto p-5 sm:p-7">
          <div className="pr-8">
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

          {/* Ficha técnica dentro da descrição */}
          <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl border border-slate-200/80 bg-slate-50 p-4 text-xs">
            <div>
              <p className="font-semibold text-slate-400">Origem</p>
              <p className="mt-0.5 font-bold text-[#0B1E3D]">{product.origin}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-400">Fabricante</p>
              <p className="mt-0.5 font-bold text-[#0B1E3D]">{product.manufacturer}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-400">Volume</p>
              <p className="mt-0.5 font-bold text-[#0B1E3D]">{product.volume}</p>
            </div>
            <div>
              <p className="font-semibold text-slate-400">Teor Alcoólico</p>
              <p className="mt-0.5 font-bold text-[#0B1E3D]">
                {product.abv ? product.abv : 'Não alcoólico (0,0%)'}
              </p>
            </div>
            {product.chilled && (
              <div className="col-span-2 border-t border-slate-200/70 pt-2">
                <p className="font-semibold text-slate-400">Temperatura</p>
                <p className="mt-0.5 font-bold text-[#0B1E3D]">Disponível gelada para entrega</p>
              </div>
            )}
          </div>

          {/* Características e perfil de sabor */}
          <div className="mt-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B1E3D]">
              Características e Perfil de Sabor
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {product.flavorProfile.join(' • ')}
            </p>
          </div>

          {/* Sugestões de consumo */}
          <div className="mt-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B1E3D]">
              Sugestões de Consumo
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
              {product.servingSuggestions}
            </p>
          </div>

          {/* Preço + Quantidade + Adicionar ao Carrinho */}
          <div className="mt-6 border-t border-slate-200 pt-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-3xl font-black text-[#E61E43]">
                    {formatCurrency(product.price)}
                  </span>
                  {product.originalPrice && product.originalPrice > product.price && (
                    <span className="text-sm font-medium text-slate-400 line-through">
                      {formatCurrency(product.originalPrice)}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-white text-[#0B1E3D] shadow-xs transition hover:bg-slate-100"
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
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg bg-white text-[#0B1E3D] shadow-xs transition hover:bg-slate-100"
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
                  className="flex w-full items-center justify-center rounded-xl bg-slate-200 py-4 text-sm font-bold text-slate-500 cursor-not-allowed"
                >
                  Produto indisponível
                </button>
              ) : isRestricted ? (
                <div className="flex items-center justify-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3.5 text-xs font-bold text-amber-900">
                  <Lock className="h-4 w-4 text-amber-600" />
                  Venda proibida para menores de 18 anos.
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
