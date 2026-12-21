import React from 'react';
import { Mail } from 'lucide-react';

const MOTOBOY_DEMO_EMAIL = 'entregas@distribuidoraimperial.com.br';

export const MotoboySection: React.FC = () => {
  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    MOTOBOY_DEMO_EMAIL
  )}&su=${encodeURIComponent(
    'Candidatura - Trabalhe como Motoboy | Distribuidora Imperial'
  )}&body=${encodeURIComponent(
    'Olá equipe Distribuidora Imperial,\n\nTenho interesse em trabalhar como motoboy parceiro.\n\nNome completo:\nTelefone / WhatsApp:\nBairro / Cidade:\nPossui moto própria e bag térmica? (Sim/Não):\nDisponibilidade de horários:\n'
  )}`;

  return (
    <section
      id="trabalhe-conosco"
      className="relative scroll-mt-24 overflow-hidden bg-[#061226] text-white"
    >
      {/* Imagem de fundo de moto / entregador */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1600&q=80"
          alt="Motoboy com moto para entregas da Distribuidora Imperial"
          className="h-full w-full object-cover object-center opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#061226]/95 via-[#0B1E3D]/80 to-[#061226]/70" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="max-w-xl border-l-4 border-[#E61E43] pl-6">
          <h2 className="font-display text-3xl font-black uppercase tracking-tight text-white sm:text-4xl">
            Trabalhe como nosso Motoboy
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-blue-100/90 sm:text-base">
            Tem moto própria, CNH em dia e bag térmica? Venha fazer parte da equipe de entregas da
            Distribuidora Imperial com alta demanda diária e pagamentos semanais.
          </p>

          <p className="mt-4 text-xs font-semibold text-blue-200/80">
            E-mail de recrutamento (demonstrativo):{' '}
            <strong className="text-white">{MOTOBOY_DEMO_EMAIL}</strong>
          </p>

          <div className="mt-7">
            <a
              href={gmailUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#E61E43] px-7 py-4 text-xs font-extrabold uppercase tracking-widest text-white shadow-lg transition hover:bg-[#C81235]"
            >
              <Mail className="h-4 w-4" />
              Enviar E-mail pelo Gmail
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
