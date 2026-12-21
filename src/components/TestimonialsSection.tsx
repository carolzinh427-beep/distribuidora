import React, { useState } from 'react';
import { Star, Mail, MessageCircle, Check, User } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

type DrinkVisualType = 'beer' | 'gin' | 'cocktail' | 'sparkling' | 'whisky';

interface TestimonialItem {
  id: string;
  text: string;
  name: string;
  since: string;
  sleeveBg: string;
  drinkType: DrinkVisualType;
}

const HOME_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    text: 'Excelente! Bebidas sempre geladas e entrega super pontual.',
    name: 'Felipe S.',
    since: 'Cliente desde 05/08/2025',
    sleeveBg: 'bg-[#0B1E3D] text-white',
    drinkType: 'beer',
  },
  {
    id: 't2',
    text: 'Tudo certo na compra e entrega, tudo muito rápido obrigado.',
    name: 'Flavio K.',
    since: 'Cliente desde 21/07/2025',
    sleeveBg: 'bg-white text-[#0B1E3D]',
    drinkType: 'gin',
  },
  {
    id: 't3',
    text: 'Chegou tudo direitinho e realmente rápido. Em menos de 1h.',
    name: 'José L.',
    since: 'Cliente desde 23/09/2025',
    sleeveBg: 'bg-[#061226] text-white',
    drinkType: 'cocktail',
  },
  {
    id: 't4',
    text: 'Os combos salvam todo fim de semana! Preço justo e atendimento nota 10.',
    name: 'Marina R.',
    since: 'Cliente desde 12/04/2025',
    sleeveBg: 'bg-white text-[#0B1E3D]',
    drinkType: 'sparkling',
  },
  {
    id: 't5',
    text: 'Uso o Imperial Recorrente para o meu bar e nunca mais falhou reposição.',
    name: 'Rafael M.',
    since: 'Cliente desde 02/11/2024',
    sleeveBg: 'bg-[#0B1E3D] text-white',
    drinkType: 'whisky',
  },
];

function PeekDrinkIllustration({ type }: { type: DrinkVisualType }) {
  if (type === 'beer') {
    return (
      <svg viewBox="0 0 120 180" className="h-40 w-28 drop-shadow-xl" aria-hidden="true">
        {/* Caneca de cerveja gelada */}
        <path
          d="M84 62 H100 C108 62 112 68 112 76 V116 C112 124 108 130 100 130 H84"
          fill="none"
          stroke="#CBD5E1"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <rect x="24" y="48" width="64" height="106" rx="8" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="3" />
        <rect x="30" y="64" width="52" height="84" rx="4" fill="#F59E0B" />
        {/* Espuma cremosa */}
        <path
          d="M22 52 C22 36 38 30 48 38 C56 26 78 28 84 42 C94 42 94 58 84 64 L26 64 C18 62 18 54 22 52 Z"
          fill="#FFFFFF"
          stroke="#E2E8F0"
          strokeWidth="2"
        />
        <circle cx="44" cy="94" r="3" fill="#FEF3C7" opacity="0.85" />
        <circle cx="62" cy="116" r="2.5" fill="#FEF3C7" opacity="0.85" />
        <circle cx="52" cy="132" r="2" fill="#FEF3C7" opacity="0.85" />
      </svg>
    );
  }

  if (type === 'gin') {
    return (
      <svg viewBox="0 0 120 180" className="h-40 w-28 drop-shadow-xl" aria-hidden="true">
        {/* Taça Balon Gin Tônica com limão e gelo */}
        <line x1="72" y1="22" x2="54" y2="86" stroke="#E61E43" strokeWidth="4" strokeLinecap="round" />
        <circle cx="80" cy="48" r="14" fill="#84CC16" stroke="#ECFCCB" strokeWidth="3" />
        <path
          d="M24 44 H96 C96 86 80 108 60 108 C40 108 24 86 24 44 Z"
          fill="#E0F2FE"
          stroke="#38BDF8"
          strokeWidth="3"
        />
        <rect x="40" y="56" width="16" height="16" rx="3" fill="#FFFFFF" opacity="0.85" transform="rotate(-12 48 64)" />
        <rect x="60" y="68" width="16" height="16" rx="3" fill="#FFFFFF" opacity="0.85" transform="rotate(14 68 76)" />
        <line x1="60" y1="108" x2="60" y2="156" stroke="#94A3B8" strokeWidth="5" />
        <ellipse cx="60" cy="158" rx="24" ry="6" fill="#CBD5E1" />
      </svg>
    );
  }

  if (type === 'cocktail') {
    return (
      <svg viewBox="0 0 120 180" className="h-40 w-28 drop-shadow-xl" aria-hidden="true">
        {/* Taça Martini / Drink Vermelho vibrante */}
        <line x1="78" y1="24" x2="58" y2="72" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" />
        <circle cx="71" cy="42" r="7" fill="#16A34A" />
        <polygon points="18,44 102,44 60,104" fill="#E61E43" stroke="#0B1E3D" strokeWidth="3" />
        <polygon points="28,50 92,50 60,96" fill="#F43F5E" opacity="0.8" />
        <line x1="60" y1="104" x2="60" y2="156" stroke="#0B1E3D" strokeWidth="5" />
        <ellipse cx="60" cy="158" rx="24" ry="6" fill="#0B1E3D" />
      </svg>
    );
  }

  if (type === 'sparkling') {
    return (
      <svg viewBox="0 0 120 180" className="h-40 w-28 drop-shadow-xl" aria-hidden="true">
        {/* Taça Flûte de Espumante com borbulhas */}
        <path
          d="M42 28 H78 L72 104 C70 112 50 112 48 104 Z"
          fill="#FEF9C3"
          stroke="#EAB308"
          strokeWidth="3"
        />
        <circle cx="56" cy="54" r="2.5" fill="#FFFFFF" />
        <circle cx="65" cy="70" r="2" fill="#FFFFFF" />
        <circle cx="58" cy="86" r="2.5" fill="#FFFFFF" />
        <circle cx="62" cy="42" r="2" fill="#FFFFFF" />
        <line x1="60" y1="110" x2="60" y2="156" stroke="#94A3B8" strokeWidth="4.5" />
        <ellipse cx="60" cy="158" rx="22" ry="5.5" fill="#CBD5E1" />
      </svg>
    );
  }

  // Whisky on the rocks
  return (
    <svg viewBox="0 0 120 180" className="h-40 w-28 drop-shadow-xl" aria-hidden="true">
      <polygon points="24,58 96,58 88,150 32,150" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="3" />
      <polygon points="29,88 91,88 86,144 34,144" fill="#B45309" />
      <rect x="44" y="96" width="26" height="26" rx="4" fill="#FDE68A" opacity="0.6" transform="rotate(-10 57 109)" />
      <circle cx="76" cy="96" r="9" fill="#FB923C" opacity="0.9" />
    </svg>
  );
}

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

        {/* Album Rail com Drinks saindo de dentro dos cards (desktop e mobile) */}
        <div className="mt-10 flex items-center justify-start overflow-x-auto pb-10 pt-8 no-scrollbar lg:justify-center lg:overflow-visible">
          <div className="flex items-center px-6 lg:px-10">
            {HOME_TESTIMONIALS.map((item, idx) => {
              const isActive = activeIndex === idx;
              const offset = idx - activeIndex;
              const isDarkSleeve = item.sleeveBg.includes('text-white');

              const rotateDeg = isActive ? 0 : offset * 3;
              const translateY = isActive ? -12 : Math.abs(offset) * 5;

              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onFocus={() => setActiveIndex(idx)}
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    transform: `translateY(${translateY}px) rotate(${rotateDeg}deg) scale(${
                      isActive ? 1.04 : 0.96
                    })`,
                    zIndex: isActive ? 30 : 20 - Math.abs(offset),
                  }}
                  className={`group relative flex h-[250px] w-[225px] shrink-0 cursor-pointer text-left transition-all duration-500 ease-out focus:outline-none sm:h-[265px] sm:w-[245px] ${
                    idx > 0 ? '-ml-8 sm:-ml-10 lg:-ml-12' : ''
                  } ${isActive ? 'ml-2 mr-24 sm:ml-6 sm:mr-28 lg:ml-6 lg:mr-32' : ''}`}
                >
                  {/* Drink estilizado saindo de dentro do card (visível no desktop e mobile) */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1/2 right-0 z-0 -translate-y-1/2 transition-all duration-500 ease-out ${
                      isActive
                        ? 'translate-x-[88%] rotate-6 scale-105 opacity-100'
                        : 'translate-x-0 rotate-0 scale-90 opacity-0'
                    }`}
                  >
                    <PeekDrinkIllustration type={item.drinkType} />
                  </div>

                  {/* Capa quadrada do depoimento */}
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
