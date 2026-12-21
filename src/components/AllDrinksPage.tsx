import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X, ArrowLeft } from 'lucide-react';
import type { AgeStatus, Product } from '../types';
import { formatCurrency } from '../utils/format';
import { AnimatedDivider } from './AnimatedDivider';
import { MinimalProductCard } from './MinimalProductCard';

interface AllDrinksPageProps {
  products: Product[];
  onOpenModal: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number) => void;
  ageStatus: AgeStatus;
  onBackHome: () => void;
}

type GroupFilter =
  | 'todas'
  | 'combos'
  | 'promocao'
  | 'cervejas'
  | 'destilados'
  | 'vinhos-espumantes'
  | 'sem-alcool'
  | 'sucos'
  | 'aguas';

type SortOption = 'relevancia' | 'menor-preco' | 'maior-preco';

const GROUP_OPTIONS: { id: GroupFilter; label: string }[] = [
  { id: 'todas', label: 'Todas' },
  { id: 'combos', label: 'Combos' },
  { id: 'promocao', label: 'Promoções da Semana' },
  { id: 'cervejas', label: 'Cervejas' },
  { id: 'destilados', label: 'Destilados' },
  { id: 'vinhos-espumantes', label: 'Vinhos e Espumantes' },
  { id: 'sem-alcool', label: 'Sem Álcool' },
  { id: 'sucos', label: 'Sucos' },
  { id: 'aguas', label: 'Águas' },
];

function matchesGroup(product: Product, group: GroupFilter): boolean {
  if (group === 'todas') return true;
  if (group === 'combos') return Boolean(product.isCombo);
  if (group === 'promocao') {
    return Boolean(
      product.isWeeklyDeal ||
        product.isCombo ||
        (product.originalPrice && product.originalPrice > product.price)
    );
  }
  if (group === 'cervejas') return product.category === 'cervejas';
  if (group === 'destilados') return ['vodkas', 'whiskys', 'gin'].includes(product.category);
  if (group === 'vinhos-espumantes') return ['vinhos', 'espumantes'].includes(product.category);
  if (group === 'sem-alcool') {
    return ['refrigerantes', 'energeticos', 'gelo-acessorios'].includes(product.category);
  }
  if (group === 'sucos') return product.category === 'sucos';
  if (group === 'aguas') return product.category === 'aguas';
  return true;
}

export const AllDrinksPage: React.FC<AllDrinksPageProps> = ({
  products,
  onOpenModal,
  onAddToCart,
  ageStatus,
  onBackHome,
}) => {
  const [query, setQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedSuggestionProductId, setSelectedSuggestionProductId] = useState<string | null>(
    null
  );
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('todas');
  const [sortBy, setSortBy] = useState<SortOption>('relevancia');
  const [filterOpen, setFilterOpen] = useState(false);

  const comboProducts = useMemo(() => products.filter((p) => p.isCombo), [products]);

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const matchingGroups = GROUP_OPTIONS.filter(
      (g) => g.id !== 'todas' && g.label.toLowerCase().includes(q)
    ).map((g) => ({
      type: 'group' as const,
      id: g.id,
      label: g.label,
      subtitle: 'Categoria',
    }));

    const matchingProducts = products
      .filter((p) =>
        `${p.name} ${p.category} ${p.manufacturer} ${p.volume}`.toLowerCase().includes(q)
      )
      .slice(0, 6)
      .map((p) => ({
        type: 'product' as const,
        id: p.id,
        category: p.category,
        label: p.name,
        subtitle: formatCurrency(p.price),
      }));

    return [...matchingGroups, ...matchingProducts].slice(0, 7);
  }, [query, products]);

  const visibleProducts = useMemo(() => {
    let list = products.filter((p) => matchesGroup(p, groupFilter));

    if (selectedSuggestionProductId) {
      const target = products.find((p) => p.id === selectedSuggestionProductId);
      if (target) {
        list = list.filter((p) => p.id === target.id || p.category === target.category);
        list.sort((a, b) => (a.id === target.id ? -1 : b.id === target.id ? 1 : 0));
      }
    } else if (query.trim()) {
      const q = query.trim().toLowerCase();
      list = list.filter((p) =>
        `${p.name} ${p.category} ${p.manufacturer} ${p.shortDescription} ${p.volume}`
          .toLowerCase()
          .includes(q)
      );
    }

    const sorted = [...list];
    if (sortBy === 'menor-preco') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'maior-preco') sorted.sort((a, b) => b.price - a.price);
    return sorted;
  }, [products, groupFilter, query, selectedSuggestionProductId, sortBy]);

  const handleSelectSuggestion = (
    item:
      | { type: 'group'; id: GroupFilter; label: string }
      | { type: 'product'; id: string; label: string }
  ) => {
    if (item.type === 'group') {
      setGroupFilter(item.id);
      setQuery(item.label);
      setSelectedSuggestionProductId(null);
    } else {
      setQuery(item.label);
      setSelectedSuggestionProductId(item.id);
      setGroupFilter('todas');
    }
    setShowSuggestions(false);
  };

  const clearAll = () => {
    setQuery('');
    setSelectedSuggestionProductId(null);
    setGroupFilter('todas');
    setSortBy('relevancia');
  };

  const isFiltering = Boolean(
    query.trim() || selectedSuggestionProductId || groupFilter !== 'todas'
  );

  return (
    <section className="min-h-[80vh] bg-white py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onBackHome}
          className="mb-6 inline-flex cursor-pointer items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0B1E3D] transition hover:text-[#E61E43]"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar ao início
        </button>

        <div className="text-center">
          <h1 className="font-display text-3xl font-black uppercase tracking-tight text-[#0B1E3D] sm:text-4xl">
            Catálogo Completo
          </h1>
          <div className="mx-auto mt-4 max-w-xs">
            <AnimatedDivider compact />
          </div>
        </div>

        {/* Barra de pesquisa com sugestões + ícone de filtro (bordas quadradas) */}
        <div className="relative mx-auto mt-8 flex max-w-2xl items-center gap-3">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onFocus={() => setShowSuggestions(true)}
              onBlur={() => setTimeout(() => setShowSuggestions(false), 180)}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedSuggestionProductId(null);
                setShowSuggestions(true);
              }}
              placeholder="Pesquisar bebidas..."
              className="w-full border border-slate-300 bg-white py-3.5 pl-11 pr-10 text-sm text-[#0B1E3D] transition focus:border-[#0B1E3D] focus:outline-none"
              aria-label="Pesquisar bebidas"
            />
            {query && (
              <button
                type="button"
                onClick={clearAll}
                className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Limpar busca"
              >
                <X className="h-4 w-4" />
              </button>
            )}

            {showSuggestions && suggestions.length > 0 && (
              <ul className="absolute left-0 right-0 top-full z-40 mt-1 border border-slate-300 bg-white shadow-xl">
                {suggestions.map((item) => (
                  <li key={`${item.type}-${item.id}`} className="border-b border-slate-100 last:border-0">
                    <button
                      type="button"
                      onMouseDown={() => handleSelectSuggestion(item)}
                      className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-sm transition hover:bg-slate-50"
                    >
                      <span className="font-semibold text-[#0B1E3D]">{item.label}</span>
                      <span className="text-xs font-bold text-[#E61E43]">{item.subtitle}</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => setFilterOpen((v) => !v)}
              aria-label="Abrir filtros"
              className={`flex h-[50px] w-[50px] cursor-pointer items-center justify-center border transition ${
                filterOpen || groupFilter !== 'todas' || sortBy !== 'relevancia'
                  ? 'border-[#E61E43] bg-[#E61E43] text-white'
                  : 'border-slate-300 bg-white text-[#0B1E3D] hover:border-[#0B1E3D]'
              }`}
            >
              <SlidersHorizontal className="h-5 w-5" />
            </button>

            {filterOpen && (
              <div className="absolute right-0 top-full z-40 mt-1 w-72 border border-slate-300 bg-white p-5 shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <span className="font-display text-sm font-extrabold uppercase text-[#0B1E3D]">
                    Filtros
                  </span>
                  <button
                    type="button"
                    onClick={() => setFilterOpen(false)}
                    className="cursor-pointer text-slate-400 hover:text-slate-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-4">
                  <p className="mb-2 text-xs font-bold uppercase text-slate-500">Categoria</p>
                  <div className="grid grid-cols-1 gap-1.5">
                    {GROUP_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setGroupFilter(opt.id);
                          setSelectedSuggestionProductId(null);
                          setFilterOpen(false);
                        }}
                        className={`cursor-pointer px-3 py-2 text-left text-xs font-bold transition ${
                          groupFilter === opt.id
                            ? 'bg-[#0B1E3D] text-white'
                            : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-200 pt-4">
                  <p className="mb-2 text-xs font-bold uppercase text-slate-500">Ordenar por</p>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="w-full border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-[#0B1E3D] focus:outline-none"
                  >
                    <option value="relevancia">Mais relevantes</option>
                    <option value="menor-preco">Menor preço</option>
                    <option value="maior-preco">Maior preço</option>
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    clearAll();
                    setFilterOpen(false);
                  }}
                  className="mt-4 w-full cursor-pointer border border-slate-300 py-2 text-xs font-bold uppercase text-[#E61E43] hover:bg-rose-50"
                >
                  Limpar filtros
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Seção dedicada de Combos no Catálogo Completo */}
        {!isFiltering && comboProducts.length > 0 && (
          <div className="mt-12">
            <h2 className="font-display text-2xl font-black uppercase tracking-tight text-[#0B1E3D]">
              Combos
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {comboProducts.map((product) => (
                <MinimalProductCard
                  key={product.id}
                  product={product}
                  onOpenModal={onOpenModal}
                  onAddToCart={onAddToCart}
                  isRestricted={ageStatus === 'underage' && product.isAlcoholic}
                  fullWidth
                />
              ))}
            </div>

            <div className="my-12">
              <AnimatedDivider />
            </div>

            <h2 className="font-display text-2xl font-black uppercase tracking-tight text-[#0B1E3D]">
              Todas as Bebidas
            </h2>
          </div>
        )}

        {/* Grade de Produtos */}
        {visibleProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {visibleProducts.map((product) => (
              <MinimalProductCard
                key={product.id}
                product={product}
                onOpenModal={onOpenModal}
                onAddToCart={onAddToCart}
                isRestricted={ageStatus === 'underage' && product.isAlcoholic}
                fullWidth
              />
            ))}
          </div>
        ) : (
          <div className="mt-14 border border-slate-200 bg-white py-16 text-center">
            <p className="font-display text-lg font-bold text-[#0B1E3D]">
              Nenhuma bebida encontrada
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-4 cursor-pointer bg-[#0B1E3D] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#132C56]"
            >
              Ver todas as bebidas
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
