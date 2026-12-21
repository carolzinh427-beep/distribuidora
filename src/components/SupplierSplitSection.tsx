import React from 'react';
import { ArrowRight } from 'lucide-react';

interface SupplierSplitSectionProps {
  onOpenQuestionnaire: () => void;
}

export const SupplierSplitSection: React.FC<SupplierSplitSectionProps> = ({
  onOpenQuestionnaire,
}) => {
  return (
    <section className="bg-white py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Divisão vertical em 2 metades tanto no mobile quanto no desktop */}
        <div className="grid grid-cols-2 border border-slate-200 shadow-lg">
          {/* Metade Esquerda: Azul Escuro */}
          <div className="relative flex flex-col justify-center bg-[#0B1E3D] p-5 text-white sm:p-10 lg:p-14 border-r-4 border-[#E61E43]">
            <h2 className="font-display text-lg font-black uppercase leading-tight tracking-tight sm:text-3xl lg:text-4xl">
              Quer a Imperial Bebidas para ser sua fornecedora?
            </h2>
            <div className="mt-4 h-[3px] w-12 bg-[#E61E43] sm:w-20" />
            <p className="mt-4 text-xs leading-relaxed text-blue-100/90 sm:text-sm">
              Atendimento exclusivo para bares, restaurantes, mercados, empórios e eventos com
              tabela diferenciada e reposição garantida.
            </p>
          </div>

          {/* Metade Direita: Branco sobre o questionário */}
          <div className="flex flex-col justify-center bg-white p-5 sm:p-10 lg:p-14">
            <h3 className="font-display text-base font-extrabold uppercase tracking-tight text-[#0B1E3D] sm:text-2xl">
              Responda nosso questionário
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Informe os dados da sua empresa, localização, porte e os tipos de bebidas desejados.
              Em poucos segundos você será direcionado ao nosso WhatsApp comercial para receber sua
              proposta.
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={onOpenQuestionnaire}
                className="inline-flex cursor-pointer items-center justify-center gap-2 bg-[#E61E43] px-4 py-3 text-[11px] font-extrabold uppercase tracking-wider text-white transition hover:bg-[#C81235] sm:px-7 sm:py-4 sm:text-xs"
              >
                <span>Responder Questionário</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
