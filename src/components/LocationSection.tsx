import React from 'react';
import { Mail, Phone, MessageCircle, Clock } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';
import { AnimatedDivider } from './AnimatedDivider';

export const LocationSection: React.FC = () => {
  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    STORE_INFO.whatsappMessage
  )}`;
  const contactEmail = 'contato@distribuidoraimperial.com.br';
  const landlineDisplay = '(27) 3000-0000';

  return (
    <section id="localizacao" className="scroll-mt-24 bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Título Localização */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-black uppercase tracking-tight text-[#0B1E3D] sm:text-4xl">
            Localização
          </h2>
          <div className="mx-auto mt-4 max-w-xs">
            <AnimatedDivider compact />
          </div>
        </div>

        {/* Google Maps Integrado */}
        <div className="mt-10 overflow-hidden border border-slate-300 bg-slate-100 shadow-md">
          <iframe
            title="Mapa de Localização - Distribuidora Imperial"
            src="https://maps.google.com/maps?q=Vit%C3%B3ria,+ES,+Brasil&t=&z=14&ie=UTF8&iwloc=&output=embed"
            className="h-[340px] w-full sm:h-[400px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Horários compacto logo abaixo da localização */}
        <div className="mt-6 border border-slate-200 bg-white px-5 py-4">
          <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
            <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0B1E3D]">
              <Clock className="h-4 w-4 text-[#E61E43]" />
              Horários de Funcionamento
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-slate-600">
              {STORE_INFO.hours.map((item) => (
                <span key={item.days}>
                  <strong className="text-[#0B1E3D]">{item.days}:</strong> {item.time}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Seção Contato: E-mail, Telefone Fixo e WhatsApp (sem exibir o número 27995019111) */}
        <div id="contato" className="mt-12 scroll-mt-24">
          <h3 className="text-center font-display text-2xl font-black uppercase tracking-tight text-[#0B1E3D]">
            Contato
          </h3>
          <div className="mx-auto mt-3 max-w-[160px]">
            <AnimatedDivider compact />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
            {/* E-mail */}
            <a
              href={`mailto:${contactEmail}`}
              className="flex items-center gap-4 border border-slate-200 bg-white p-5 transition hover:border-[#0B1E3D]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#0B1E3D] text-white">
                <Mail className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  E-mail
                </p>
                <p className="truncate text-sm font-bold text-[#0B1E3D]">{contactEmail}</p>
              </div>
            </a>

            {/* Telefone Fixo */}
            <a
              href="tel:+552730000000"
              className="flex items-center gap-4 border border-slate-200 bg-white p-5 transition hover:border-[#0B1E3D]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#E61E43] text-white">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Telefone Fixo
                </p>
                <p className="text-sm font-bold text-[#0B1E3D]">{landlineDisplay}</p>
              </div>
            </a>

            {/* WhatsApp (botão de atendimento sem exibir o número) */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 border border-slate-200 bg-[#0B1E3D] p-5 text-white transition hover:bg-[#132C56]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-emerald-600 text-white">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-blue-200/80">
                  WhatsApp
                </p>
                <p className="text-sm font-extrabold uppercase tracking-wide text-white">
                  Iniciar Atendimento
                </p>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
