import React, { useState } from 'react';
import {
  X,
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  Tag,
  ArrowRight,
  Truck,
  CheckCircle2,
  AlertCircle,
  ShieldAlert,
} from 'lucide-react';
import type { CartItem, Coupon } from '../types';
import { AVAILABLE_COUPONS, STORE_INFO } from '../data/catalog';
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
  const [couponInput, setCouponInput] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<{ ok: boolean; message: string } | null>(
    null
  );

  if (!isOpen) return null;

  const subtotal = items.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const hasAlcohol = items.some((i) => i.product.isAlcoholic);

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
  const deliveryFee = items.length === 0 || freeShippingByCoupon || freeShippingByTotal ? 0 : STORE_INFO.deliveryFee;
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
        {/* Header */}
        <div className="flex items-center justify-between bg-[#0B1E3D] px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <ShoppingCart className="h-5 w-5 text-[#F43F5E]" />
            <h2 className="font-display text-lg font-extrabold">Seu Carrinho</h2>
            <span className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-bold">
              {items.reduce((sum, i) => sum + i.quantity, 0)} itens
            </span>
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

        {/* Free Shipping Progress */}
        {items.length > 0 && (
          <div className="border-b border-slate-100 bg-slate-50 px-5 py-3">
            <div className="flex items-center justify-between text-xs font-semibold">
              {deliveryFee === 0 ? (
                <span className="inline-flex items-center gap-1.5 text-emerald-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  Frete Grátis liberado para este pedido!
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-slate-600">
                  <Truck className="h-4 w-4 text-[#E61E43]" />
                  Faltam <strong className="text-[#0B1E3D]">{formatCurrency(missingForFreeShipping)}</strong> para Frete Grátis
                </span>
              )}
            </div>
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

        {/* Items List */}
        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                <ShoppingCart className="h-8 w-8" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-[#0B1E3D]">
                Seu carrinho está vazio
              </h3>
              <p className="mt-1.5 max-w-xs text-xs text-slate-500">
                Explore nosso catálogo de cervejas geladas, destilados, vinhos e combos especiais!
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 cursor-pointer rounded-xl bg-[#E61E43] px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-white transition hover:bg-[#C81235]"
              >
                Explorar Bebidas
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {items.map(({ product, quantity }) => (
                <div
                  key={product.id}
                  className="flex gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-xs"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover bg-slate-100"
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

                      <span className="font-display text-sm font-extrabold text-[#0B1E3D]">
                        {formatCurrency(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {hasAlcohol && (
                <div className="flex items-start gap-2 rounded-xl border border-amber-200 bg-amber-50 p-3 text-[11px] text-amber-900">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <span>
                    Este pedido contém bebidas alcoólicas. A validação de maioridade (+18) será
                    exigida no checkout e na entrega.
                  </span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer: Coupon + Summary + Checkout CTA */}
        {items.length > 0 && (
          <div className="border-t border-slate-200 bg-slate-50 p-5">
            {/* Coupon Input */}
            <form onSubmit={handleCouponSubmit} className="mb-3">
              <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#0B1E3D]">
                <Tag className="h-3.5 w-3.5 text-[#E61E43]" />
                Cupom de Desconto
              </label>
              {appliedCoupon ? (
                <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs">
                  <span className="font-bold text-emerald-800">
                    {appliedCoupon.code} — {appliedCoupon.description}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      onRemoveCoupon();
                      setCouponFeedback(null);
                    }}
                    className="cursor-pointer font-bold text-rose-600 hover:underline"
                  >
                    Remover
                  </button>
                </div>
              ) : (
                <>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                      placeholder="Ex: IMPERIAL10"
                      className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold uppercase text-[#0B1E3D] placeholder:text-slate-400 focus:border-[#0B1E3D] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="cursor-pointer rounded-xl bg-[#0B1E3D] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#132C56]"
                    >
                      Aplicar
                    </button>
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {AVAILABLE_COUPONS.map((c) => (
                      <button
                        key={c.code}
                        type="button"
                        onClick={() => {
                          const res = onApplyCoupon(c.code);
                          setCouponFeedback(res);
                        }}
                        className="cursor-pointer rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-bold text-slate-600 hover:border-[#E61E43] hover:text-[#E61E43]"
                      >
                        {c.code}
                      </button>
                    ))}
                  </div>
                </>
              )}

              {couponFeedback && !appliedCoupon && (
                <p
                  className={`mt-1.5 flex items-center gap-1 text-[11px] font-semibold ${
                    couponFeedback.ok ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  <AlertCircle className="h-3.5 w-3.5" />
                  {couponFeedback.message}
                </p>
              )}
            </form>

            {/* Totals */}
            <div className="space-y-1.5 border-t border-slate-200 pt-3 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-semibold text-[#0B1E3D]">{formatCurrency(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Desconto ({appliedCoupon?.code})</span>
                  <span className="font-bold">- {formatCurrency(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-600">
                <span>Entrega</span>
                <span className="font-semibold text-[#0B1E3D]">
                  {deliveryFee === 0 ? (
                    <span className="font-bold text-emerald-600">Grátis</span>
                  ) : (
                    formatCurrency(deliveryFee)
                  )}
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
              className="mt-4 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E61E43] px-5 py-4 text-sm font-extrabold uppercase tracking-wide text-white shadow-lg shadow-rose-600/25 transition hover:bg-[#C81235] active:scale-[0.98]"
            >
              FINALIZAR COMPRA
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </aside>
    </div>
  );
};
