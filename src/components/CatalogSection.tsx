import React, { useMemo, useState } from 'react';
import {
  SlidersHorizontal,
  SearchX,
  Beer,
  Wine,
  Sparkles,
  Zap,
  CupSoda,
  Droplets,
  Citrus,
  Snowflake,
  GlassWater,
  Flame,
  LayoutGrid,
} from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import type { AgeStatus, CategoryId, Product } from '../types';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  products: Product[];
  selectedFilter: 'all' | 'destilados' | CategoryId;
  onSelectFilter: (filter: 'all' | 'destilados' | CategoryId) => void;
  searchQuery: string;
  onClearSearch: () => void;
  onOpenModal: (product: Product) => void;
  onAddToCart: (product: Product, qty?: number) => void;
  ageStatus: AgeStatus;
}

const CATEGORY_ICONS: Record<CategoryId, React.ComponentType<{ className?: string }>> = {
  cervejas: Beer,
  vodkas: GlassWater,
  whiskys: Flame,
  gin: Sparkles,
  vinhos: Wine,
  espumantes: Sparkles,
  energeticos: Zap,
  refrigerantes: CupSoda,
  aguas: Droplets,
  sucos: Citrus,
  'gelo-acessorios': Snowflake,
};

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'discount';

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  selectedFilter,
  onSelectFilter,
  searchQuery,
  onClearSearch,
  onOpenModal,
  onAddToCart,
  ageStatus,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [onlyChilled, setOnlyChilled] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = products.filter((p) => {
      if (selectedFilter === 'destilados') {
        if (!['vodkas', 'whiskys', 'gin'].includes(p.category)) return false;
      } else if (selectedFilter !== 'all') {
        if (p.category !== selectedFilter) return false;
      }

      if (onlyChilled && !p.chilled) return false;

      if (q) {
        const haystack = [
          p.name,
          p.shortDescription,
          p.category,
          p.origin,
          p.manufacturer,
          p.volume,
          ...p.flavorProfile,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'discount') {
      const disc = (p: Product) =>
        p.originalPrice && p.originalPrice > p.price
          ? (p.originalPrice - p.price) / p.originalPrice
          : 0;
      sorted.sort((a, b) => disc(b) - disc(a));
    }
    return sorted;
  }, [products, selectedFilter, searchQuery, sortBy, onlyChilled]);

  const countByCategory = useMemo(() => {
    const map: Record<string, number> = {};
    for (const p of products) {
      map[p.category] = (map[p.category] || 0) + 1;
    }
    return map;
  }, [products]);

  return (
    <section id="catalogo" className="scroll-mt-24 bg-slate-50 py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#E61E43]">
              Catálogo Completo
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#0B1E3D] sm:text-4xl">
              Escolha Suas Bebidas
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Clique em qualquer produto para ver ficha técnica completa, origem, teor alcoólico e
              dicas de consumo.
            </p>
          </div>

          {/* Sort & Filter Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setOnlyChilled((v) => !v)}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition ${
                onlyChilled
                  ? 'border-sky-500 bg-sky-50 text-sky-700'
                  : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
              }`}
            >
              <Snowflake className="h-3.5 w-3.5" />
              Somente Geladas
            </button>

            <div className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#E61E43]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="cursor-pointer bg-transparent font-bold text-[#0B1E3D] focus:outline-none"
                aria-label="Ordenar bebidas"
              >
                <option value="featured">Mais relevantes</option>
                <option value="price-asc">Menor preço</option>
                <option value="price-desc">Maior preço</option>
                <option value="discount">Maiores descontos</option>
              </select>
            </div>
          </div>
        </div>

        {/* Horizontal Category Bar (Delivery Direto inspired) */}
        <div className="mt-7 flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
          <button
            type="button"
            onClick={() => onSelectFilter('all')}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
              selectedFilter === 'all'
                ? 'bg-[#0B1E3D] text-white shadow-md shadow-[#0B1E3D]/20'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0B1E3D]/40 hover:text-[#0B1E3D]'
            }`}
          >
            <LayoutGrid className="h-4 w-4" />
            Todas ({products.length})
          </button>

          <button
            type="button"
            onClick={() => onSelectFilter('destilados')}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
              selectedFilter === 'destilados'
                ? 'bg-[#E61E43] text-white shadow-md shadow-rose-600/20'
                : 'border border-slate-200 bg-white text-slate-700 hover:border-[#E61E43]/40 hover:text-[#E61E43]'
            }`}
          >
            <Flame className="h-4 w-4" />
            Destilados
          </button>

          {CATEGORIES.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id];
            const active = selectedFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectFilter(cat.id)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition-all ${
                  active
                    ? 'bg-[#0B1E3D] text-white shadow-md shadow-[#0B1E3D]/20'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-[#0B1E3D]/40 hover:text-[#0B1E3D]'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-[#F43F5E]' : 'text-slate-400'}`} />
                {cat.name}
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {countByCategory[cat.id] || 0}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Search Feedback */}
        {searchQuery.trim() && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-[#0B1E3D]">
            <span>
              Exibindo <strong>{filteredProducts.length}</strong> resultado(s) para{' '}
              <strong>"{searchQuery}"</strong>
            </span>
            <button
              type="button"
              onClick={onClearSearch}
              className="cursor-pointer text-xs font-bold text-[#E61E43] underline hover:text-[#C81235]"
            >
              Limpar pesquisa
            </button>
          </div>
        )}

        {/* Underage Notice Banner */}
        {ageStatus === 'underage' && (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-xs font-semibold text-amber-900">
            Modo restrito ativo: bebidas alcoólicas estão bloqueadas para compra. Você pode navegar
            e adicionar livremente refrigerantes, energéticos, águas, sucos e gelo.
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onOpenModal={onOpenModal}
                onAddToCart={onAddToCart}
                isRestricted={ageStatus === 'underage' && product.isAlcoholic}
              />
            ))}
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
            <SearchX className="h-12 w-12 text-slate-300" />
            <h3 className="mt-4 font-display text-xl font-bold text-[#0B1E3D]">
              Nenhuma bebida encontrada
            </h3>
            <p className="mt-1.5 max-w-md text-sm text-slate-500">
              Não encontramos produtos com os filtros selecionados. Tente outro termo ou limpe os
              filtros para ver todo o catálogo.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectFilter('all');
                setOnlyChilled(false);
                onClearSearch();
              }}
              className="mt-5 cursor-pointer rounded-xl bg-[#0B1E3D] px-5 py-2.5 text-xs font-bold uppercase tracking-wide text-white transition hover:bg-[#132C56]"
            >
              Mostrar todas as bebidas
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
