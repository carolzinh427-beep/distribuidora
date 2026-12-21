import React, { useState } from 'react';
import { Star, User, Mail, MessageCircle, Check } from 'lucide-react';
import { STORE_INFO } from '../data/catalog';

const HOME_TESTIMONIALS = [
  {
    text: 'Excelente! Bebidas sempre geladas e entrega super pontual.',
    name: 'Felipe S.',
    since: 'Cliente desde 05/08/2025',
  },
  {
    text: 'Tudo certo na compra e entrega, tudo muito rápido obrigado.',
    name: 'Flavio K.',
    since: 'Cliente desde 21/07/2025',
  },
  {
    text: 'Chegou tudo direitinho e realmente rápido. Em menos de 1h.',
    name: 'José L.',
    since: 'Cliente desde 23/09/2025',
  },
];

export const TestimonialsSection: React.FC = () => {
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
    <section className="bg-white pt-10">
      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-black tracking-tight text-[#0B1E3D] sm:text-3xl">
          O que os clientes dizem
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {HOME_TESTIMONIALS.map((item) => (
            <div
              key={item.name}
              className="flex flex-col justify-between border border-slate-200 bg-white p-6 shadow-xs"
            >
              <div>
                <div className="flex items-center gap-1 text-[#E61E43]">
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#0B1E3D]">{item.text}</p>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#0284C7] text-white">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-display text-sm font-extrabold text-[#0B1E3D]">{item.name}</p>
                  <p className="text-xs text-slate-400">{item.since}</p>
                </div>
              </div>
            </div>
          ))}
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
