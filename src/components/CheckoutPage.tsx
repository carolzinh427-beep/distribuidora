import React, { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  ArrowLeft,
  QrCode,
  Copy,
  Check,
  Download,
  MessageCircle,
  FileCheck2,
  AlertTriangle,
} from 'lucide-react';
import type {
  AgeStatus,
  CartItem,
  CheckoutFormData,
  Coupon,
  OrderRecord,
  UserAccount,
} from '../types';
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
import { generateReceiptPngBlob, triggerBlobDownload } from '../utils/receiptImage';
import { AnimatedDivider } from './AnimatedDivider';

interface CheckoutPageProps {
  items: CartItem[];
  appliedCoupon: Coupon | null;
  ageStatus: AgeStatus;
  currentUser: UserAccount | null;
  onReopenAgeGate: () => void;
  onBackToStore: () => void;
  onSaveOrder: (order: OrderRecord) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  appliedCoupon,
  ageStatus,
  currentUser,
  onReopenAgeGate,
  onBackToStore,
  onSaveOrder,
}) => {
  const [form, setForm] = useState<CheckoutFormData>({
    fullName: currentUser?.fullName || '',
    cpf: currentUser?.cpf || '',
    phone: currentUser?.phone || '',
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

  useEffect(() => {
    if (currentUser) {
      setForm((prev) => ({
        ...prev,
        fullName: prev.fullName || currentUser.fullName,
        cpf: prev.cpf || currentUser.cpf,
        phone: prev.phone || currentUser.phone,
      }));
    }
  }, [currentUser]);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [pixCharge, setPixCharge] = useState<PixChargeResponse | null>(null);
  const [orderReceipt, setOrderReceipt] = useState<OrderRecord | null>(null);
  const [loadingPix, setLoadingPix] = useState(false);
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);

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
    if (form.fullName.trim().split(' ').length < 2) next.fullName = 'Informe seu nome completo.';
    if (!isValidCpf(form.cpf)) next.cpf = 'Informe um CPF válido.';
    if (form.phone.replace(/\D/g, '').length < 10) {
      next.phone = 'Informe um telefone válido com DDD.';
    }
    if (hasAlcohol) {
      if (!form.birthDate) {
        next.birthDate = 'Data de nascimento obrigatória para bebidas alcoólicas.';
      } else if (!isAtLeast18(form.birthDate)) {
        next.birthDate = 'Venda proibida para menores de 18 anos.';
      }
    }
    if (form.cep.replace(/\D/g, '').length < 8) next.cep = 'Informe um CEP válido.';
    if (!form.street.trim()) next.street = 'Informe a rua ou avenida.';
    if (!form.number.trim()) next.number = 'Informe o número.';
    if (!form.neighborhood.trim()) next.neighborhood = 'Informe o bairro.';
    if (!form.city.trim()) next.city = 'Informe a cidade.';

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleGeneratePix = async (e: React.FormEvent) => {
    e.preventDefault();
    if (ageBlocked || !validateForm()) return;

    setLoadingPix(true);
    try {
      const orderId = `IMP${Date.now().toString().slice(-6)}`;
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
        submit: err instanceof Error ? err.message : 'Erro ao gerar cobrança PIX.',
      });
    } finally {
      setLoadingPix(false);
    }
  };

  const handleCopyPix = async () => {
    if (!pixCharge) return;
    try {
      await navigator.clipboard.writeText(pixCharge.brCode);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = pixCharge.brCode;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleEmitReceipt = () => {
    if (!pixCharge) return;
    const order: OrderRecord = {
      id: pixCharge.txid.replace(/^DEMO/, '') || `IMP${Date.now().toString().slice(-6)}`,
      createdAt: new Date().toISOString(),
      items: items.map((i) => ({ product: i.product, quantity: i.quantity })),
      subtotal,
      discount,
      deliveryFee,
      total,
      couponCode: appliedCoupon?.code,
      customerName: form.fullName,
      customerCpf: form.cpf,
      customerPhone: form.phone,
      addressSummary: `${form.street}, ${form.number}${form.complement ? ` (${form.complement})` : ''} - ${form.neighborhood}, ${form.city}/${form.state}`,
      pixTxid: pixCharge.txid,
      pixMode: pixCharge.mode,
    };
    setOrderReceipt(order);
    onSaveOrder(order);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDownloadReceiptImage = async () => {
    if (!orderReceipt) return;
    setDownloading(true);
    try {
      const blob = await generateReceiptPngBlob(orderReceipt);
      triggerBlobDownload(blob, `comprovante-pedido-${orderReceipt.id}.png`);
    } finally {
      setDownloading(false);
    }
  };

  const handleSendToWhatsAppWithReceipt = async () => {
    if (!orderReceipt) return;
    const itemsText = orderReceipt.items
      .map((i) => `${i.quantity}x ${i.product.name} (${formatCurrency(i.product.price * i.quantity)})`)
      .join('\n');

    const text = `Olá! Segue o comprovante do meu pedido #${orderReceipt.id} na Imperial Bebidas:\n\n${itemsText}\n\nTotal: ${formatCurrency(
      orderReceipt.total
    )}\nCliente: ${orderReceipt.customerName}\nEntrega: ${orderReceipt.addressSummary}\n\nEstou anexando a imagem do comprovante do pedido e o comprovante do PIX para finalizar.`;

    try {
      const blob = await generateReceiptPngBlob(orderReceipt);
      const file = new File([blob], `comprovante-pedido-${orderReceipt.id}.png`, {
        type: 'image/png',
      });

      // Se o navegador suportar compartilhamento nativo de arquivo (ex: celular), compartilha direto
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `Comprovante Pedido #${orderReceipt.id}`,
          text,
        });
        return;
      }

      // Em desktop, baixa automaticamente a imagem do comprovante e abre o WhatsApp pronto para anexar
      triggerBlobDownload(blob, `comprovante-pedido-${orderReceipt.id}.png`);
    } catch {
      // Continua para o WhatsApp mesmo se o download/share falhar
    }

    const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
      text
    )}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  if (items.length === 0 && !orderReceipt) {
    return (
      <section className="mx-auto max-w-3xl bg-white px-4 py-20 text-center">
        <h1 className="font-display text-2xl font-extrabold text-[#0B1E3D]">
          Seu carrinho está vazio
        </h1>
        <button
          type="button"
          onClick={onBackToStore}
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#0B1E3D] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#132C56]"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar às Bebidas
        </button>
      </section>
    );
  }

  return (
    <section className="min-h-[80vh] bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackToStore}
          className="mb-6 inline-flex cursor-pointer items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1E3D] transition hover:text-[#E61E43]"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar para a loja
        </button>

        <div className="text-center">
          <h1 className="font-display text-3xl font-black text-[#0B1E3D]">
            {orderReceipt ? 'Comprovante do Pedido' : 'Pagamento via PIX'}
          </h1>
          <div className="mx-auto mt-4 max-w-xs">
            <AnimatedDivider compact />
          </div>
        </div>

        {ageBlocked && !orderReceipt && (
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E61E43] bg-rose-50 p-5 sm:flex-row sm:items-center">
            <p className="text-xs font-bold text-rose-900">
              Seu carrinho contém bebidas alcoólicas. Valide ter 18 anos ou mais para finalizar.
            </p>
            <button
              type="button"
              onClick={onReopenAgeGate}
              className="shrink-0 cursor-pointer rounded-xl bg-[#E61E43] px-4 py-2.5 text-xs font-extrabold uppercase text-white"
            >
              Validar Idade
            </button>
          </div>
        )}

        {/* ETAPA 3: COMPROVANTE BAIXÁVEL + ENVIO PARA WHATSAPP */}
        {orderReceipt ? (
          <div className="mx-auto mt-10 max-w-2xl rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
            <div className="rounded-2xl border-2 border-[#E61E43] bg-rose-50 p-4 text-center">
              <p className="font-display text-sm font-black uppercase tracking-wide text-[#E61E43]">
                VÁLIDO SOMENTE MEDIANTE APRESENTAÇÃO DO COMPROVANTE DO PIX
              </p>
              <p className="mt-1 text-xs text-rose-900">
                Baixe a imagem abaixo e envie junto com o comprovante bancário do PIX no WhatsApp
                para finalizar seu pedido.
              </p>
            </div>

            <div className="mt-6 space-y-3 border-b border-slate-200 pb-5 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-500">Pedido</span>
                <span className="font-bold text-[#0B1E3D]">#{orderReceipt.id}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Data</span>
                <span className="font-semibold text-[#0B1E3D]">
                  {new Date(orderReceipt.createdAt).toLocaleString('pt-BR')}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Cliente</span>
                <span className="font-semibold text-[#0B1E3D]">{orderReceipt.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">CPF</span>
                <span className="font-semibold text-[#0B1E3D]">{orderReceipt.customerCpf}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-slate-500">Entrega</span>
                <span className="text-right font-semibold text-[#0B1E3D]">
                  {orderReceipt.addressSummary}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Código PIX</span>
                <span className="font-mono text-xs font-bold text-[#0B1E3D]">
                  {orderReceipt.pixTxid}
                </span>
              </div>
            </div>

            <ul className="mt-5 space-y-2 border-b border-slate-200 pb-5 text-sm">
              {orderReceipt.items.map((item) => (
                <li key={item.product.id} className="flex justify-between">
                  <span className="text-slate-700">
                    {item.quantity}x {item.product.name}
                  </span>
                  <span className="font-bold text-[#0B1E3D]">
                    {formatCurrency(item.product.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-4 flex items-baseline justify-between">
              <span className="font-display text-lg font-extrabold text-[#0B1E3D]">
                Total do Pedido
              </span>
              <span className="font-display text-2xl font-black text-[#E61E43]">
                {formatCurrency(orderReceipt.total)}
              </span>
            </div>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleDownloadReceiptImage}
                disabled={downloading}
                className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#0B1E3D] px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#132C56]"
              >
                <Download className="h-4 w-4" />
                {downloading ? 'Gerando imagem...' : 'Baixar Comprovante'}
              </button>

              <button
                type="button"
                onClick={handleSendToWhatsAppWithReceipt}
                className="flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-emerald-500 px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-emerald-600"
              >
                <MessageCircle className="h-4 w-4" />
                Finalizar no WhatsApp
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Coluna Esquerda: Formulário ou QR Code PIX */}
            <div className="lg:col-span-7">
              {!pixCharge ? (
                <form
                  onSubmit={handleGeneratePix}
                  className="space-y-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
                >
                  <div>
                    <h2 className="font-display text-lg font-extrabold text-[#0B1E3D]">
                      Dados do Cliente
                    </h2>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-xs font-bold text-slate-700">
                          Nome completo
                        </label>
                        <input
                          type="text"
                          value={form.fullName}
                          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs font-semibold text-[#E61E43]">
                            {errors.fullName}
                          </p>
                        )}
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-bold text-slate-700">CPF</label>
                        <input
                          type="text"
                          value={form.cpf}
                          onChange={(e) => setForm({ ...form, cpf: formatCpf(e.target.value) })}
                          placeholder="000.000.000-00"
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                        />
                        {errors.cpf && (
                          <p className="mt-1 text-xs font-semibold text-[#E61E43]">{errors.cpf}</p>
                        )}
                      </div>

                      <div>
                        <label className="mb-1 block text-xs font-bold text-slate-700">
                          Telefone
                        </label>
                        <input
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: formatPhone(e.target.value) })}
                          placeholder="(27) 99999-9999"
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs font-semibold text-[#E61E43]">
                            {errors.phone}
                          </p>
                        )}
                      </div>

                      {hasAlcohol && (
                        <div className="sm:col-span-2">
                          <label className="mb-1 block text-xs font-bold text-slate-700">
                            Data de nascimento (validação obrigatória +18)
                          </label>
                          <input
                            type="date"
                            value={form.birthDate}
                            onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
                            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                          />
                          {errors.birthDate && (
                            <p className="mt-1 text-xs font-semibold text-[#E61E43]">
                              {errors.birthDate}
                            </p>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-6">
                    <h2 className="font-display text-lg font-extrabold text-[#0B1E3D]">
                      Endereço de Entrega
                    </h2>
                    <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-6">
                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-xs font-bold text-slate-700">CEP</label>
                        <input
                          type="text"
                          value={form.cep}
                          onChange={(e) => setForm({ ...form, cep: formatCep(e.target.value) })}
                          placeholder="29000-000"
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                        />
                        {errors.cep && (
                          <p className="mt-1 text-xs font-semibold text-[#E61E43]">{errors.cep}</p>
                        )}
                      </div>

                      <div className="sm:col-span-4">
                        <label className="mb-1 block text-xs font-bold text-slate-700">
                          Rua / Avenida
                        </label>
                        <input
                          type="text"
                          value={form.street}
                          onChange={(e) => setForm({ ...form, street: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                        />
                        {errors.street && (
                          <p className="mt-1 text-xs font-semibold text-[#E61E43]">
                            {errors.street}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-xs font-bold text-slate-700">
                          Número
                        </label>
                        <input
                          type="text"
                          value={form.number}
                          onChange={(e) => setForm({ ...form, number: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                        />
                        {errors.number && (
                          <p className="mt-1 text-xs font-semibold text-[#E61E43]">
                            {errors.number}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-4">
                        <label className="mb-1 block text-xs font-bold text-slate-700">
                          Complemento
                        </label>
                        <input
                          type="text"
                          value={form.complement}
                          onChange={(e) => setForm({ ...form, complement: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label className="mb-1 block text-xs font-bold text-slate-700">
                          Bairro
                        </label>
                        <input
                          type="text"
                          value={form.neighborhood}
                          onChange={(e) => setForm({ ...form, neighborhood: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                        />
                        {errors.neighborhood && (
                          <p className="mt-1 text-xs font-semibold text-[#E61E43]">
                            {errors.neighborhood}
                          </p>
                        )}
                      </div>

                      <div className="sm:col-span-3">
                        <label className="mb-1 block text-xs font-bold text-slate-700">
                          Cidade
                        </label>
                        <input
                          type="text"
                          value={form.city}
                          onChange={(e) => setForm({ ...form, city: e.target.value })}
                          className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                        />
                      </div>

                      <div className="sm:col-span-1">
                        <label className="mb-1 block text-xs font-bold text-slate-700">UF</label>
                        <input
                          type="text"
                          maxLength={2}
                          value={form.state}
                          onChange={(e) => setForm({ ...form, state: e.target.value.toUpperCase() })}
                          className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-center text-sm font-bold uppercase text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {errors.submit && (
                    <p className="rounded-xl bg-rose-50 p-3 text-xs font-bold text-[#E61E43]">
                      {errors.submit}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={ageBlocked || loadingPix}
                    className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E61E43] px-6 py-4 text-sm font-extrabold uppercase tracking-wider text-white shadow-lg shadow-rose-600/25 transition hover:bg-[#C81235] disabled:cursor-not-allowed disabled:bg-slate-300"
                  >
                    <QrCode className="h-4 w-4" />
                    {loadingPix ? 'Gerando PIX...' : `GERAR PIX • ${formatCurrency(total)}`}
                  </button>
                </form>
              ) : (
                /* ETAPA 2: QR CODE PIX */
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                  {pixCharge.mode === 'DEMO' && (
                    <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950">
                      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
                      <div>
                        <p className="font-bold uppercase">
                          MODO DEMONSTRAÇÃO — QR CODE DE TESTE (SEM VALOR FINANCEIRO)
                        </p>
                        <p className="mt-1">
                          Nenhuma confirmação bancária é simulada automaticamente.
                        </p>
                      </div>
                    </div>
                  )}

                  <div className="text-center">
                    <h2 className="font-display text-2xl font-black text-[#0B1E3D]">
                      Total: {formatCurrency(pixCharge.amount)}
                    </h2>

                    <div className="mx-auto mt-6 inline-flex flex-col items-center rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                      <QRCodeSVG value={pixCharge.brCode} size={210} level="M" fgColor="#0B1E3D" />
                      {pixCharge.mode === 'DEMO' && (
                        <span className="mt-3 text-[11px] font-extrabold uppercase tracking-widest text-[#E61E43]">
                          QR CODE DEMONSTRAÇÃO
                        </span>
                      )}
                    </div>

                    <div className="mt-6 text-left">
                      <label className="mb-1.5 block text-xs font-bold text-slate-600">
                        Código PIX Copia e Cola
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
                          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                          {copied ? 'Copiado' : 'Copiar PIX'}
                        </button>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-col gap-3">
                      <button
                        type="button"
                        onClick={handleEmitReceipt}
                        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E61E43] px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg shadow-rose-600/25 transition hover:bg-[#C81235]"
                      >
                        <FileCheck2 className="h-4 w-4" />
                        Já fiz o PIX — Gerar Comprovante do Pedido
                      </button>

                      <button
                        type="button"
                        onClick={() => setPixCharge(null)}
                        className="cursor-pointer rounded-xl border border-slate-300 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50"
                      >
                        Editar dados do pedido
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Coluna Direita: Resumo */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 rounded-3xl border border-slate-200 bg-white p-6">
                <h2 className="font-display text-lg font-extrabold text-[#0B1E3D]">
                  Resumo da Compra
                </h2>

                <ul className="mt-4 max-h-80 divide-y divide-slate-100 overflow-y-auto pr-1">
                  {items.map(({ product, quantity }) => (
                    <li key={product.id} className="flex items-center gap-3 py-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-14 w-14 shrink-0 rounded-xl object-cover bg-slate-50"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-[#0B1E3D]">{product.name}</p>
                        <p className="text-xs text-slate-500">
                          {quantity}x {formatCurrency(product.price)}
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
                  <div className="flex items-baseline justify-between border-t border-slate-200 pt-3">
                    <span className="font-display text-base font-extrabold text-[#0B1E3D]">
                      Total
                    </span>
                    <span className="font-display text-2xl font-black text-[#E61E43]">
                      {formatCurrency(total)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
