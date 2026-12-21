import React, { useState } from 'react';
import { X } from 'lucide-react';
import type { ActiveRoute } from '../types';

interface FooterProps {
  onNavigate?: (route: ActiveRoute, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = () => {
  const [legalModal, setLegalModal] = useState<'privacy' | 'terms' | null>(null);

  return (
    <>
      <footer className="border-t border-white/10 bg-[#061226] py-6 text-blue-100/80">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-center text-xs sm:px-6 md:flex-row md:text-left lg:px-8">
          <p className="font-semibold text-white">
            © {new Date().getFullYear()} Distribuidora Imperial. Todos os direitos reservados.
          </p>

          <p className="font-bold uppercase tracking-wide text-rose-300">
            Proibida a venda de bebidas alcoólicas para menores de 18 anos.
          </p>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setLegalModal('privacy')}
              className="cursor-pointer transition hover:text-white"
            >
              Privacidade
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
      </footer>

      {legalModal && (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#061226]/80 p-4 backdrop-blur-sm animate-modal-backdrop"
          onClick={() => setLegalModal(null)}
        >
          <div
            className="max-h-[80vh] w-full max-w-xl overflow-y-auto bg-white p-6 text-slate-700 shadow-2xl animate-modal-content sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3 className="font-display text-xl font-extrabold uppercase text-[#0B1E3D]">
                {legalModal === 'privacy' ? 'Política de Privacidade' : 'Termos de Uso'}
              </h3>
              <button
                type="button"
                onClick={() => setLegalModal(null)}
                className="cursor-pointer p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed">
              {legalModal === 'privacy' ? (
                <>
                  <p>
                    A Distribuidora Imperial trata os dados informados no cadastro, questionário e
                    checkout exclusivamente para processamento de pedidos, verificação legal de
                    maioridade (+18) e atendimento comercial, em conformidade com a LGPD.
                  </p>
                  <p>
                    Seu login, histórico de compras e carrinho permanecem salvos no navegador para
                    facilitar futuras compras.
                  </p>
                </>
              ) : (
                <>
                  <p>
                    1. A venda de bebidas alcoólicas é estritamente proibida para menores de 18
                    anos.
                  </p>
                  <p>
                    2. O comprovante de pedido emitido no site é válido exclusivamente mediante
                    apresentação do comprovante de pagamento PIX enviado via WhatsApp.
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
