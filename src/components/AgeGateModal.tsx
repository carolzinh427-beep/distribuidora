import React from 'react';
import { ShieldAlert, CheckCircle2, Ban } from 'lucide-react';
import { BrandLogo } from './BrandLogo';

interface AgeGateModalProps {
  isOpen: boolean;
  onConfirmAdult: () => void;
  onConfirmUnderage: () => void;
}

export const AgeGateModal: React.FC<AgeGateModalProps> = ({
  isOpen,
  onConfirmAdult,
  onConfirmUnderage,
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#061226]/90 p-4 backdrop-blur-md animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
    >
      <div className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl ring-1 ring-white/10 animate-modal-content">
        <div className="bg-gradient-to-br from-[#0B1E3D] via-[#0F274D] to-[#132C56] px-6 py-7 text-center text-white">
          <div className="mb-4 flex justify-center">
            <BrandLogo variant="light" />
          </div>
          <div className="mx-auto mb-3 inline-flex items-center gap-2 rounded-full bg-[#E61E43]/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-rose-200 ring-1 ring-[#E61E43]/50">
            <ShieldAlert className="h-4 w-4 text-[#F43F5E]" />
            Verificação Obrigatória (+18)
          </div>
          <h2 id="age-gate-title" className="font-display text-2xl font-extrabold tracking-tight">
            Você tem 18 anos ou mais?
          </h2>
        </div>

        <div className="p-6 text-center">
          <p className="text-sm leading-relaxed text-slate-600">
            De acordo com a legislação brasileira (Lei nº 13.106/2015), a{' '}
            <strong className="text-[#0B1E3D]">
              venda e entrega de bebidas alcoólicas é estritamente proibida para menores de 18 anos
            </strong>
            . Confirme sua idade para continuar.
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={onConfirmAdult}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#E61E43] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-rose-600/25 transition-all hover:bg-[#C81235] active:scale-[0.98]"
            >
              <CheckCircle2 className="h-5 w-5" />
              SIM, TENHO 18 ANOS OU MAIS
            </button>

            <button
              type="button"
              onClick={onConfirmUnderage}
              className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100"
            >
              <Ban className="h-4 w-4 text-slate-500" />
              Não, sou menor de 18 anos (ver apenas não alcoólicos)
            </button>
          </div>

          <p className="mt-5 text-xs text-slate-400">
            Se beber, não dirija. Aprecie com moderação. Um documento com foto poderá ser solicitado na entrega.
          </p>
        </div>
      </div>
    </div>
  );
};
