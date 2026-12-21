import React from 'react';
import { MapPin, Clock, Phone, Truck, Info, MessageCircle } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

export const LocationSection: React.FC = () => {
  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    STORE_INFO.whatsappMessage
  )}`;

  return (
    <section id="localizacao" className="scroll-mt-24 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E61E43]">
            Onde Estamos & Atendimento
          </span>
          <h2 className="mt-2 font-display text-3xl font-black tracking-tight text-[#0B1E3D] sm:text-4xl">
            Localização e Horários de Funcionamento
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Atendimento ágil via delivery em toda a região ou retirada expressa no balcão.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Stylized Illustrative Map */}
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-[#0B1E3D] shadow-xl lg:col-span-7 min-h-[360px] flex flex-col justify-between">
            {/* Illustrative Vector Street Grid */}
            <svg
              viewBox="0 0 800 500"
              className="absolute inset-0 h-full w-full object-cover opacity-35"
              aria-hidden="true"
            >
              <defs>
                <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
                  <path
                    d="M 60 0 L 0 0 0 60"
                    fill="none"
                    stroke="#60A5FA"
                    strokeWidth="0.7"
                    opacity="0.35"
                  />
                </pattern>
              </defs>
              <rect width="800" height="500" fill="url(#grid)" />
              {/* Stylized Bay / Coastline of Vitória */}
              <path
                d="M 0 380 Q 180 330 340 390 T 680 350 L 800 370 L 800 500 L 0 500 Z"
                fill="#1E3A8A"
                opacity="0.55"
              />
              {/* Main Avenues */}
              <path d="M 60 120 L 740 240" stroke="#93C5FD" strokeWidth="5" opacity="0.5" />
              <path d="M 220 40 L 420 440" stroke="#93C5FD" strokeWidth="4" opacity="0.4" />
              <path d="M 480 40 L 340 430" stroke="#F43F5E" strokeWidth="3" strokeDasharray="8 6" opacity="0.6" />
              {/* Delivery Radius */}
              <circle cx="400" cy="215" r="130" fill="#E61E43" opacity="0.12" stroke="#F43F5E" strokeWidth="1.5" strokeDasharray="6 6" />
              <circle cx="400" cy="215" r="65" fill="#E61E43" opacity="0.18" />
            </svg>

            {/* Top Demo Map Badge */}
            <div className="relative z-10 flex items-center justify-between p-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#061226] shadow">
                <Info className="h-3.5 w-3.5" />
                Mapa Ilustrativo • Endereço Demonstrativo
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                Vitória - ES
              </span>
            </div>

            {/* Center Pin */}
            <div className="relative z-10 flex flex-col items-center justify-center px-6 py-8 text-center">
              <div className="relative">
                <span className="absolute inset-0 rounded-full bg-[#E61E43] animate-pulse-ring" />
                <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#E61E43] text-white shadow-2xl ring-4 ring-white/25">
                  <MapPin className="h-7 w-7" />
                </div>
              </div>
              <div className="mt-4 rounded-2xl bg-[#061226]/90 px-5 py-3.5 text-white shadow-xl backdrop-blur-md ring-1 ring-white/15">
                <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  Endereço Fictício para Demonstração
                </p>
                <p className="mt-0.5 font-display text-base font-extrabold sm:text-lg">
                  {STORE_INFO.demoAddress}
                </p>
                <p className="mt-1 text-xs text-blue-200/80">
                  Este endereço é exclusivamente demonstrativo e não representa uma loja física real.
                </p>
              </div>
            </div>

            {/* Bottom Map Legend */}
            <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#061226]/70 px-5 py-3 text-xs text-blue-100 backdrop-blur-sm">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-[#F43F5E]" />
                Raio de entrega rápida: {STORE_INFO.deliveryEstimate}
              </span>
              <span>Retirada no balcão disponível (ambiente demo)</span>
            </div>
          </div>

          {/* Right: Info Cards */}
          <div className="flex flex-col gap-5 lg:col-span-5">
            {/* Address Card */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0B1E3D] text-white">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <span className="inline-block rounded bg-amber-100 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-900">
                    Endereço Demonstrativo
                  </span>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#0B1E3D]">
                    Ponto de Retirada & Central
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-slate-800">
                    {STORE_INFO.demoAddress}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    Endereço fictício utilizado apenas para fins de demonstração do layout.
                  </p>
                </div>
              </div>
            </div>

            {/* Opening Hours Card */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E61E43] text-white">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="w-full">
                  <h3 className="font-display text-lg font-bold text-[#0B1E3D]">
                    Horário de Funcionamento
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm">
                    {STORE_INFO.hours.map((item) => (
                      <li
                        key={item.days}
                        className="flex items-center justify-between border-b border-slate-200/70 pb-1.5 last:border-0 last:pb-0"
                      >
                        <span className="text-slate-600">{item.days}</span>
                        <span className="font-bold text-[#0B1E3D]">{item.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Contact / WhatsApp Card */}
            <div className="rounded-2xl border border-slate-200 bg-[#0B1E3D] p-6 text-white">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-200/80">
                    Televendas & Pedidos no WhatsApp
                  </p>
                  <p className="font-display text-xl font-extrabold text-white">
                    {STORE_INFO.whatsappDisplay}
                  </p>
                </div>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-3 text-sm font-extrabold text-white transition hover:bg-emerald-600"
              >
                <MessageCircle className="h-4 w-4" />
                Falar agora pelo WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
