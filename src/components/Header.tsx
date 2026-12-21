import React, { useEffect, useState } from 'react';
import { ShoppingCart, Menu, X, User, PackageCheck, ChevronDown, Tag, Briefcase, Headphones } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { STORE_INFO } from '../data/catalog';
import type { ActiveRoute, UserAccount } from '../types';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenPromos: () => void;
  onOpenSac: () => void;
  activeRoute: ActiveRoute;
  onNavigate: (route: ActiveRoute, sectionId?: string) => void;
  currentUser: UserAccount | null;
}

const GHOST_DRINKS = [
  { id: 'martini-1', top: '12%', left: '10%', delay: '0s', duration: '6.5s', type: 'martini' },
  { id: 'bottle-1', top: '22%', right: '12%', delay: '1.8s', duration: '7.4s', type: 'bottle' },
  { id: 'wine-1', top: '46%', left: '8%', delay: '3.2s', duration: '6.8s', type: 'wine' },
  { id: 'rocks-1', top: '62%', right: '14%', delay: '0.9s', duration: '7.2s', type: 'rocks' },
  { id: 'martini-2', top: '78%', left: '18%', delay: '4.1s', duration: '6.6s', type: 'martini' },
  { id: 'wine-2', top: '34%', right: '22%', delay: '2.6s', duration: '7.8s', type: 'wine' },
  { id: 'bottle-2', top: '82%', right: '10%', delay: '5.0s', duration: '7.0s', type: 'bottle' },
];

function DrinkLineArt({ type }: { type: string }) {
  if (type === 'martini') {
    return (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-14 w-14">
        <path d="M10 12h28L24 27 10 12Z" />
        <path d="M24 27v13M17 40h14" />
        <circle cx="28" cy="17" r="2.2" />
      </svg>
    );
  }
  if (type === 'bottle') {
    return (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-14 w-14">
        <path d="M20 6h8v7l4 6v21H16V19l4-6V6Z" />
        <path d="M16 25h16M16 32h16" />
      </svg>
    );
  }
  if (type === 'wine') {
    return (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-14 w-14">
        <path d="M16 8h16v9a8 8 0 0 1-16 0V8Z" />
        <path d="M24 25v15M18 40h12" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-14 w-14">
      <path d="M13 14h22l-2 24H15l-2-24Z" />
      <rect x="19" y="21" width="6" height="6" />
      <rect x="24" y="26" width="5" height="5" />
    </svg>
  );
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  onOpenPromos,
  onOpenSac,
  activeRoute,
  onNavigate,
  currentUser,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [recurrentMenuOpen, setRecurrentMenuOpen] = useState(false);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const navItems: { label: string; action: () => void }[] = [
    { label: 'Catálogo de Bebidas', action: () => onNavigate('/bebidas') },
    { label: 'Contato', action: () => onNavigate('/', 'contato') },
    { label: 'Trabalhe Conosco', action: () => onNavigate('/', 'trabalhe-conosco') },
    { label: 'Localização', action: () => onNavigate('/', 'localizacao') },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full shadow-md shadow-[#061226]/20">
        {/* Barra superior: somente frete grátis acima de R$ 180,00 */}
        <div className="bg-[#040D1C] text-center text-xs font-semibold tracking-wide text-white py-2 px-4 border-b border-white/10">
          Frete grátis acima de R$ {STORE_INFO.freeShippingThreshold},00
        </div>

        {/* Navbar principal */}
        <div className="bg-[#061226] text-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 sm:h-18 items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/')}
                className="cursor-pointer text-left focus:outline-none"
                aria-label="Ir para o início da Distribuidora Imperial"
              >
                <BrandLogo variant="light" />
              </button>

              {/* Links Desktop */}
              <nav aria-label="Navegação principal" className="hidden lg:block">
                <ul className="flex items-center gap-1">
                  {navItems.map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={item.action}
                        className="cursor-pointer px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-100/90 transition hover:bg-white/10 hover:text-white"
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </nav>

              {/* Ações Direita */}
              <div className="flex items-center gap-2 sm:gap-3">
                {/* Botão SAC */}
                <button
                  type="button"
                  onClick={onOpenSac}
                  className="hidden sm:inline-flex cursor-pointer items-center gap-1.5 border border-white/20 bg-white/5 px-3 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#E61E43] hover:bg-[#E61E43]"
                >
                  <Headphones className="h-4 w-4 shrink-0" />
                  <span>SAC</span>
                </button>

                {/* Botão de Cupom / Promoções em destaque */}
                <button
                  type="button"
                  onClick={onOpenPromos}
                  aria-label="Ver promoções e cupons"
                  title="Promoções e Cupons"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-[#E61E43] bg-[#E61E43]/15 text-[#F43F5E] transition hover:bg-[#E61E43] hover:text-white"
                >
                  <Tag className="h-5 w-5" />
                </button>

                {/* Botão Pessoa Jurídica -> /fornecedor */}
                <button
                  type="button"
                  onClick={() => onNavigate('/fornecedor')}
                  className={`hidden xl:inline-flex cursor-pointer items-center gap-1.5 border px-3 py-2 text-xs font-bold transition ${
                    activeRoute === '/fornecedor'
                      ? 'border-[#E61E43] bg-[#E61E43] text-white'
                      : 'border-[#E61E43] bg-transparent text-[#F43F5E] hover:bg-[#E61E43] hover:text-white'
                  }`}
                >
                  <Briefcase className="h-4 w-4 shrink-0" />
                  <span>Pessoa jurídica</span>
                </button>

                {/* Botão Dropdown Imperial Recorrente */}
                <div className="relative hidden md:block">
                  <button
                    type="button"
                    onClick={() => setRecurrentMenuOpen((v) => !v)}
                    onBlur={() => setTimeout(() => setRecurrentMenuOpen(false), 180)}
                    className="inline-flex cursor-pointer items-center gap-2 border border-white/15 bg-white/5 px-3 py-1.5 text-left transition hover:border-[#E61E43] hover:bg-white/10"
                  >
                    <PackageCheck className="h-5 w-5 shrink-0 text-[#E61E43]" />
                    <span className="flex flex-col leading-tight">
                      <span className="text-[10px] font-medium text-blue-200">Imperial</span>
                      <span className="text-xs font-extrabold text-white">Recorrente</span>
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 text-blue-200 transition-transform ${
                        recurrentMenuOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {recurrentMenuOpen && (
                    <div className="absolute right-0 top-full z-50 mt-1 w-56 border border-slate-200 bg-white text-[#0B1E3D] shadow-2xl">
                      <button
                        type="button"
                        onMouseDown={() => {
                          onNavigate('/recorrente');
                          setRecurrentMenuOpen(false);
                        }}
                        className="block w-full cursor-pointer border-b border-slate-100 px-4 py-3 text-left text-xs font-bold transition hover:bg-slate-50 hover:text-[#E61E43]"
                      >
                        Nosso serviço
                      </button>
                      <button
                        type="button"
                        onMouseDown={() => {
                          onNavigate('/conta');
                          setRecurrentMenuOpen(false);
                        }}
                        className="block w-full cursor-pointer px-4 py-3 text-left text-xs font-bold transition hover:bg-slate-50 hover:text-[#E61E43]"
                      >
                        Meus pedidos recorrentes
                      </button>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('/conta')}
                  className={`inline-flex cursor-pointer items-center gap-2 px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                    activeRoute === '/conta'
                      ? 'bg-white text-[#0B1E3D]'
                      : 'border border-white/20 bg-white/5 text-white hover:bg-white/15'
                  }`}
                >
                  <User className="h-4 w-4" />
                  <span className="hidden sm:inline">
                    {currentUser ? currentUser.fullName.split(' ')[0] : 'Entrar'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onOpenCart}
                  className="relative inline-flex cursor-pointer items-center justify-center p-2 text-white transition hover:text-[#F43F5E]"
                  aria-label="Abrir carrinho de compras"
                >
                  <ShoppingCart className="h-6 w-6" />
                  <span className="absolute -right-1 -top-0.5 flex h-4 min-w-4 items-center justify-center bg-[#E61E43] px-1 text-[10px] font-extrabold leading-none text-white">
                    {cartCount}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(true)}
                  className="inline-flex cursor-pointer items-center justify-center border border-white/20 bg-white/5 p-2.5 text-white transition hover:bg-white/15 lg:hidden"
                  aria-label="Abrir menu de navegação"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Menu Mobile Tela Cheia em Vidro Fosco com Desenhos Sutis de Drinks */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[95] flex flex-col justify-between overflow-hidden bg-[#061226]/78 backdrop-blur-2xl text-white animate-modal-backdrop lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
        >
          {/* Desenhos quase invisíveis de drinks aparecendo e sumindo */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {GHOST_DRINKS.map((drink) => (
              <div
                key={drink.id}
                className="absolute text-white animate-drink-ghost"
                style={{
                  top: drink.top,
                  left: drink.left,
                  right: drink.right,
                  animationDelay: drink.delay,
                  animationDuration: drink.duration,
                }}
              >
                <DrinkLineArt type={drink.type} />
              </div>
            ))}
          </div>

          {/* Topo do menu mobile */}
          <div className="relative z-10 flex items-center justify-between border-b border-white/15 px-5 py-4">
            <BrandLogo variant="light" />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center border border-white/25 bg-white/10 text-white transition hover:bg-[#E61E43]"
              aria-label="Fechar menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Links centralizados ocupando a tela */}
          <nav className="relative z-10 flex flex-1 flex-col items-center justify-center gap-4 px-6">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  item.action();
                  setMobileMenuOpen(false);
                }}
                className="w-full max-w-xs cursor-pointer border border-white/15 bg-white/5 px-6 py-4 text-center font-display text-base font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition hover:border-[#E61E43] hover:bg-[#E61E43]"
              >
                {item.label}
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSac();
              }}
              className="w-full max-w-xs cursor-pointer border border-white/25 bg-white/10 px-6 py-4 text-center font-display text-base font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition hover:border-[#E61E43] hover:bg-[#E61E43]"
            >
              SAC — Atendimento
            </button>

            <button
              type="button"
              onClick={() => {
                onNavigate('/fornecedor');
                setMobileMenuOpen(false);
              }}
              className="w-full max-w-xs cursor-pointer border border-[#E61E43] bg-transparent px-6 py-4 text-center font-display text-base font-extrabold uppercase tracking-[0.14em] text-[#F43F5E] backdrop-blur-sm transition hover:bg-[#E61E43] hover:text-white"
            >
              Pessoa Jurídica
            </button>

            <button
              type="button"
              onClick={() => {
                onNavigate('/recorrente');
                setMobileMenuOpen(false);
              }}
              className="w-full max-w-xs cursor-pointer border border-[#E61E43] bg-[#E61E43]/20 px-6 py-4 text-center font-display text-base font-extrabold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition hover:bg-[#E61E43]"
            >
              Imperial Recorrente
            </button>

            <button
              type="button"
              onClick={() => {
                onNavigate('/conta');
                setMobileMenuOpen(false);
              }}
              className="mt-2 w-full max-w-xs cursor-pointer border border-white/30 bg-white px-6 py-4 text-center font-display text-sm font-extrabold uppercase tracking-[0.14em] text-[#0B1E3D] transition hover:bg-blue-50"
            >
              {currentUser ? `Minha Conta (${currentUser.fullName.split(' ')[0]})` : 'Entrar / Cadastrar'}
            </button>
          </nav>

          <div className="relative z-10 border-t border-white/10 py-4 text-center text-[11px] uppercase tracking-widest text-blue-200/70">
            Frete grátis acima de R$ {STORE_INFO.freeShippingThreshold},00
          </div>
        </div>
      )}
    </>
  );
};
