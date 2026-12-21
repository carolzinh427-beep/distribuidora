import React, { useState } from 'react';
import { ChevronRight, Share2, MessageCircle, Check } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import type { ActiveRoute } from '../types';
import { NewsletterBar } from './NewsletterBar';

interface ArticleDetailPageProps {
  slug: string;
  onNavigate: (route: ActiveRoute) => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({ slug, onNavigate }) => {
  const [copiedLink, setCopiedLink] = useState(false);

  const article = ARTICLES.find((a) => a.slug === slug) || ARTICLES[0];
  const otherArticles = ARTICLES.filter((a) => a.slug !== article.slug);

  const handleShareWhatsApp = () => {
    const shareText = `${article.title} — Leia na Distribuidora Imperial: ${window.location.href}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(shareText)}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="bg-white">
      {/* Faixa Hero Editorial do Artigo */}
      <section className="relative flex min-h-[260px] items-center justify-center overflow-hidden bg-[#061226] text-white sm:min-h-[340px]">
        <img
          src={article.coverImage}
          alt={article.title}
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#061226]/65 via-[#0B1E3D]/60 to-[#061226]/80" />

        <div className="relative z-10 mx-auto max-w-4xl px-4 py-14 text-center">
          <h1 className="font-brand text-3xl font-bold leading-tight text-white drop-shadow sm:text-5xl">
            {article.title}
          </h1>
        </div>
      </section>

      {/* Conteúdo + Sidebar */}
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="cursor-pointer font-semibold hover:text-[#E61E43]"
          >
            Página Inicial
          </button>
          <ChevronRight className="h-3.5 w-3.5 text-[#E61E43]" />
          <span className="font-semibold text-slate-600">{article.category}</span>
          <ChevronRight className="h-3.5 w-3.5 text-[#E61E43]" />
          <span className="font-bold text-[#0B1E3D]">{article.title}</span>
        </nav>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Coluna Principal do Artigo */}
          <article className="lg:col-span-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4 text-xs text-slate-500">
              <span>
                Por <strong className="text-[#0B1E3D]">Distribuidora Imperial</strong> •{' '}
                {article.date}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleShareWhatsApp}
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-slate-200 px-3 py-1.5 font-bold text-[#0B1E3D] transition hover:border-emerald-600 hover:bg-emerald-600 hover:text-white"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  WhatsApp
                </button>
                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-slate-200 px-3 py-1.5 font-bold text-[#0B1E3D] transition hover:border-[#0B1E3D] hover:bg-[#0B1E3D] hover:text-white"
                >
                  {copiedLink ? <Check className="h-3.5 w-3.5" /> : <Share2 className="h-3.5 w-3.5" />}
                  {copiedLink ? 'Link copiado' : 'Compartilhar'}
                </button>
              </div>
            </div>

            <div className="space-y-8">
              {article.sections.map((sec, idx) => (
                <div key={idx} className="space-y-4">
                  {sec.heading && (
                    <h2 className="font-display text-xl font-extrabold text-[#0B1E3D] sm:text-2xl">
                      {sec.heading}
                    </h2>
                  )}

                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx} className="text-sm leading-7 text-slate-700 sm:text-base">
                      {p}
                    </p>
                  ))}

                  {sec.image && (
                    <div className="my-6 overflow-hidden border border-slate-200">
                      <img
                        src={sec.image}
                        alt={sec.imageAlt || article.title}
                        className="max-h-[420px] w-full object-cover"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-10 border-t border-slate-200 pt-6">
              <button
                type="button"
                onClick={() => onNavigate('/bebidas')}
                className="cursor-pointer bg-[#E61E43] px-7 py-3.5 text-xs font-extrabold uppercase tracking-widest text-white transition hover:bg-[#C81235]"
              >
                Visitar Catálogo de Bebidas
              </button>
            </div>
          </article>

          {/* Sidebar Direita: Banner Imperial GELANDO + Posts mais lidos */}
          <aside className="space-y-8 lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('/bebidas')}
              className="flex w-full cursor-pointer flex-col items-center justify-center bg-[#0284C7] px-6 py-12 text-center text-white shadow-md transition hover:bg-[#0369A1]"
            >
              <span className="font-brand text-xs font-bold uppercase tracking-[0.16em] text-white/90">
                Distribuidora
              </span>
              <span className="mt-1 font-display text-3xl font-black uppercase tracking-wider text-white">
                IMPERIAL
              </span>
              <span className="mt-1 bg-[#0B1E3D] px-3 py-1 text-xs font-extrabold uppercase tracking-[0.2em] text-white">
                GELANDO
              </span>
            </button>

            <div className="border border-slate-200 bg-white p-5">
              <h3 className="font-display text-sm font-black uppercase tracking-wider text-[#E61E43]">
                Posts mais lidos
              </h3>

              <ul className="mt-4 divide-y divide-slate-100">
                {otherArticles.map((other) => (
                  <li key={other.slug} className="py-3 first:pt-0 last:pb-0">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/artigos/${other.slug}`)}
                      className="group flex w-full cursor-pointer items-center gap-3 text-left"
                    >
                      <img
                        src={other.coverImage}
                        alt={other.title}
                        className="h-14 w-16 shrink-0 object-cover bg-slate-100"
                      />
                      <div>
                        <p className="font-display text-xs font-bold leading-snug text-[#0B1E3D] group-hover:text-[#E61E43]">
                          {other.title}
                        </p>
                        <p className="mt-1 text-[11px] text-slate-400">{other.date}</p>
                      </div>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>

      {/* Faixa vermelha de cadastro de e-mail para novidades */}
      <NewsletterBar />
    </div>
  );
};
