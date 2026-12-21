import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  ArrowLeft,
  ShieldAlert,
  QrCode,
  Copy,
  Check,
  MapPin,
  User,
  Lock,
  Info,
  MessageCircle,
  AlertTriangle,
} from 'lucide-react';
import type { AgeStatus, CartItem, CheckoutFormData, Coupon } from '../types';
import { STORE_INFO } from '../data/catalog';
import { createPixCharge } from '../services/pixGateway';
import type { PixChargeResponse } from '../services/pixGateway';
import {
  formatCep,
  formatCpf,
  formatCurrency,
  formatPhone,
  isAtLeast18,
  isValidCpf,
} from '../utils/format';

interface CheckoutPageProps {
  items: CartItem[];
  appliedCoupon: Coupon | null;
  ageStatus: AgeStatus;
  onReopenAgeGate: () => void;
  onBackToStore: () => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  appliedCoupon,
  ageStatus,
  onReopenAgeGate,
  onBackToStore,
}) => {
  const [form, setForm] = useState<CheckoutFormData>({
    fullName: '',
    cpf: '',
    phone: '',
    birthDate: '',
    cep: '',
    street: '',
    number: '',
    complement: '',
    neighborhood: '',
    city: 'Vitória',
    state: 'ES',
    paymentMethod: 'pix',
    notes: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pixCharge, setPixCharge] = useState<PixChargeResponse | null>(null);
  const [loadingPix, setLoadingPix] = useState(false);
  const [copied, setCopied] = useState(false);

  const subtotal = items.reduce((acc, i) => acc + i.product.price * i.quantity, 0);
  const hasAlcohol = items.some((i) => i.product.isAlcoholic);

  let discount = 0;
  if (appliedCoupon && (!appliedCoupon.minSubtotal || subtotal >= appliedCoupon.minSubtotal)) {
    if (appliedCoupon.type === 'percent') discount = (subtotal * appliedCoupon.value) / 100;
    if (appliedCoupon.type === 'fixed') discount = Math.min(subtotal, appliedCoupon.value);
  }
  const freeShipping =
    subtotal >= STORE_INFO.freeShippingThreshold ||
    (appliedCoupon?.type === 'free_shipping' &&
      (!appliedCoupon.minSubtotal || subtotal >= appliedCoupon.minSubtotal));
  const deliveryFee = items.length === 0 || freeShipping ? 0 : STORE_INFO.deliveryFee;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  const ageBlocked = hasAlcohol && ageStatus !== 'adult';

  const validateForm = (): boolean => {
    const next: Record<string, string> = {};

    if (form.fullName.trim().split(' ').length < 2) {
      next.fullName = 'Informe seu nome completo.';
    }
    if (!isValidCpf(form.cpf)) {
      next.cpf = 'Informe um CPF válido.';
    }
    if (form.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Informe um telefone/WhatsApp válido com DDD.';
    }
    if (hasAlcohol) {
      if (!form.birthDate) {
        next.birthDate = 'Data de nascimento obrigatória para bebidas alcoólicas.';
      } else if (!isAtLeast18(form.birthDate)) {
        next.birthDate = 'Venda proibida para menores de 18 anos. Não é possível finalizar.';
      }
    }
    if (form.cep.replace(/\D/g, '').length < 8) {
      next.cep = 'Informe um CEP válido.';
    }
    if (!form.street.trim()) next.street = 'Informe o endereço de entrega.';
    if (!form.number.trim()) next.number = 'Informe o número.';
    if (!form.neighborhood.trim()) next.neighborhood = 'Informe o bairro.';
    if (!form.city.trim()) next.city = 'Informe a cidade.';

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleGeneratePix = async (e: React.FormEvent) => {
    e.preventDefault();
    if (ageBlocked) return;
    if (!validateForm()) return;

    setLoadingPix(true);
    try {
      const orderId = `IMP${Date.now().toString().slice(-8)}`;
      const charge = await createPixCharge({
        orderId,
        amount: total,
        customerName: form.fullName,
        customerCpf: form.cpf,
        description: `Pedido ${orderId} - Imperial Bebidas`,
      });
      setPixCharge(charge);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setErrors({
        submit: err instanceof Error ? err.message : 'Erro ao preparar pagamento PIX.',
      });
    } finally {
      setLoadingPix(false);
    }
  };

  const handleCopyPix = async () => {
    if (!pixCharge) return;
    try {
      await navigator.clipboard.writeText(pixCharge.brCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
      const textarea = document.createElement('textarea');
      textarea.value = pixCharge.brCode;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const buildWhatsAppOrderLink = () => {
    const itemsText = items
      .map((i) => `- ${i.quantity}x ${i.product.name} (${formatCurrency(i.product.price * i.quantity)})`)
      .join('\n');
    const msg = `Olá! Gostaria de confirmar meu pedido na Imperial Bebidas:\n\n${itemsText}\n\nTotal: ${formatCurrency(
      total
    )}\nCliente: ${form.fullName}\nEndereço: ${form.street}, ${form.number} - ${form.neighborhood}, ${form.city}/${form.state}\nPagamento: PIX`;
    return `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  };

  if (items.length === 0) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h2 className="font-display text-2xl font-extrabold text-[#0B1E3D]">
          Seu carrinho está vazio
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          Adicione bebidas ao carrinho antes de prosseguir para o checkout.
        </p>
        <button
          type="button"
          onClick={onBackToStore}
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0B1E3D] px-6 py-3 text-sm font-bold text-white hover:bg-[#132C56]"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao Catálogo
        </button>
      </section>
    );
  }

  return (
    <section className="min-h-[80vh] bg-slate-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackToStore}
          className="mb-6 inline-flex cursor-pointer items-center gap-2 text-sm font-bold text-[#0B1E3D] transition hover:text-[#E61E43]"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar e continuar comprando
        </button>

        <div className="mb-8">
          <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E61E43]">
            Checkout Seguro
          </span>
          <h1 className="mt-1 font-display text-3xl font-black text-[#0B1E3D]">
            Finalizar Pedido & Pagamento PIX
          </h1>
        </div>

        {/* Strict 18+ Enforcement Banner */}
        {ageBlocked && (
          <div className="mb-8 flex flex-col items-start justify-between gap-4 rounded-2xl border-2 border-rose-300 bg-rose-50 p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-[#E61E43]" />
              <div>
                <h2 className="font-display text-base font-extrabold text-rose-900">
                  Validação de Idade Obrigatória (+18)
                </h2>
                <p className="mt-0.5 text-xs text-rose-800">
                  Seu carrinho contém bebidas alcoólicas. Não é permitido finalizar compras de
                  bebidas alcoólicas sem validação de maioridade (+18).
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onReopenAgeGate}
              className="shrink-0 cursor-pointer rounded-xl bg-[#E61E43] px-4 py-2.5 text-xs font-extrabold uppercase text-white hover:bg-[#C81235]"
            >
              Validar Idade Agora
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Column: Form or PIX QR Code Step */}
          <div className="lg:col-span-7">
            {!pixCharge ? (
              <form
                onSubmit={handleGeneratePix}
                className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
              >
                {/* Personal Data */}
                <div>
                  <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-[#0B1E3D]">
                    <User className="h-5 w-5 text-[#E61E43]" />
                    Dados do Cliente
                  </h2>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Nome completo *
                      </label>
                      <input
                        type="text"
                        value={form.fullName}
                        onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                        placeholder="Ex.: Carlos Eduardo Silva"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1E3D] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1 text-xs font-semibold text-rose-600">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700">CPF *</label>
                      <input
                        type="text"
                        value={form.cpf}
                        onChange={(e) => setForm({ ...form, cpf: formatCpf(e.target.value) })}
                        placeholder="000.000.000-00"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1E3D] focus:outline-none"
                      />
                      {errors.cpf && (
                        <p className="mt-1 text-xs font-semibold text-rose-600">{errors.cpf}</p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Telefone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: formatPhone(e.target.value) })}
                        placeholder="(27) 99999-9999"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1E3D] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1 text-xs font-semibold text-rose-600">{errors.phone}</p>
                      )}
                    </div>

                    {hasAlcohol && (
                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-xs font-bold text-slate-700">
                          Data de nascimento (validação obrigatória +18) *
                        </label>
                        <input
                          type="date"
                          value={form.birthDate}
                          onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1E3D] focus:outline-none"
                        />
                        {errors.birthDate && (
                          <p className="mt-1 text-xs font-semibold text-rose-600">
                            {errors.birthDate}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Delivery Address */}
                <div className="border-t border-slate-100 pt-6">
                  <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-[#0B1E3D]">
                    <MapPin className="h-5 w-5 text-[#E61E43]" />
                    Endereço de Entrega
                  </h2>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-6">
                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-bold text-slate-700">CEP *</label>
                      <input
                        type="text"
                        value={form.cep}
                        onChange={(e) => setForm({ ...form, cep: formatCep(e.target.value) })}
                        placeholder="29000-000"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1E3D] focus:outline-none"
                      />
                      {errors.cep && (
                        <p className="mt-1 text-xs font-semibold text-rose-600">{errors.cep}</p>
                      )}
                    </div>

                    <div className="sm:col-span-4">
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Rua / Avenida *
                      </label>
                      <input
                        type="text"
                        value={form.street}
                        onChange={(e) => setForm({ ...form, street: e.target.value })}
                        placeholder="Nome da rua ou avenida"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1E3D] focus:outline-none"
                      />
                      {errors.street && (
                        <p className="mt-1 text-xs font-semibold text-rose-600">{errors.street}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Número *
                      </label>
                      <input
                        type="text"
                        value={form.number}
                        onChange={(e) => setForm({ ...form, number: e.target.value })}
                        placeholder="123"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1E3D] focus:outline-none"
                      />
                      {errors.number && (
                        <p className="mt-1 text-xs font-semibold text-rose-600">{errors.number}</p>
                      )}
                    </div>

                    <div className="sm:col-span-4">
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Complemento / Referência
                      </label>
                      <input
                        type="text"
                        value={form.complement}
                        onChange={(e) => setForm({ ...form, complement: e.target.value })}
                        placeholder="Apto, bloco, portaria..."
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1E3D] focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Bairro *
                      </label>
                      <input
                        type="text"
                        value={form.neighborhood}
                        onChange={(e) => setForm({ ...form, neighborhood: e.target.value })}
                        placeholder="Centro"
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1E3D] focus:outline-none"
                      />
                      {errors.neighborhood && (
                        <p className="mt-1 text-xs font-semibold text-rose-600">
                          {errors.neighborhood}
                        </p>
                      )}
                    </div>

                    <div className="sm:col-span-3">
                      <label className="mb-1 block text-xs font-bold text-slate-700">
                        Cidade *
                      </label>
                      <input
                        type="text"
                        value={form.city}
                        onChange={(e) => setForm({ ...form, city: e.target.value })}
                        className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-[#0B1E3D] focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-1">
                      <label className="mb-1 block text-xs font-bold text-slate-700">UF *</label>
                      <input
                        type="text"
                        maxLength={2}
                        value={form.state}
                        onChange={(e) => setForm({ ...form, state: e.target.value.toUpperCase() })}
                        className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-center text-sm font-bold uppercase text-slate-900 focus:border-[#0B1E3D] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Payment Method: PIX */}
                <div className="border-t border-slate-100 pt-6">
                  <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-[#0B1E3D]">
                    <QrCode className="h-5 w-5 text-[#E61E43]" />
                    Forma de Pagamento
                  </h2>

                  <div className="mt-4 rounded-2xl border-2 border-[#0B1E3D] bg-blue-50/40 p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B1E3D] text-white">
                          <QrCode className="h-5 w-5" />
                        </div>
                        <div>
                          <p className="font-display text-sm font-extrabold text-[#0B1E3D]">
                            PIX — QR Code & Copia e Cola
                          </p>
                          <p className="text-xs text-slate-600">
                            Integração preparada para gateway PIX real (atualmente em modo
                            demonstração).
                          </p>
                        </div>
                      </div>
                      <span className="rounded-full bg-[#E61E43] px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-white">
                        Selecionado
                      </span>
                    </div>
                  </div>
                </div>

                {errors.submit && (
                  <p className="rounded-xl bg-rose-50 p-3 text-xs font-bold text-rose-700">
                    {errors.submit}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={ageBlocked || loadingPix}
                  className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E61E43] px-6 py-4 text-sm font-extrabold uppercase tracking-wide text-white shadow-lg shadow-rose-600/25 transition hover:bg-[#C81235] disabled:cursor-not-allowed disabled:bg-slate-300"
                >
                  <Lock className="h-4 w-4" />
                  {loadingPix
                    ? 'Gerando QR Code PIX...'
                    : `GERAR QR CODE PIX • ${formatCurrency(total)}`}
                </button>
              </form>
            ) : (
              /* PIX Payment Step */
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
                {/* Explicit DEMO Banner */}
                {pixCharge.mode === 'DEMO' && (
                  <div className="mb-6 flex items-start gap-3 rounded-2xl border-2 border-amber-300 bg-amber-50 p-4">
                    <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0 text-amber-600" />
                    <div className="text-xs leading-relaxed text-amber-950">
                      <p className="font-display text-sm font-extrabold uppercase tracking-wide text-amber-900">
                        MODO DEMONSTRAÇÃO — QR CODE DE TESTE (SEM VALOR FINANCEIRO)
                      </p>
                      <p className="mt-1">
                        Este QR Code é exclusivamente ilustrativo/demonstrativo enquanto não houver
                        credenciais reais de um gateway PIX configuradas.{' '}
                        <strong>Nenhum pagamento é processado ou confirmado automaticamente.</strong>
                      </p>
                    </div>
                  </div>
                )}

                <div className="text-center">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1E3D]/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#0B1E3D]">
                    <QrCode className="h-3.5 w-3.5 text-[#E61E43]" />
                    Pagamento via PIX ({pixCharge.mode === 'DEMO' ? 'Demonstração' : pixCharge.provider})
                  </span>
                  <h2 className="mt-2 font-display text-2xl font-black text-[#0B1E3D]">
                    Total: {formatCurrency(pixCharge.amount)}
                  </h2>
                  <p className="mt-1 text-xs text-slate-500">
                    Identificador da cobrança: <span className="font-mono font-bold">{pixCharge.txid}</span>
                  </p>

                  {/* QR Code Container */}
                  <div className="mx-auto mt-6 inline-flex flex-col items-center rounded-3xl border-2 border-dashed border-[#0B1E3D]/25 bg-slate-50 p-6">
                    <div className="relative rounded-2xl bg-white p-4 shadow-md">
                      <QRCodeSVG
                        value={pixCharge.brCode}
                        size={210}
                        level="M"
                        fgColor="#0B1E3D"
                      />
                      {pixCharge.mode === 'DEMO' && (
                        <span className="mt-2 block rounded-md bg-amber-400 px-2 py-0.5 text-[10px] font-black uppercase tracking-widest text-[#061226]">
                          QR CODE DEMONSTRAÇÃO
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Copy & Paste PIX Code */}
                  <div className="mt-6 text-left">
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Código PIX Copia e Cola {pixCharge.mode === 'DEMO' ? '(Demonstração)' : ''}
                    </label>
                    <div className="flex flex-col gap-2 sm:flex-row">
                      <input
                        type="text"
                        readOnly
                        value={pixCharge.brCode}
                        className="flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-3 font-mono text-xs text-slate-700"
                      />
                      <button
                        type="button"
                        onClick={handleCopyPix}
                        className={`inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-extrabold uppercase tracking-wide text-white transition ${
                          copied ? 'bg-emerald-600' : 'bg-[#0B1E3D] hover:bg-[#132C56]'
                        }`}
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4" />
                            Código Copiado!
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" />
                            Copiar Código PIX
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Status Info — Transparent, never simulating confirmation */}
                  <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-left">
                    <div className="flex items-start gap-2.5">
                      <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0B1E3D]" />
                      <div className="text-xs leading-relaxed text-slate-600">
                        <p className="font-bold text-[#0B1E3D]">
                          Status:{' '}
                          {pixCharge.mode === 'DEMO'
                            ? 'Aguardando integração com gateway PIX real (Modo Demonstração)'
                            : 'Aguardando confirmação bancária via webhook do gateway'}
                        </p>
                        <p className="mt-1">{pixCharge.notice}</p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                    <a
                      href={buildWhatsAppOrderLink()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-3.5 text-xs font-extrabold uppercase tracking-wide text-white transition hover:bg-emerald-600"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Enviar Pedido pelo WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setPixCharge(null)}
                      className="cursor-pointer rounded-xl border border-slate-300 bg-white px-5 py-3.5 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Editar Dados
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="font-display text-lg font-extrabold text-[#0B1E3D]">
                Resumo da Compra
              </h2>

              <ul className="mt-4 divide-y divide-slate-100 max-h-80 overflow-y-auto pr-1">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex items-center gap-3 py-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-14 w-14 shrink-0 rounded-xl object-cover bg-slate-100"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold text-[#0B1E3D]">{product.name}</p>
                      <p className="text-xs text-slate-500">
                        {quantity}x {formatCurrency(product.price)} • {product.volume}
                      </p>
                    </div>
                    <span className="font-display text-sm font-extrabold text-[#0B1E3D]">
                      {formatCurrency(product.price * quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm">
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
                  <span>Taxa de entrega</span>
                  <span className="font-semibold text-[#0B1E3D]">
                    {deliveryFee === 0 ? (
                      <span className="font-bold text-emerald-600">Grátis</span>
                    ) : (
                      formatCurrency(deliveryFee)
                    )}
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-t border-slate-200 pt-3">
                  <span className="font-display text-base font-extrabold text-[#0B1E3D]">
                    Valor Total
                  </span>
                  <span className="font-display text-2xl font-black text-[#E61E43]">
                    {formatCurrency(total)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
