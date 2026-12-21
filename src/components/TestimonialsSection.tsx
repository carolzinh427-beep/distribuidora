import React, { useState } from 'react';
import { Star, Mail, MessageCircle, Check, User } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

interface TestimonialItem {
  id: string;
  text: string;
  name: string;
  since: string;
  accent: string;
  sleeveBg: string;
  labelTag: string;
}

const HOME_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    text: 'Excelente! Bebidas sempre geladas e entrega super pontual.',
    name: 'Felipe S.',
    since: 'Cliente desde 05/08/2025',
    accent: '#E61E43',
    sleeveBg: 'bg-[#0B1E3D] text-white',
    labelTag: '5.0 ★',
  },
  {
    id: 't2',
    text: 'Tudo certo na compra e entrega, tudo muito rápido obrigado.',
    name: 'Flavio K.',
    since: 'Cliente desde 21/07/2025',
    accent: '#0284C7',
    sleeveBg: 'bg-white text-[#0B1E3D]',
    labelTag: 'RÁPIDO',
  },
  {
    id: 't3',
    text: 'Chegou tudo direitinho e realmente rápido. Em menos de 1h.',
    name: 'José L.',
    since: 'Cliente desde 23/09/2025',
    accent: '#E61E43',
    sleeveBg: 'bg-[#061226] text-white',
    labelTag: 'GELADA',
  },
  {
    id: 't4',
    text: 'Os combos salvam todo fim de semana! Preço justo e atendimento nota 10.',
    name: 'Marina R.',
    since: 'Cliente desde 12/04/2025',
    accent: '#0B1E3D',
    sleeveBg: 'bg-white text-[#0B1E3D]',
    labelTag: 'COMBOS',
  },
  {
    id: 't5',
    text: 'Uso o Imperial Recorrente para o meu bar e nunca mais falhou reposição.',
    name: 'Rafael M.',
    since: 'Cliente desde 02/11/2024',
    accent: '#E61E43',
    sleeveBg: 'bg-[#0B1E3D] text-white',
    labelTag: 'PRO',
  },
];

export const TestimonialsSection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(2);
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [email, setEmail] = useState('');
  const [saved, setSaved] = useState(false);

  const whatsappUrl = `https://wa.me/${STORE_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Olá! Gostaria de cadastrar meu WhatsApp para receber ofertas exclusivas da Distribuidora Imperial.'
  )}`;

  const handleSaveEmail = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      const existing = JSON.parse(localStorage.getItem('imperial_newsletter_emails') || '[]');
      localStorage.setItem(
        'imperial_newsletter_emails',
        JSON.stringify([
          { name: 'Cliente', email: email.trim().toLowerCase(), createdAt: new Date().toISOString() },
          ...existing,
        ])
      );
    } catch {
      // ignore
    }
    setSaved(true);
    setEmail('');
  };

  return (
    <section className="overflow-hidden bg-white pt-10">
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-end">
          <h2 className="font-display text-2xl font-black uppercase tracking-tight text-[#0B1E3D] sm:text-3xl">
            O que os clientes dizem
          </h2>
          <p className="text-xs font-semibold text-slate-400">
            Passe o mouse ou toque em um card para abrir
          </p>
        </div>

        {/* Album Rail: Leque interativo de sleeves com disco oculto que desliza para fora */}
        <div className="mt-10 flex items-center justify-start overflow-x-auto pb-8 pt-6 no-scrollbar md:justify-center md:overflow-visible">
          <div className="flex items-center px-4 md:px-0">
            {HOME_TESTIMONIALS.map((item, idx) => {
              const isActive = activeIndex === idx;
              const offset = idx - activeIndex;
              const isDarkSleeve = item.sleeveBg.includes('text-white');

              // Rotação suave em leque quando não está focado
              const rotateDeg = isActive ? 0 : offset * 3.5;
              const translateY = isActive ? -14 : Math.abs(offset) * 6;

              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    transform: `translateY(${translateY}px) rotate(${rotateDeg}deg) scale(${
                      isActive ? 1.05 : 0.96
                    })`,
                    zIndex: isActive ? 30 : 20 - Math.abs(offset),
                  }}
                  className={`group relative flex h-[250px] w-[230px] shrink-0 cursor-pointer text-left transition-all duration-500 ease-out focus:outline-none sm:h-[265px] sm:w-[250px] ${
                    idx > 0 ? '-ml-10 sm:-ml-12 md:-ml-14' : ''
                  } ${isActive ? 'mx-4 sm:mx-8 md:mx-10' : ''}`}
                >
                  {/* Disco de vinil / bolacha escondida dentro da capa que desliza ao ativar */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1/2 right-0 flex h-[200px] w-[200px] -translate-y-1/2 items-center justify-center rounded-full bg-[#061226] shadow-xl ring-1 ring-white/15 transition-all duration-500 ease-out ${
                      isActive
                        ? 'translate-x-14 opacity-100 sm:translate-x-16'
                        : 'translate-x-2 opacity-60'
                    }`}
                    style={{
                      backgroundImage:
                        'repeating-radial-gradient(circle at center, #061226 0px, #061226 5px, #132C56 6px, #061226 7px)',
                    }}
                  >
                    <div
                      className={`flex h-16 w-16 flex-col items-center justify-center rounded-full text-center text-white shadow-inner ${
                        isActive ? 'animate-slow-spin' : ''
                      }`}
                      style={{ backgroundColor: item.accent }}
                    >
                      <span className="font-display text-[9px] font-black uppercase tracking-widest">
                        {item.labelTag}
                      </span>
                      <span className="mt-0.5 h-2 w-2 rounded-full bg-[#061226]" />
                    </div>
                  </div>

                  {/* Capa (Sleeve) quadrada do depoimento */}
                  <div
                    className={`relative z-10 flex h-full w-full flex-col justify-between border p-5 shadow-xl transition-colors duration-300 ${
                      item.sleeveBg
                    } ${
                      isActive
                        ? 'border-[#E61E43] shadow-2xl shadow-[#0B1E3D]/25'
                        : 'border-slate-300'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-0.5 text-[#E61E43]">
                          {Array.from({ length: 5 }).map((_, sIdx) => (
                            <Star key={sIdx} className="h-3.5 w-3.5 fill-current" />
                          ))}
                        </div>
                        <span
                          className={`text-[10px] font-extrabold uppercase tracking-widest ${
                            isDarkSleeve ? 'text-blue-200/70' : 'text-slate-400'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                      </div>

                      <p
                        className={`mt-4 text-sm font-medium leading-relaxed ${
                          isDarkSleeve ? 'text-blue-50' : 'text-[#0B1E3D]'
                        }`}
                      >
                        "{item.text}"
                      </p>
                    </div>

                    <div
                      className={`flex items-center gap-3 border-t pt-3.5 ${
                        isDarkSleeve ? 'border-white/15' : 'border-slate-200'
                      }`}
                    >
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#E61E43] text-white">
                        <User className="h-4 w-4" />
                      </div>
                      <div className="min-w-0">
                        <p
                          className={`truncate font-display text-sm font-extrabold ${
                            isDarkSleeve ? 'text-white' : 'text-[#0B1E3D]'
                          }`}
                        >
                          {item.name}
                        </p>
                        <p
                          className={`truncate text-[11px] ${
                            isDarkSleeve ? 'text-blue-200/70' : 'text-slate-400'
                          }`}
                        >
                          {item.since}
                        </p>
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Faixa Vermelha: Receba nossas ofertas onde preferir */}
      <div className="bg-[#E61E43] py-10 text-center text-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <h3 className="font-display text-2xl font-black tracking-tight sm:text-3xl">
            Receba nossas ofertas onde preferir
          </h3>
          <p className="mt-2 text-sm text-rose-100">
            No seu e-mail ou no WhatsApp. Você escolhe.
          </p>

          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => {
                setShowEmailForm((v) => !v);
                setSaved(false);
              }}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[#0B1E3D] px-8 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#061226] sm:w-auto"
            >
              <Mail className="h-4 w-4" />
              Cadastrar e-mail
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 bg-[#0B1E3D] px-8 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#061226] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              Cadastrar WhatsApp
            </a>
          </div>

          {showEmailForm && (
            <form
              onSubmit={handleSaveEmail}
              className="mx-auto mt-5 flex max-w-md flex-col gap-2 sm:flex-row"
            >
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Digite seu e-mail"
                className="flex-1 bg-white px-4 py-3 text-sm text-[#0B1E3D] focus:outline-none"
              />
              <button
                type="submit"
                className="cursor-pointer bg-[#061226] px-6 py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#0B1E3D]"
              >
                Salvar
              </button>
            </form>
          )}

          {saved && (
            <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-white">
              <Check className="h-4 w-4" />
              E-mail cadastrado com sucesso!
            </p>
          )}
        </div>
      </div>
    </section>
  );
};
