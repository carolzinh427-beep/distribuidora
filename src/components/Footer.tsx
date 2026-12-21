import React, { useState } from 'react';
import {
  MessageCircle,
  Clock,
  Truck,
  CreditCard,
  ShieldAlert,
  X,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { STORE_INFO } from '../data/catalog';
import type { ActiveView, CategoryId } from '../types';

interface FooterProps {
  onSelectNavCategory: (filter: 'all' | 'destilados' | CategoryId, sectionId?: string) => void;
  onNavigateView: (view: ActiveView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectNavCategory, onNavigateView }) => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    STORE_INFO.whatsappMessage
  )}`;

  return (
    <>
      <footer className="bg-[#061226] text-blue-100/85 border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
            {/* Brand & Social */}
            <div>
              <BrandLogo variant="light" />
              <p className="mt-4 text-sm leading-relaxed text-blue-200/75">
                Sua distribuidora de bebidas moderna e completa. Variedade, procedência garantida e
                entrega rápida para todos os momentos.
              </p>
              <div className="mt-5 flex items-center gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Imperial Bebidas"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-emerald-500"
                >
                  <MessageCircle className="h-5 w-5" />
                </a>
                <a
                  href="#instagram"
                  onClick={(e) => e.preventDefault()}
                  aria-label="Instagram"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-[#E61E43]"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="#facebook"
                  onClick={(e) => e.preventDefault()}
                  aria-label="Facebook"
                  className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white transition hover:bg-blue-600"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Navigation */}
            <div>
              <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-white">
                Navegação
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {[
                  { label: 'Início', action: () => { onNavigateView('store'); window.scrollTo({ top: 0, behavior: 'smooth' }); } },
                  { label: 'Todas as Bebidas', action: () => onSelectNavCategory('all', 'catalogo') },
                  { label: 'Cervejas Geladas', action: () => onSelectNavCategory('cervejas', 'catalogo') },
                  { label: 'Destilados Premium', action: () => onSelectNavCategory('destilados', 'catalogo') },
                  { label: 'Vinhos & Espumantes', action: () => onSelectNavCategory('vinhos', 'catalogo') },
                  { label: 'Ofertas & Combos', action: () => { onNavigateView('store'); setTimeout(() => document.getElementById('ofertas')?.scrollIntoView({ behavior: 'smooth' }), 50); } },
                  { label: 'Painel Administrativo', action: () => onNavigateView('admin') },
                ].map((link) => (
                  <li key={link.label}>
                    <button
                      type="button"
                      onClick={link.action}
                      className="cursor-pointer transition hover:text-[#F43F5E]"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hours & Delivery */}
            <div>
              <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-white">
                Horários & Entrega
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {STORE_INFO.hours.map((h) => (
                  <li key={h.days} className="flex items-start gap-2">
                    <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#F43F5E]" />
                    <span>
                      <strong className="text-white">{h.days}:</strong> {h.time}
                    </span>
                  </li>
                ))}
                <li className="flex items-start gap-2 pt-2">
                  <Truck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>
                    Entrega em {STORE_INFO.deliveryEstimate}. Frete grátis acima de R${' '}
                    {STORE_INFO.freeShippingThreshold},00.
                  </span>
                </li>
              </ul>
            </div>

            {/* Payment & Contact */}
            <div>
              <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-white">
                Pagamento & Contato
              </h3>
              <div className="mt-4 space-y-3 text-sm">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 font-bold text-emerald-400 hover:underline"
                >
                  <MessageCircle className="h-4 w-4" />
                  {STORE_INFO.whatsappDisplay}
                </a>
                <p className="text-xs text-blue-200/70">
                  <strong className="text-amber-300">Endereço Demonstrativo:</strong>{' '}
                  {STORE_INFO.demoAddress}
                </p>
                <div className="pt-1">
                  <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white">
                    <CreditCard className="h-4 w-4 text-[#F43F5E]" />
                    Formas de Pagamento
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {['PIX (Site)', 'Crédito', 'Débito', 'Dinheiro'].map((pm) => (
                      <span
                        key={pm}
                        className="rounded-md bg-white/10 px-2.5 py-1 text-xs font-semibold text-white"
                      >
                        {pm}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 18+ Warning Strip */}
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-amber-400/20 bg-amber-500/10 px-5 py-4 text-center sm:flex-row sm:text-left">
            <div className="flex items-center gap-3">
              <ShieldAlert className="h-6 w-6 shrink-0 text-amber-400" />
              <p className="text-xs leading-relaxed text-amber-100">
                <strong>VENDA PROIBIDA PARA MENORES DE 18 ANOS.</strong> Se beber, não dirija.
                Beba com moderação. É obrigatória a apresentação de documento com foto na entrega
                de bebidas alcoólicas.
              </p>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-blue-200/60 sm:flex-row">
            <p>© {new Date().getFullYear()} Imperial Bebidas — Distribuidora & Delivery. Todos os direitos reservados.</p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={() => setLegalModal('privacy')}
                className="cursor-pointer transition hover:text-white"
              >
                Política de Privacidade
              </button>
              <button
                type="button"
                onClick={() => setLegalModal('terms')}
                className="cursor-pointer transition hover:text-white"
              >
                Termos de Uso
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Legal Info Modal */}
      {legalModal && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#061226]/80 p-4 backdrop-blur-sm animate-modal-backdrop"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="max-h-[80vh] w-full max-w-xl overflow-y-auto rounded-3xl bg-white p-6 text-slate-700 shadow-2xl animate-modal-content sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3 className="font-display text-xl font-extrabold text-[#0B1E3D]">
                {legalModal === 'privacy' ? 'Política de Privacidade' : 'Termos de Uso'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="cursor-pointer rounded-full p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    A <strong>Imperial Bebidas</strong> respeita a sua privacidade e trata os dados
                    informados no checkout (nome, CPF, telefone e endereço) exclusivamente para
                    emissão de cobrança, verificação legal de maioridade (+18) e entrega do pedido,
                    em conformidade com a LGPD (Lei nº 13.709/2018).
                  </p>
                  <p>
                    Os itens do seu carrinho e preferências de navegação são salvos localmente no
                    seu navegador para melhorar sua experiência de compra.
                  </p>
                  <p>
                    Enquanto estiver em modo de demonstração, nenhum dado financeiro é transmitido
                    ou cobrado por instituições bancárias.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    1. <strong>Restrição de Idade:</strong> A aquisição de bebidas alcoólicas é
                    permitida exclusivamente para maiores de 18 anos. O entregador poderá solicitar
                    documento oficial com foto no ato da entrega.
                  </p>
                  <p>
                    2. <strong>Preços e Estoque:</strong> Os valores, ofertas e combos exibidos
                    estão sujeitos à disponibilidade de estoque e podem ser atualizados pelo painel
                    administrativo.
                  </p>
                  <p>
                    3. <strong>Pagamento via PIX:</strong> O checkout está estruturado para
                    integração com gateway PIX oficial. Enquanto não houver credenciais reais
                    ativas, o QR Code exibido possui caráter estritamente demonstrativo.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
