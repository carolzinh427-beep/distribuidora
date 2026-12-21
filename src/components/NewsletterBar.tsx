import React, { useState } from 'react';
import { Mail, Check } from 'lucide-react';

export const NewsletterBar: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      const existing = JSON.parse(localStorage.getItem('imperial_newsletter_emails') || '[]');
      localStorage.setItem(
        'imperial_newsletter_emails',
        JSON.stringify([
          {
            name: name.trim() || 'Cliente',
            email: email.trim().toLowerCase(),
            createdAt: new Date().toISOString(),
          },
          ...existing,
        ])
      );
    } catch {
      // ignore storage errors
    }
    setSaved(true);
    setName('');
    setEmail('');
  };

  return (
    <section className="bg-[#E61E43] py-8 text-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-2.5 text-center">
          <Mail className="h-5 w-5 shrink-0 text-white" />
          <h3 className="font-display text-base font-extrabold tracking-wide sm:text-lg">
            Cadastre seu E-mail para receber novidades e ofertas exclusivas
          </h3>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mx-auto mt-5 flex max-w-3xl flex-col gap-3 sm:flex-row"
        >
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setSaved(false);
            }}
            placeholder="Nome:"
            className="flex-1 bg-white px-4 py-3 text-sm text-[#0B1E3D] placeholder:text-slate-400 focus:outline-none"
          />
          <input
            required
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setSaved(false);
            }}
            placeholder="E-Mail:"
            className="flex-1 bg-white px-4 py-3 text-sm text-[#0B1E3D] placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="submit"
            className="cursor-pointer bg-[#0B1E3D] px-8 py-3 text-xs font-extrabold uppercase tracking-widest text-white transition hover:bg-[#061226]"
          >
            Cadastrar
          </button>
        </form>

        {saved && (
          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs font-bold text-white">
            <Check className="h-4 w-4" />
            Cadastro realizado! Você receberá nossas novidades e ofertas exclusivas.
          </p>
        )}
      </div>
    </section>
  );
};
