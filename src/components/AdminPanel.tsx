import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  RotateCcw,
  Save,
  ArrowLeft,
  Package,
  Search,
  Edit3,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import type { CategoryId, Product } from '../types';
import { formatCurrency } from '../utils/format';

interface AdminPanelProps {
  products: Product[];
  onUpdateProduct: (updated: Product) => void;
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onResetCatalog: () => void;
  onBackToStore: () => void;
}

const EMPTY_PRODUCT: Omit<Product, 'id'> = {
  name: '',
  category: 'cervejas',
  shortDescription: '',
  fullDescription: '',
  origin: 'Brasil',
  manufacturer: '',
  volume: '',
  abv: null,
  isAlcoholic: true,
  flavorProfile: ['Equilibrado'],
  servingSuggestions: 'Sirva bem gelada.',
  price: 0,
  originalPrice: undefined,
  image: 'https://images.unsplash.com/photo-1618885472179-5e474019f2a9?auto=format&fit=crop&w=800&q=80',
  badge: '',
  isWeeklyDeal: false,
  isCombo: false,
  chilled: true,
  inStock: true,
};

export const AdminPanel: React.FC<AdminPanelProps> = ({
  products,
  onUpdateProduct,
  onAddProduct,
  onDeleteProduct,
  onResetCatalog,
  onBackToStore,
}) => {
  const [filterText, setFilterText] = useState('');
  const [editing, setEditing] = useState<Product | null>(null);
  const [creating, setCreating] = useState(false);
  const [draft, setDraft] = useState<Omit<Product, 'id'>>(EMPTY_PRODUCT);

  const visibleProducts = products.filter((p) => {
    const q = filterText.trim().toLowerCase();
    if (!q) return true;
    return p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
  });

  const openCreate = () => {
    setDraft(EMPTY_PRODUCT);
    setEditing(null);
    setCreating(true);
  };

  const openEdit = (product: Product) => {
    setEditing(product);
    setCreating(false);
    const { id: _id, ...rest } = product;
    setDraft(rest);
  };

  const handleSaveForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.name.trim() || draft.price <= 0) return;

    if (editing) {
      onUpdateProduct({
        ...draft,
        id: editing.id,
        fullDescription: draft.fullDescription || draft.shortDescription,
      });
      setEditing(null);
    } else {
      onAddProduct({
        ...draft,
        id: `custom-${Date.now()}`,
        fullDescription: draft.fullDescription || draft.shortDescription,
      });
      setCreating(false);
    }
  };

  return (
    <section className="min-h-[80vh] bg-slate-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <button
              type="button"
              onClick={onBackToStore}
              className="mb-2 inline-flex cursor-pointer items-center gap-1.5 text-xs font-bold text-[#0B1E3D] hover:text-[#E61E43]"
            >
              <ArrowLeft className="h-4 w-4" />
              Voltar para a vitrine
            </button>
            <h1 className="font-display text-2xl font-black text-[#0B1E3D] sm:text-3xl">
              Painel de Gerenciamento de Produtos e Preços
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Edite preços, promoções, estoque ou cadastre novas bebidas. As alterações refletem
              imediatamente no site.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onResetCatalog}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100"
            >
              <RotateCcw className="h-4 w-4" />
              Restaurar Padrão
            </button>
            <button
              type="button"
              onClick={openCreate}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#E61E43] px-4 py-2.5 text-xs font-extrabold uppercase tracking-wide text-white shadow hover:bg-[#C81235]"
            >
              <Plus className="h-4 w-4" />
              Novo Produto
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4">
          <div className="relative flex-1 max-w-md">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filtrar por nome ou categoria..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-[#0B1E3D] focus:bg-white focus:outline-none"
            />
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500">
            <Package className="h-4 w-4 text-[#0B1E3D]" />
            {visibleProducts.length} produtos cadastrados
          </span>
        </div>

        {/* Table */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="border-b border-slate-200 bg-[#0B1E3D] text-xs uppercase tracking-wider text-white">
              <tr>
                <th className="px-4 py-3.5">Produto</th>
                <th className="px-4 py-3.5">Categoria</th>
                <th className="px-4 py-3.5">Preço Atual</th>
                <th className="px-4 py-3.5">Preço Anterior</th>
                <th className="px-4 py-3.5">Oferta</th>
                <th className="px-4 py-3.5">Estoque</th>
                <th className="px-4 py-3.5 text-right">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleProducts.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-11 w-11 rounded-lg object-cover bg-slate-100"
                      />
                      <div>
                        <p className="font-bold text-[#0B1E3D]">{product.name}</p>
                        <p className="text-xs text-slate-400">{product.volume}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs font-semibold uppercase text-slate-600">
                    {product.category}
                  </td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      step="0.10"
                      min="0"
                      value={product.price}
                      onChange={(e) =>
                        onUpdateProduct({
                          ...product,
                          price: Math.max(0, Number(e.target.value)),
                        })
                      }
                      className="w-24 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-extrabold text-[#0B1E3D] focus:border-[#E61E43] focus:outline-none"
                    />
                  </td>
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {product.originalPrice ? formatCurrency(product.originalPrice) : '—'}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateProduct({ ...product, isWeeklyDeal: !product.isWeeklyDeal })
                      }
                      className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        product.isWeeklyDeal
                          ? 'bg-rose-100 text-[#E61E43]'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {product.isWeeklyDeal ? 'Em Oferta' : 'Normal'}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => onUpdateProduct({ ...product, inStock: !product.inStock })}
                      className={`cursor-pointer rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        product.inStock
                          ? 'bg-emerald-100 text-emerald-700'
                          : 'bg-slate-200 text-slate-600'
                      }`}
                    >
                      {product.inStock ? 'Disponível' : 'Esgotado'}
                    </button>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEdit(product)}
                        className="cursor-pointer rounded-lg p-2 text-slate-500 hover:bg-blue-50 hover:text-[#0B1E3D]"
                        aria-label={`Editar ${product.name}`}
                      >
                        <Edit3 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteProduct(product.id)}
                        className="cursor-pointer rounded-lg p-2 text-slate-400 hover:bg-rose-50 hover:text-[#E61E43]"
                        aria-label={`Excluir ${product.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Create / Edit Modal */}
        {(creating || editing) && (
          <div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#061226]/75 p-4 backdrop-blur-sm animate-modal-backdrop"
            onClick={() => {
              setCreating(false);
              setEditing(null);
            }}
          >
            <form
              onSubmit={handleSaveForm}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl animate-modal-content sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <h2 className="font-display text-xl font-extrabold text-[#0B1E3D]">
                  {editing ? 'Editar Produto' : 'Cadastrar Nova Bebida'}
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setCreating(false);
                    setEditing(null);
                  }}
                  className="cursor-pointer rounded-full p-1.5 text-slate-400 hover:bg-slate-100"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-slate-700">Nome *</label>
                  <input
                    required
                    type="text"
                    value={draft.name}
                    onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Categoria *</label>
                  <select
                    value={draft.category}
                    onChange={(e) =>
                      setDraft({ ...draft, category: e.target.value as CategoryId })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Volume *</label>
                  <input
                    required
                    type="text"
                    value={draft.volume}
                    onChange={(e) => setDraft({ ...draft, volume: e.target.value })}
                    placeholder="Ex.: 750ml, 1 Litro, Pack 6x350ml"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Preço (R$) *</label>
                  <input
                    required
                    type="number"
                    step="0.01"
                    min="0.01"
                    value={draft.price || ''}
                    onChange={(e) => setDraft({ ...draft, price: Number(e.target.value) })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Preço Anterior (opcional)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={draft.originalPrice ?? ''}
                    onChange={(e) =>
                      setDraft({
                        ...draft,
                        originalPrice: e.target.value ? Number(e.target.value) : undefined,
                      })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">Origem</label>
                  <input
                    type="text"
                    value={draft.origin}
                    onChange={(e) => setDraft({ ...draft, origin: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Teor Alcoólico (ex: 5,0%)
                  </label>
                  <input
                    type="text"
                    value={draft.abv ?? ''}
                    onChange={(e) =>
                      setDraft({ ...draft, abv: e.target.value.trim() || null })
                    }
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    URL da Imagem
                  </label>
                  <input
                    type="url"
                    value={draft.image}
                    onChange={(e) => setDraft({ ...draft, image: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1 block text-xs font-bold text-slate-700">
                    Descrição curta *
                  </label>
                  <textarea
                    required
                    rows={2}
                    value={draft.shortDescription}
                    onChange={(e) => setDraft({ ...draft, shortDescription: e.target.value })}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                </div>

                <div className="flex flex-wrap gap-4 sm:col-span-2">
                  <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700">
                    <input
                      type="checkbox"
                      checked={draft.isAlcoholic}
                      onChange={(e) => setDraft({ ...draft, isAlcoholic: e.target.checked })}
                    />
                    Bebida Alcoólica (+18)
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700">
                    <input
                      type="checkbox"
                      checked={Boolean(draft.isWeeklyDeal)}
                      onChange={(e) => setDraft({ ...draft, isWeeklyDeal: e.target.checked })}
                    />
                    Destaque em Ofertas
                  </label>
                  <label className="inline-flex items-center gap-2 text-xs font-bold text-slate-700">
                    <input
                      type="checkbox"
                      checked={Boolean(draft.chilled)}
                      onChange={(e) => setDraft({ ...draft, chilled: e.target.checked })}
                    />
                    Entrega Gelada
                  </label>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3 border-t border-slate-200 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setCreating(false);
                    setEditing(null);
                  }}
                  className="cursor-pointer rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#E61E43] px-5 py-2.5 text-xs font-extrabold uppercase text-white hover:bg-[#C81235]"
                >
                  <Save className="h-4 w-4" />
                  Salvar Produto
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};
