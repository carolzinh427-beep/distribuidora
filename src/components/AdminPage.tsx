import React, { useEffect, useState } from 'react';
import {
  Lock,
  LogOut,
  Package,
  Tag,
  Sparkles,
  Building2,
  Headphones,
  Plus,
  Trash2,
  RotateCcw,
  Save,
  X,
  Edit3,
  ExternalLink,
} from 'lucide-react';
import { AVAILABLE_COUPONS, CATEGORIES } from '../data/catalog';
import type {
  ActiveRoute,
  CategoryId,
  Coupon,
  Product,
  PromoSlide,
  SupplierLead,
} from '../types';
import { formatCurrency } from '../utils/format';

interface AdminPageProps {
  products: Product[];
  onUpdateProduct: (product: Product) => void;
  onAddProduct: (product: Product) => void;
  onDeleteProduct: (id: string) => void;
  onResetProducts: () => void;
  onBackToStore: () => void;
}

interface SacMessage {
  id: string;
  name: string;
  contact: string;
  subject: string;
  message: string;
  createdAt: string;
}

interface NewsletterEntry {
  name?: string;
  email: string;
  createdAt?: string;
  date?: string;
}

const ADMIN_CREDENTIALS = {
  email: 'admin@distribuidoraimperial.com.br',
  password: 'Imperial@2026',
};

const SESSION_KEY = 'imperial_admin_auth_session_v1';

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
  image: '/images/gelo.jpg',
  isWeeklyDeal: false,
  isCombo: false,
  chilled: true,
  inStock: true,
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const AdminPage: React.FC<AdminPageProps> = ({
  products,
  onUpdateProduct,
  onAddProduct,
  onDeleteProduct,
  onResetProducts,
  onBackToStore,
}) => {
  const [authenticated, setAuthenticated] = useState<boolean>(() => {
    try {
      return sessionStorage.getItem(SESSION_KEY) === 'ok';
    } catch {
      return false;
    }
  });

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [activeTab, setActiveTab] = useState<
    'produtos' | 'cupons' | 'promocoes' | 'fornecedores' | 'sac'
  >('produtos');

  // Produtos modal
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [draftProduct, setDraftProduct] = useState<Omit<Product, 'id'>>(EMPTY_PRODUCT);
  const [productFilter, setProductFilter] = useState('');

  // Cupons
  const [coupons, setCoupons] = useState<Coupon[]>(() =>
    readStorage<Coupon[]>('imperial_admin_coupons', AVAILABLE_COUPONS)
  );
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponDesc, setNewCouponDesc] = useState('');
  const [newCouponType, setNewCouponType] = useState<'percent' | 'fixed' | 'free_shipping'>('percent');
  const [newCouponValue, setNewCouponValue] = useState(10);
  const [newCouponMin, setNewCouponMin] = useState(50);

  // Promo Slides (carrossel embaçado da navbar)
  const [promoSlides, setPromoSlides] = useState<PromoSlide[]>(() =>
    readStorage<PromoSlide[]>('imperial_admin_promo_slides', [
      {
        id: 'slide-ofertas',
        title: 'Ofertas da Semana',
        highlight: 'ATÉ 18% OFF + CUPOM IMPERIAL10',
        subtitle: 'Cervejas geladas, destilados selecionados e combos prontos para o fim de semana.',
        ctaLabel: 'Ver mais',
        ctaRoute: '/bebidas',
        couponCode: 'IMPERIAL10',
      },
      {
        id: 'slide-frete',
        title: 'Frete Grátis & Recorrência',
        highlight: 'FRETE GRÁTIS ACIMA DE R$ 180,00',
        subtitle:
          'Ou ative o Imperial Recorrente e ganhe frete grátis a partir da 2ª entrega acima de R$ 100,00.',
        ctaLabel: 'Conhecer Recorrente',
        ctaRoute: '/recorrente',
      },
    ])
  );
  const [slideTitle, setSlideTitle] = useState('');
  const [slideHighlight, setSlideHighlight] = useState('');
  const [slideSubtitle, setSlideSubtitle] = useState('');
  const [slideCoupon, setSlideCoupon] = useState('');
  const [slideImageUrl, setSlideImageUrl] = useState('');
  const [slideRoute, setSlideRoute] = useState<ActiveRoute>('/bebidas');

  // Leads & SAC & Newsletter
  const [supplierLeads, setSupplierLeads] = useState<SupplierLead[]>(() =>
    readStorage<SupplierLead[]>('imperial_admin_supplier_leads', [])
  );
  const [sacMessages, setSacMessages] = useState<SacMessage[]>(() =>
    readStorage<SacMessage[]>('imperial_admin_sac_messages', [])
  );
  const [newsletterEmails, setNewsletterEmails] = useState<NewsletterEntry[]>(() =>
    readStorage<NewsletterEntry[]>('imperial_newsletter_emails', [])
  );

  useEffect(() => {
    localStorage.setItem('imperial_admin_coupons', JSON.stringify(coupons));
  }, [coupons]);

  useEffect(() => {
    localStorage.setItem('imperial_admin_promo_slides', JSON.stringify(promoSlides));
  }, [promoSlides]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    if (
      loginEmail.trim().toLowerCase() === ADMIN_CREDENTIALS.email &&
      loginPassword === ADMIN_CREDENTIALS.password
    ) {
      sessionStorage.setItem(SESSION_KEY, 'ok');
      setAuthenticated(true);
    } else {
      setLoginError('Credenciais inválidas. Verifique o e-mail e a senha.');
    }
  };

  const handleLogout = () => {
    sessionStorage.removeItem(SESSION_KEY);
    setAuthenticated(false);
    setLoginPassword('');
  };

  const openCreateProduct = () => {
    setEditingProductId(null);
    setDraftProduct(EMPTY_PRODUCT);
    setProductModalOpen(true);
  };

  const openEditProduct = (p: Product) => {
    setEditingProductId(p.id);
    const { id: _id, ...rest } = p;
    setDraftProduct(rest);
    setProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftProduct.name.trim() || draftProduct.price <= 0) return;
    if (editingProductId) {
      onUpdateProduct({
        ...draftProduct,
        id: editingProductId,
        fullDescription: draftProduct.fullDescription || draftProduct.shortDescription,
      });
    } else {
      onAddProduct({
        ...draftProduct,
        id: `adm-${Date.now()}`,
        fullDescription: draftProduct.fullDescription || draftProduct.shortDescription,
      });
    }
    setProductModalOpen(false);
  };

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;
    const next: Coupon = {
      code: newCouponCode.trim().toUpperCase(),
      description: newCouponDesc.trim() || `Cupom ${newCouponCode.trim().toUpperCase()}`,
      type: newCouponType,
      value: newCouponType === 'free_shipping' ? 0 : Number(newCouponValue),
      minSubtotal: Number(newCouponMin) || undefined,
    };
    setCoupons((prev) => [next, ...prev.filter((c) => c.code !== next.code)]);
    setNewCouponCode('');
    setNewCouponDesc('');
  };

  const handleAddSlide = (e: React.FormEvent) => {
    e.preventDefault();
    if (!slideTitle.trim() && !slideImageUrl.trim()) return;
    const next: PromoSlide = {
      id: `slide-${Date.now()}`,
      title: slideTitle.trim() || 'Promoção Especial',
      highlight: slideHighlight.trim() || 'OFERTA IMPERDÍVEL',
      subtitle: slideSubtitle.trim(),
      ctaLabel: 'Ver mais',
      ctaRoute: slideRoute,
      couponCode: slideCoupon.trim().toUpperCase() || undefined,
      imageUrl: slideImageUrl.trim() || undefined,
    };
    setPromoSlides((prev) => [next, ...prev]);
    setSlideTitle('');
    setSlideHighlight('');
    setSlideSubtitle('');
    setSlideCoupon('');
    setSlideImageUrl('');
  };

  const handleDeleteLead = (id: string) => {
    const next = supplierLeads.filter((l) => l.id !== id);
    setSupplierLeads(next);
    localStorage.setItem('imperial_admin_supplier_leads', JSON.stringify(next));
  };

  const handleDeleteSac = (id: string) => {
    const next = sacMessages.filter((m) => m.id !== id);
    setSacMessages(next);
    localStorage.setItem('imperial_admin_sac_messages', JSON.stringify(next));
  };

  const handleClearNewsletter = () => {
    setNewsletterEmails([]);
    localStorage.setItem('imperial_newsletter_emails', JSON.stringify([]));
  };

  // TELA DE LOGIN DO ADMIN
  if (!authenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#061226] px-4">
        <div className="w-full max-w-md border border-white/15 bg-white p-8 shadow-2xl">
          <div className="mb-6 flex flex-col items-center text-center">
            <div className="flex h-12 w-12 items-center justify-center bg-[#0B1E3D] text-[#E61E43]">
              <Lock className="h-6 w-6" />
            </div>
            <h1 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-[#0B1E3D]">
              Acesso Restrito
            </h1>
            <p className="mt-1 text-xs text-slate-500">
              Painel Administrativo — Distribuidora Imperial
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-[#0B1E3D]">
                Login (E-mail)
              </label>
              <input
                required
                type="email"
                value={loginEmail}
                onChange={(e) => setLoginEmail(e.target.value)}
                placeholder="admin@distribuidoraimperial.com.br"
                className="w-full border border-slate-300 px-3.5 py-3 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-[#0B1E3D]">
                Senha
              </label>
              <input
                required
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full border border-slate-300 px-3.5 py-3 text-sm text-[#0B1E3D] focus:border-[#0B1E3D] focus:outline-none"
              />
            </div>

            {loginError && (
              <p className="bg-rose-50 px-3 py-2 text-xs font-bold text-[#E61E43]">{loginError}</p>
            )}

            <button
              type="submit"
              className="w-full cursor-pointer bg-[#E61E43] py-3.5 text-xs font-extrabold uppercase tracking-widest text-white transition hover:bg-[#C81235]"
            >
              Entrar no Painel
            </button>
          </form>

          <button
            type="button"
            onClick={onBackToStore}
            className="mt-5 block w-full cursor-pointer text-center text-xs font-bold text-slate-400 hover:text-[#0B1E3D]"
          >
            Voltar para o site
          </button>
        </div>
      </div>
    );
  }

  const filteredProducts = products.filter((p) => {
    const q = productFilter.trim().toLowerCase();
    if (!q) return true;
    return p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
  });

  // PAINEL AUTENTICADO
  return (
    <div className="min-h-screen bg-slate-50 text-[#0B1E3D]">
      {/* Topbar Admin */}
      <header className="bg-[#061226] text-white shadow">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <p className="font-brand text-sm font-bold uppercase tracking-[0.16em] text-white">
              Distribuidora <span className="text-[#E61E43]">Imperial</span>
            </p>
            <p className="text-[11px] text-blue-200/75">Painel Administrativo</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onBackToStore}
              className="inline-flex cursor-pointer items-center gap-1.5 border border-white/20 px-3.5 py-2 text-xs font-bold uppercase text-white hover:bg-white/10"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              Ver Loja
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex cursor-pointer items-center gap-1.5 bg-[#E61E43] px-3.5 py-2 text-xs font-bold uppercase text-white hover:bg-[#C81235]"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sair
            </button>
          </div>
        </div>
      </header>

      {/* Abas */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8 no-scrollbar">
          {[
            { id: 'produtos', label: `Produtos (${products.length})`, icon: Package },
            { id: 'cupons', label: `Cupons (${coupons.length})`, icon: Tag },
            { id: 'promocoes', label: `Banners Promo (${promoSlides.length})`, icon: Sparkles },
            { id: 'fornecedores', label: `Fornecedores (${supplierLeads.length})`, icon: Building2 },
            {
              id: 'sac',
              label: `SAC & E-mails (${sacMessages.length + newsletterEmails.length})`,
              icon: Headphones,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`inline-flex shrink-0 cursor-pointer items-center gap-2 border-b-2 px-4 py-4 text-xs font-extrabold uppercase tracking-wider transition ${
                  active
                    ? 'border-[#E61E43] text-[#E61E43]'
                    : 'border-transparent text-slate-500 hover:text-[#0B1E3D]'
                }`}
              >
                <Icon className="h-4 w-4" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Conteúdo das Abas */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* ABA 1: PRODUTOS */}
        {activeTab === 'produtos' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <input
                type="text"
                value={productFilter}
                onChange={(e) => setProductFilter(e.target.value)}
                placeholder="Buscar produto ou categoria..."
                className="w-full max-w-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-[#0B1E3D] focus:outline-none"
              />
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={onResetProducts}
                  className="inline-flex cursor-pointer items-center gap-1.5 border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold uppercase text-slate-700 hover:bg-slate-100"
                >
                  <RotateCcw className="h-4 w-4" />
                  Restaurar Padrão
                </button>
                <button
                  type="button"
                  onClick={openCreateProduct}
                  className="inline-flex cursor-pointer items-center gap-1.5 bg-[#E61E43] px-4 py-2.5 text-xs font-extrabold uppercase text-white hover:bg-[#C81235]"
                >
                  <Plus className="h-4 w-4" />
                  Novo Produto
                </button>
              </div>
            </div>

            <div className="overflow-x-auto border border-slate-200 bg-white">
              <table className="w-full min-w-[780px] text-left text-sm">
                <thead className="bg-[#0B1E3D] text-xs uppercase tracking-wider text-white">
                  <tr>
                    <th className="px-4 py-3">Produto</th>
                    <th className="px-4 py-3">Categoria</th>
                    <th className="px-4 py-3">Preço (R$)</th>
                    <th className="px-4 py-3">Promoção</th>
                    <th className="px-4 py-3">Combo</th>
                    <th className="px-4 py-3">Estoque</th>
                    <th className="px-4 py-3 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredProducts.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <img src={p.image} alt={p.name} className="h-10 w-10 object-cover bg-slate-100" />
                          <div>
                            <p className="font-bold text-[#0B1E3D]">{p.name}</p>
                            <p className="text-xs text-slate-400">{p.volume}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs font-bold uppercase text-slate-500">
                        {p.category}
                      </td>
                      <td className="px-4 py-3">
                        <input
                          type="number"
                          step="0.10"
                          min="0"
                          value={p.price}
                          onChange={(e) =>
                            onUpdateProduct({ ...p, price: Math.max(0, Number(e.target.value)) })
                          }
                          className="w-24 border border-slate-300 px-2 py-1 text-xs font-extrabold text-[#0B1E3D]"
                        />
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => onUpdateProduct({ ...p, isWeeklyDeal: !p.isWeeklyDeal })}
                          className={`cursor-pointer px-2.5 py-1 text-[11px] font-bold uppercase ${
                            p.isWeeklyDeal ? 'bg-[#E61E43] text-white' : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {p.isWeeklyDeal ? 'Sim' : 'Não'}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => onUpdateProduct({ ...p, isCombo: !p.isCombo })}
                          className={`cursor-pointer px-2.5 py-1 text-[11px] font-bold uppercase ${
                            p.isCombo ? 'bg-[#0B1E3D] text-white' : 'bg-slate-100 text-slate-500'
                          }`}
                        >
                          {p.isCombo ? 'Combo' : 'Normal'}
                        </button>
                      </td>
                      <td className="px-4 py-3">
                        <button
                          type="button"
                          onClick={() => onUpdateProduct({ ...p, inStock: !p.inStock })}
                          className={`cursor-pointer px-2.5 py-1 text-[11px] font-bold uppercase ${
                            p.inStock
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-200 text-slate-600'
                          }`}
                        >
                          {p.inStock ? 'Ativo' : 'Esgotado'}
                        </button>
                      </td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex gap-1">
                          <button
                            type="button"
                            onClick={() => openEditProduct(p)}
                            className="cursor-pointer p-2 text-slate-500 hover:bg-slate-100 hover:text-[#0B1E3D]"
                          >
                            <Edit3 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteProduct(p.id)}
                            className="cursor-pointer p-2 text-slate-400 hover:bg-rose-50 hover:text-[#E61E43]"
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
          </div>
        )}

        {/* ABA 2: CUPONS */}
        {activeTab === 'cupons' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddCoupon}
              className="space-y-4 border border-slate-200 bg-white p-6 lg:col-span-5"
            >
              <h2 className="font-display text-lg font-extrabold uppercase text-[#0B1E3D]">
                Criar Cupom de Desconto
              </h2>
              <input
                required
                type="text"
                value={newCouponCode}
                onChange={(e) => setNewCouponCode(e.target.value.toUpperCase())}
                placeholder="Código (ex: VERAO20)"
                className="w-full border border-slate-300 px-3 py-2.5 text-sm font-bold uppercase"
              />
              <input
                type="text"
                value={newCouponDesc}
                onChange={(e) => setNewCouponDesc(e.target.value)}
                placeholder="Descrição (ex: 20% OFF no pedido)"
                className="w-full border border-slate-300 px-3 py-2.5 text-sm"
              />
              <div className="grid grid-cols-3 gap-3">
                <select
                  value={newCouponType}
                  onChange={(e) => setNewCouponType(e.target.value as Coupon['type'])}
                  className="border border-slate-300 bg-white px-2.5 py-2.5 text-xs font-bold"
                >
                  <option value="percent">% OFF</option>
                  <option value="fixed">R$ Fixo</option>
                  <option value="free_shipping">Frete Grátis</option>
                </select>
                <input
                  type="number"
                  min={0}
                  value={newCouponValue}
                  onChange={(e) => setNewCouponValue(Number(e.target.value))}
                  disabled={newCouponType === 'free_shipping'}
                  placeholder="Valor"
                  className="border border-slate-300 px-2.5 py-2.5 text-sm disabled:bg-slate-100"
                />
                <input
                  type="number"
                  min={0}
                  value={newCouponMin}
                  onChange={(e) => setNewCouponMin(Number(e.target.value))}
                  placeholder="Mínimo R$"
                  className="border border-slate-300 px-2.5 py-2.5 text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full cursor-pointer bg-[#E61E43] py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#C81235]"
              >
                Salvar Cupom
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {coupons.map((c) => (
                <div
                  key={c.code}
                  className="flex items-center justify-between border border-slate-200 bg-white p-4"
                >
                  <div>
                    <p className="font-mono text-base font-black text-[#E61E43]">{c.code}</p>
                    <p className="text-xs text-slate-600">{c.description}</p>
                    <p className="mt-1 text-[11px] font-semibold text-slate-400">
                      Tipo: {c.type} • Valor: {c.value}
                      {c.minSubtotal ? ` • Mínimo: ${formatCurrency(c.minSubtotal)}` : ''}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCoupons((prev) => prev.filter((x) => x.code !== c.code))}
                    className="cursor-pointer p-2 text-slate-400 hover:bg-rose-50 hover:text-[#E61E43]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ABA 3: BANNERS PROMOCIONAIS DO MODAL */}
        {activeTab === 'promocoes' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <form
              onSubmit={handleAddSlide}
              className="space-y-4 border border-slate-200 bg-white p-6 lg:col-span-5"
            >
              <h2 className="font-display text-lg font-extrabold uppercase text-[#0B1E3D]">
                Adicionar Slide de Promoção
              </h2>
              <input
                type="text"
                value={slideTitle}
                onChange={(e) => setSlideTitle(e.target.value)}
                placeholder="Título principal (ex: Esquenta de Sexta)"
                className="w-full border border-slate-300 px-3 py-2.5 text-sm"
              />
              <input
                type="text"
                value={slideHighlight}
                onChange={(e) => setSlideHighlight(e.target.value)}
                placeholder="Faixa de destaque (ex: 15% OFF EM DESTILADOS)"
                className="w-full border border-slate-300 px-3 py-2.5 text-sm"
              />
              <textarea
                rows={2}
                value={slideSubtitle}
                onChange={(e) => setSlideSubtitle(e.target.value)}
                placeholder="Descrição da promoção"
                className="w-full border border-slate-300 px-3 py-2.5 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  type="text"
                  value={slideCoupon}
                  onChange={(e) => setSlideCoupon(e.target.value.toUpperCase())}
                  placeholder="Cupom (opcional)"
                  className="border border-slate-300 px-3 py-2.5 text-sm uppercase"
                />
                <select
                  value={slideRoute}
                  onChange={(e) => setSlideRoute(e.target.value as ActiveRoute)}
                  className="border border-slate-300 bg-white px-3 py-2.5 text-xs font-bold"
                >
                  <option value="/bebidas">Ir para /bebidas</option>
                  <option value="/recorrente">Ir para /recorrente</option>
                  <option value="/fornecedor">Ir para /fornecedor</option>
                </select>
              </div>
              <input
                type="url"
                value={slideImageUrl}
                onChange={(e) => setSlideImageUrl(e.target.value)}
                placeholder="URL de imagem pronta (opcional)"
                className="w-full border border-slate-300 px-3 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="w-full cursor-pointer bg-[#E61E43] py-3 text-xs font-extrabold uppercase tracking-wider text-white hover:bg-[#C81235]"
              >
                Adicionar ao Carrossel
              </button>
            </form>

            <div className="space-y-3 lg:col-span-7">
              {promoSlides.map((s) => (
                <div
                  key={s.id}
                  className="flex items-start justify-between gap-4 border border-slate-200 bg-white p-4"
                >
                  <div>
                    <p className="font-display text-base font-extrabold text-[#0B1E3D]">
                      {s.title}
                    </p>
                    <p className="text-xs font-bold text-[#E61E43]">{s.highlight}</p>
                    <p className="mt-1 text-xs text-slate-600">{s.subtitle}</p>
                    <p className="mt-1 text-[11px] text-slate-400">
                      Destino: {s.ctaRoute} {s.couponCode ? `• Cupom: ${s.couponCode}` : ''}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPromoSlides((prev) => prev.filter((x) => x.id !== s.id))}
                    className="cursor-pointer p-2 text-slate-400 hover:bg-rose-50 hover:text-[#E61E43]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ABA 4: FORNECEDORES B2B */}
        {activeTab === 'fornecedores' && (
          <div className="space-y-4">
            {supplierLeads.length === 0 ? (
              <div className="border border-slate-200 bg-white py-12 text-center text-sm text-slate-500">
                Nenhum questionário de fornecimento recebido ainda.
              </div>
            ) : (
              supplierLeads.map((lead) => (
                <div
                  key={lead.id}
                  className="flex flex-col justify-between gap-4 border border-slate-200 bg-white p-5 sm:flex-row sm:items-start"
                >
                  <div className="space-y-1 text-sm">
                    <p className="font-display text-base font-extrabold text-[#0B1E3D]">
                      {lead.companyName}{' '}
                      <span className="font-mono text-xs text-[#E61E43]">({lead.id})</span>
                    </p>
                    <p className="text-xs text-slate-600">
                      <strong>Responsável:</strong> {lead.personName} •{' '}
                      <strong>Porte:</strong> {lead.companySize}
                    </p>
                    <p className="text-xs text-slate-600">
                      <strong>Localização:</strong> {lead.companyLocation}
                    </p>
                    <p className="text-xs text-slate-600">
                      <strong>Bebidas:</strong> {lead.drinkTypes.join(', ')}
                    </p>
                    {lead.notes && (
                      <p className="text-xs text-slate-500">
                        <strong>Obs.:</strong> {lead.notes}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteLead(lead.id)}
                    className="self-start cursor-pointer p-2 text-slate-400 hover:bg-rose-50 hover:text-[#E61E43]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {/* ABA 5: SAC & NEWSLETTER */}
        {activeTab === 'sac' && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="space-y-3">
              <h2 className="font-display text-lg font-extrabold uppercase text-[#0B1E3D]">
                Mensagens do SAC ({sacMessages.length})
              </h2>
              {sacMessages.length === 0 ? (
                <div className="border border-slate-200 bg-white p-8 text-center text-xs text-slate-500">
                  Nenhuma mensagem recebida no SAC.
                </div>
              ) : (
                sacMessages.map((msg) => (
                  <div
                    key={msg.id}
                    className="flex items-start justify-between gap-3 border border-slate-200 bg-white p-4"
                  >
                    <div className="text-xs space-y-1">
                      <p className="font-bold text-[#0B1E3D]">
                        {msg.name} — <span className="text-[#E61E43]">{msg.subject}</span>
                      </p>
                      <p className="text-slate-500">{msg.contact}</p>
                      <p className="text-slate-700">{msg.message}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteSac(msg.id)}
                      className="cursor-pointer p-1.5 text-slate-400 hover:text-[#E61E43]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-extrabold uppercase text-[#0B1E3D]">
                  E-mails Cadastrados ({newsletterEmails.length})
                </h2>
                {newsletterEmails.length > 0 && (
                  <button
                    type="button"
                    onClick={handleClearNewsletter}
                    className="cursor-pointer text-xs font-bold text-[#E61E43] hover:underline"
                  >
                    Limpar lista
                  </button>
                )}
              </div>
              {newsletterEmails.length === 0 ? (
                <div className="border border-slate-200 bg-white p-8 text-center text-xs text-slate-500">
                  Nenhum e-mail cadastrado ainda.
                </div>
              ) : (
                <div className="border border-slate-200 bg-white divide-y divide-slate-100">
                  {newsletterEmails.map((entry, idx) => (
                    <div key={`${entry.email}-${idx}`} className="flex justify-between px-4 py-3 text-xs">
                      <span className="font-bold text-[#0B1E3D]">{entry.email}</span>
                      <span className="text-slate-400">{entry.name || 'Cliente'}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Modal Criar / Editar Produto */}
      {productModalOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#061226]/75 p-4 backdrop-blur-sm"
          onClick={() => setProductModalOpen(false)}
        >
          <form
            onSubmit={handleSaveProduct}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-center justify-between border-b border-slate-200 pb-4">
              <h3 className="font-display text-lg font-extrabold uppercase text-[#0B1E3D]">
                {editingProductId ? 'Editar Produto' : 'Novo Produto'}
              </h3>
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="cursor-pointer p-1 text-slate-400 hover:text-slate-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold uppercase text-slate-700">Nome *</label>
                <input
                  required
                  type="text"
                  value={draftProduct.name}
                  onChange={(e) => setDraftProduct({ ...draftProduct, name: e.target.value })}
                  className="w-full border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-700">Categoria</label>
                <select
                  value={draftProduct.category}
                  onChange={(e) =>
                    setDraftProduct({ ...draftProduct, category: e.target.value as CategoryId })
                  }
                  className="w-full border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-700">Volume *</label>
                <input
                  required
                  type="text"
                  value={draftProduct.volume}
                  onChange={(e) => setDraftProduct({ ...draftProduct, volume: e.target.value })}
                  className="w-full border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-700">Preço (R$) *</label>
                <input
                  required
                  type="number"
                  step="0.01"
                  min="0.01"
                  value={draftProduct.price || ''}
                  onChange={(e) =>
                    setDraftProduct({ ...draftProduct, price: Number(e.target.value) })
                  }
                  className="w-full border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                  Preço Anterior
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={draftProduct.originalPrice ?? ''}
                  onChange={(e) =>
                    setDraftProduct({
                      ...draftProduct,
                      originalPrice: e.target.value ? Number(e.target.value) : undefined,
                    })
                  }
                  className="w-full border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                  URL da Imagem
                </label>
                <input
                  type="text"
                  value={draftProduct.image}
                  onChange={(e) => setDraftProduct({ ...draftProduct, image: e.target.value })}
                  className="w-full border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                  Descrição *
                </label>
                <textarea
                  required
                  rows={2}
                  value={draftProduct.shortDescription}
                  onChange={(e) =>
                    setDraftProduct({ ...draftProduct, shortDescription: e.target.value })
                  }
                  className="w-full border border-slate-300 px-3 py-2 text-sm"
                />
              </div>

              <div className="flex flex-wrap gap-4 sm:col-span-2 text-xs font-bold">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={draftProduct.isAlcoholic}
                    onChange={(e) =>
                      setDraftProduct({ ...draftProduct, isAlcoholic: e.target.checked })
                    }
                  />
                  Alcoólico (+18)
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={Boolean(draftProduct.isWeeklyDeal)}
                    onChange={(e) =>
                      setDraftProduct({ ...draftProduct, isWeeklyDeal: e.target.checked })
                    }
                  />
                  Promoção da Semana
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={Boolean(draftProduct.isCombo)}
                    onChange={(e) =>
                      setDraftProduct({ ...draftProduct, isCombo: e.target.checked })
                    }
                  />
                  Combo
                </label>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3 border-t border-slate-200 pt-4">
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                className="cursor-pointer border border-slate-300 px-4 py-2.5 text-xs font-bold uppercase text-slate-700"
              >
                Cancelar
              </button>
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2 bg-[#E61E43] px-5 py-2.5 text-xs font-extrabold uppercase text-white hover:bg-[#C81235]"
              >
                <Save className="h-4 w-4" />
                Salvar
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
