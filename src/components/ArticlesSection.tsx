import React from 'react';
import { ChevronRight } from 'lucide-react';
import { ARTICLES } from '../data/articles';
import type { ActiveRoute } from '../types';
import { NewsletterBar } from './NewsletterBar';

interface ArticlesSectionProps {
  onNavigate: (route: ActiveRoute) => void;
}

export const ArticlesSection: React.FC<ArticlesSectionProps> = ({ onNavigate }) => {
  return (
    <section className="bg-white pt-10">
      <div className="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-black uppercase tracking-tight text-[#0B1E3D] sm:text-3xl">
          Artigos
        </h2>

        <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ARTICLES.map((article) => (
            <article
              key={article.slug}
              onClick={() => onNavigate(`/artigos/${article.slug}`)}
              className="group flex cursor-pointer flex-col overflow-hidden border border-slate-200 bg-white transition hover:-translate-y-1 hover:border-[#0B1E3D] hover:shadow-xl hover:shadow-[#0B1E3D]/10"
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <img
                  src={article.coverImage}
                  alt={article.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-base font-extrabold leading-snug text-[#0B1E3D] transition-colors group-hover:text-[#E61E43]">
                  {article.title}
                </h3>

                <p className="mt-2.5 flex-1 text-xs leading-relaxed text-slate-600 line-clamp-4">
                  {article.excerpt}
                </p>

                <span className="mt-4 inline-flex items-center gap-1 text-xs font-extrabold text-[#0B1E3D] transition group-hover:text-[#E61E43]">
                  Continue lendo
                  <ChevronRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Faixa vermelha de cadastro de e-mail para novidades logo abaixo */}
      <NewsletterBar />
    </section>
  );
};
