import React, { useState } from 'react';
import { X } from 'lucide-react';

const COOKIE_STORAGE_KEY = 'imperial_cookies_accepted_v1';

export const CookieConsentBanner: React.FC = () => {
  const [accepted, setAccepted] = useState<boolean>(() => {
    try {
      return localStorage.getItem(COOKIE_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });
  const [showPolicy, setShowPolicy] = useState(false);

  if (accepted) return null;

  const handleAccept = () => {
    try {
      localStorage.setItem(COOKIE_STORAGE_KEY, 'true');
    } catch {
      // ignore storage errors
    }
    setAccepted(true);
  };

  return (
    <>
      <div
        role="region"
        aria-label="Aviso de cookies e privacidade"
        className="fixed inset-x-0 bottom-0 z-[70] border-t border-slate-200 bg-white px-4 py-4 shadow-[0_-8px_30px_rgba(6,18,38,0.12)] sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
            Utilizamos cookies essenciais e tecnologias semelhantes de acordo com a nossa{' '}
            <button
              type="button"
              onClick={() => setShowPolicy(true)}
              className="cursor-pointer font-semibold text-[#0B1E3D] underline transition hover:text-[#E61E43]"
            >
              Política de Privacidade
            </button>{' '}
            e, ao continuar navegando, você concorda com estas condições.
          </p>

          <button
            type="button"
            onClick={handleAccept}
            className="shrink-0 cursor-pointer bg-[#0B1E3D] px-7 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#E61E43]"
          >
            Aceitar
          </button>
        </div>
      </div>

      {showPolicy && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#061226]/80 p-4 backdrop-blur-sm animate-modal-backdrop"
          onClick={() => setShowPolicy(false)}
        >
          <div
            className="max-h-[80vh] w-full max-w-xl overflow-y-auto bg-white p-6 text-slate-700 shadow-2xl animate-modal-content sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3 className="font-display text-lg font-extrabold uppercase text-[#0B1E3D]">
                Política de Privacidade
              </h3>
              <button
                type="button"
                onClick={() => setShowPolicy(false)}
                className="cursor-pointer p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-4 space-y-3 text-sm leading-relaxed">
              <p>
                Utilizamos cookies essenciais e armazenamento local para manter seu carrinho de
                compras, sua confirmação de maioridade (+18) e seu login salvo durante a navegação.
              </p>
              <p>
                Os dados informados no cadastro, questionário comercial e checkout são utilizados
                exclusivamente para processamento de pedidos e atendimento da Distribuidora
                Imperial, em conformidade com a LGPD.
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
