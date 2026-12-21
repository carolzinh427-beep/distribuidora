import React, { useState } from 'react';
import {
  Search,
  ShoppingCart,
  Menu,
  X,
  Clock,
  Truck,
  ShieldAlert,
  Settings,
  Flame,
} from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { STORE_INFO } from '../data/catalog';
import type { ActiveView, AgeStatus, CategoryId } from '../types';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  activeView: ActiveView;
  onNavigateView: (view: ActiveView) => void;
  onSelectNavCategory: (filter: 'all' | 'destilados' | CategoryId, sectionId?: string) => void;
  ageStatus: AgeStatus;
  onReopenAgeGate: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  onSearchChange,
  cartCount,
  onOpenCart,
  activeView,
  onNavigateView,
  onSelectNavCategory,
  ageStatus,
  onReopenAgeGate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: {
    label: string;
    highlight?: boolean;
    action: () => void;
  }[] = [
    {
      label: 'Início',
      action: () => {
        onNavigateView('store');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
    },
    {
      label: 'Bebidas',
      action: () => onSelectNavCategory('all', 'catalogo'),
    },
    {
      label: 'Cervejas',
      action: () => onSelectNavCategory('cervejas', 'catalogo'),
    },
    {
      label: 'Destilados',
      action: () => onSelectNavCategory('destilados', 'catalogo'),
    },
    {
      label: 'Vinhos',
      action: () => onSelectNavCategory('vinhos', 'catalogo'),
    },
    {
      label: 'Refrigerantes',
      action: () => onSelectNavCategory('refrigerantes', 'catalogo'),
    },
    {
      label: 'Energéticos',
      action: () => onSelectNavCategory('energeticos', 'catalogo'),
    },
    {
      label: 'Ofertas',
      highlight: true,
      action: () => {
        onNavigateView('store');
        setTimeout(() => {
          document.getElementById('ofertas')?.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      },
    },
    {
      label: 'Contato',
      action: () => {
        onNavigateView('store');
        setTimeout(() => {
          document.getElementById('localizacao')?.scrollIntoView({ behavior: 'smooth' });
        }, 50);
      },
    },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (activeView !== 'store') {
      onNavigateView('store');
    }
    setTimeout(() => {
      document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <header className="sticky top-0 z-50 w-full shadow-lg shadow-[#061226]/20">
      {/* Top Info Strip inspired by premium Brazilian delivery storefronts */}
      <div className="bg-[#061226] text-xs text-blue-100/90 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-medium text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
              Aberto agora
            </span>
            <span className="hidden sm:inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#F43F5E]" />
              Entrega rápida em {STORE_INFO.deliveryEstimate}
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <Truck className="h-3.5 w-3.5 text-[#F43F5E]" />
              Frete grátis acima de R$ {STORE_INFO.freeShippingThreshold},00
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onReopenAgeGate}
              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] font-semibold text-amber-200 transition hover:bg-white/10"
              title="Alterar confirmação de idade"
            >
              <ShieldAlert className="h-3 w-3 text-[#F43F5E]" />
              {ageStatus === 'adult'
                ? 'Maior de 18 confirmado'
                : ageStatus === 'underage'
                  ? 'Modo restrito (-18)'
                  : 'Venda proibida -18'}
            </button>

            <button
              type="button"
              onClick={() => onNavigateView(activeView === 'admin' ? 'store' : 'admin')}
              className={`inline-flex cursor-pointer items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                activeView === 'admin'
                  ? 'bg-[#E61E43] text-white'
                  : 'bg-white/10 text-blue-100 hover:bg-white/20'
              }`}
            >
              <Settings className="h-3 w-3" />
              {activeView === 'admin' ? 'Voltar à Loja' : 'Painel Admin'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Header */}
      <div className="bg-[#0B1E3D] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
            {/* Logo */}
            <button
              type="button"
              onClick={() => {
                onNavigateView('store');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="cursor-pointer text-left focus:outline-none"
              aria-label="Ir para o início da Imperial Bebidas"
            >
              <BrandLogo variant="light" />
            </button>

            {/* Desktop Search Bar */}
            <form
              onSubmit={handleSearchSubmit}
              className="hidden md:flex flex-1 max-w-md items-center"
            >
              <div className="relative w-full">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    onSearchChange(e.target.value);
                    if (activeView !== 'store') onNavigateView('store');
                  }}
                  placeholder="Buscar cervejas, whisky, gin, vinhos, gelo..."
                  className="w-full rounded-xl bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 shadow-inner focus:outline-none focus:ring-2 focus:ring-[#E61E43]"
                  aria-label="Pesquisar bebidas"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => onSearchChange('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
                    aria-label="Limpar busca"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </form>

            {/* Right Actions: Cart + Mobile Menu */}
            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={onOpenCart}
                className="group relative inline-flex cursor-pointer items-center gap-2.5 rounded-xl bg-[#E61E43] px-3.5 py-2.5 text-sm font-bold text-white shadow-lg shadow-red-950/30 transition-all hover:bg-[#C81235] active:scale-[0.97]"
                aria-label="Abrir carrinho de compras"
              >
                <ShoppingCart className="h-5 w-5 transition-transform group-hover:-rotate-6" />
                <span className="hidden sm:inline">Carrinho</span>
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-xs font-extrabold text-[#0B1E3D]">
                  {cartCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-white/10 p-2.5 text-white transition hover:bg-white/20 lg:hidden"
                aria-label="Abrir menu de navegação"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          <form onSubmit={handleSearchSubmit} className="pb-3 md:hidden">
            <div className="relative w-full">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  if (activeView !== 'store') onNavigateView('store');
                }}
                placeholder="Encontre sua bebida favorita..."
                className="w-full rounded-xl bg-white py-2.5 pl-10 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E61E43]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-slate-400"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Desktop Category & Section Nav Bar */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:block border-t border-white/10 bg-[#091833]"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <ul className="flex items-center gap-1 py-2">
              {navItems.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={item.action}
                    className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-semibold transition-all ${
                      item.highlight
                        ? 'bg-[#E61E43]/15 text-rose-300 hover:bg-[#E61E43] hover:text-white'
                        : 'text-blue-100/90 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {item.highlight && <Flame className="h-3.5 w-3.5 text-[#F43F5E]" />}
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
            <span className="text-xs font-medium text-blue-200/70">
              WhatsApp: <strong className="text-white">{STORE_INFO.whatsappDisplay}</strong>
            </span>
          </div>
        </nav>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#091833] px-4 py-3 lg:hidden">
            <div className="grid grid-cols-2 gap-2">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    item.action();
                    setMobileMenuOpen(false);
                  }}
                  className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                    item.highlight
                      ? 'bg-[#E61E43] text-white'
                      : 'bg-white/5 text-blue-100 hover:bg-white/15'
                  }`}
                >
                  {item.highlight && <Flame className="h-3.5 w-3.5" />}
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
