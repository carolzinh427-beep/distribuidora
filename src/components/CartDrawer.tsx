import React, { useState } from 'react';
import {
  X,
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  ChevronDown,
  ChevronUp,
  ArrowRight,
} from 'lucide-react';
import type { CartItem, Coupon } from '../types';
import { STORE_INFO } from '../data/catalog';
import { formatCurrency } from '../utils/format';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  appliedCoupon: Coupon | null;
  onApplyCoupon: (code: string) => { ok: boolean; message: string };
  onRemoveCoupon: () => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  onProceedToCheckout,
}) => {
  const [couponTabOpen, setCouponTabOpen] = useState(false);
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  let discount = 0;
  if (appliedCoupon) {
    if (!appliedCoupon.minSubtotal || subtotal >= appliedCoupon.minSubtotal) {
      if (appliedCoupon.type === 'percent') {
        discount = (subtotal * appliedCoupon.value) / 100;
      } else if (appliedCoupon.type === 'fixed') {
        discount = Math.min(subtotal, appliedCoupon.value);
      }
    }
  }

  const freeShippingByCoupon =
    appliedCoupon?.type === 'free_shipping' &&
    (!appliedCoupon.minSubtotal || subtotal >= appliedCoupon.minSubtotal);
  const freeShippingByTotal = subtotal >= STORE_INFO.freeShippingThreshold;
  const deliveryFee =
    items.length === 0 || freeShippingByCoupon || freeShippingByTotal ? 0 : STORE_INFO.deliveryFee;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  const missingForFreeShipping = Math.max(0, STORE_INFO.freeShippingThreshold - subtotal);
  const progressPercent = Math.min(100, (subtotal / STORE_INFO.freeShippingThreshold) * 100);

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const res = onApplyCoupon(couponInput.trim());
    setCouponFeedback(res);
    if (res.ok) setCouponInput('');
  };

  return (
    <div
      className="fixed inset-0 z-[85] flex justify-end bg-[#061226]/70 backdrop-blur-sm animate-modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho de compras"
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl animate-drawer-right"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabeçalho */}
        <div className="flex items-center justify-between bg-[#0B1E3D] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="h-5 w-5 text-[#E61E43]" />
            <h2 className="font-display text-lg font-extrabold">Carrinho</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full p-1.5 text-blue-200 transition hover:bg-white/15 hover:text-white"
            aria-label="Fechar carrinho"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Barra de Frete Grátis acima de R$ 180 */}
        {items.length > 0 && (
          <div className="border-b border-slate-100 bg-white px-5 py-3">
            <p className="text-xs font-semibold text-slate-600">
              {deliveryFee === 0 ? (
                <span className="font-bold text-emerald-700">
                  Frete grátis acima de R$ {STORE_INFO.freeShippingThreshold},00 liberado
                </span>
              ) : (
                <>
                  Faltam{' '}
                  <strong className="text-[#0B1E3D]">
                    {formatCurrency(missingForFreeShipping)}
                  </strong>{' '}
                  para frete grátis
                </>
              )}
            </p>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  deliveryFee === 0 ? 'bg-emerald-500' : 'bg-[#E61E43]'
                }`}
                style={{ width: `${deliveryFee === 0 ? 100 : progressPercent}%` }}
              />
            </div>
          </div>
        )}

        {/* Itens */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <ShoppingCart className="h-10 w-10 text-slate-300" />
              <p className="mt-4 font-display text-lg font-bold text-[#0B1E3D]">
                Seu carrinho está vazio
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 cursor-pointer rounded-xl bg-[#E61E43] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#C81235]"
              >
                Ver Bebidas
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-3.5 rounded-2xl border border-slate-200 bg-white p-3"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover bg-slate-50"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-sm font-bold leading-snug text-[#0B1E3D] line-clamp-2">
                          {product.name}
                        </h4>
                        <span className="text-[11px] font-medium text-slate-400">
                          {product.volume}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(product.id)}
                        className="cursor-pointer rounded-lg p-1 text-slate-400 transition hover:bg-rose-50 hover:text-[#E61E43]"
                        aria-label={`Remover ${product.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <div className="flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md bg-white text-[#0B1E3D] hover:bg-slate-100"
                          aria-label="Diminuir quantidade"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-extrabold text-[#0B1E3D]">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-md bg-white text-[#0B1E3D] hover:bg-slate-100"
                          aria-label="Aumentar quantidade"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="font-display text-sm font-extrabold text-[#E61E43]">
                        {formatCurrency(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Rodapé do Carrinho: Aba de Cupom + Totais + Continuar para PIX */}
        {items.length > 0 && (
          <div className="border-t border-slate-200 bg-white p-5">
            {/* Aba de Cupom (integrável com o futuro painel admin) */}
            <div className="mb-4 rounded-2xl border border-slate-200">
              <button
                type="button"
                onClick={() => setCouponTabOpen((v) => !v)}
                className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-xs font-bold text-[#0B1E3D]"
              >
                <span>
                  {appliedCoupon ? `Cupom aplicado: ${appliedCoupon.code}` : 'Cupom de desconto'}
                </span>
                {couponTabOpen ? (
                  <ChevronUp className="h-4 w-4 text-slate-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                )}
              </button>

              {couponTabOpen && (
                <div className="border-t border-slate-100 px-4 py-3">
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-emerald-700">
                        {appliedCoupon.code} — {appliedCoupon.description}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          onRemoveCoupon();
                          setCouponFeedback(null);
                        }}
                        className="cursor-pointer font-bold text-[#E61E43] hover:underline"
                      >
                        Remover
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleCouponSubmit} className="space-y-2">
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={couponInput}
                          onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                          placeholder="Digite seu cupom"
                          className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold uppercase text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                        />
                        <button
                          type="submit"
                          className="cursor-pointer rounded-xl bg-[#0B1E3D] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#132C56]"
                        >
                          Aplicar
                        </button>
                      </div>
                      {couponFeedback && (
                        <p
                          className={`text-[11px] font-semibold ${
                            couponFeedback.ok ? 'text-emerald-700' : 'text-[#E61E43]'
                          }`}
                        >
                          {couponFeedback.message}
                        </p>
                      )}
                    </form>
                  )}
                </div>
              )}
            </div>

            {/* Resumo de Valores */}
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold text-[#0B1E3D]">{formatCurrency(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Desconto</span>
                  <span className="font-bold">- {formatCurrency(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Entrega</span>
                <span className="font-semibold text-[#0B1E3D]">
                  {deliveryFee === 0 ? 'Grátis' : formatCurrency(deliveryFee)}
                </span>
              </div>
              <div className="flex items-baseline justify-between border-t border-slate-200 pt-2.5">
                <span className="font-display text-base font-extrabold text-[#0B1E3D]">Total</span>
                <span className="font-display text-2xl font-black text-[#E61E43]">
                  {formatCurrency(total)}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E61E43] px-5 py-4 text-sm font-extrabold uppercase tracking-wider text-white shadow-lg shadow-rose-600/25 transition hover:bg-[#C81235] active:scale-[0.98]"
            >
              CONTINUAR
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
