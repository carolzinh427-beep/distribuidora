import React, { useState } from 'react';
import { ShoppingCart, Menu, X, User } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { STORE_INFO } from '../data/catalog';
import type { ActiveRoute, UserAccount } from '../types';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  activeRoute: ActiveRoute;
  onNavigate: (route: ActiveRoute, sectionId?: string) => void;
  currentUser: UserAccount | null;
}

export const Header: React.FC<HeaderProps> = ({
  cartCount,
  onOpenCart,
  activeRoute,
  onNavigate,
  currentUser,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; action: () => void }[] = [
    { label: 'Início', action: () => onNavigate('/') },
    { label: 'Promoção da Semana', action: () => onNavigate('/', 'promocao') },
    { label: 'Cervejas', action: () => onNavigate('/', 'cervejas') },
    { label: 'Destilados', action: () => onNavigate('/', 'destilados') },
    { label: 'Sem Álcool', action: () => onNavigate('/', 'sem-alcool') },
    { label: 'Sucos', action: () => onNavigate('/', 'sucos') },
    { label: 'Águas', action: () => onNavigate('/', 'aguas') },
    { label: 'Todas as Bebidas', action: () => onNavigate('/bebidas') },
    { label: 'Contato', action: () => onNavigate('/', 'localizacao') },
  ];

  return (
    <header className="sticky top-0 z-50 w-full shadow-md shadow-[#061226]/15">
      {/* Barra superior: SOMENTE frete grátis acima de R$ 180,00 */}
      <div className="bg-[#061226] text-center text-xs font-semibold tracking-wide text-white py-2 px-4 border-b border-white/10">
        Frete grátis acima de R$ {STORE_INFO.freeShippingThreshold},00
      </div>

      {/* Cabeçalho principal */}
      <div className="bg-[#0B1E3D] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-18 items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="cursor-pointer text-left focus:outline-none"
              aria-label="Ir para o início da Imperial Bebidas"
            >
              <BrandLogo variant="light" />
            </button>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/conta')}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-bold transition ${
                  activeRoute === '/conta'
                    ? 'bg-white text-[#0B1E3D]'
                    : 'bg-white/10 text-white hover:bg-white/20'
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
                className="group relative inline-flex cursor-pointer items-center gap-2 rounded-xl bg-[#E61E43] px-3.5 py-2.5 text-xs font-extrabold uppercase tracking-wide text-white shadow-md transition-all hover:bg-[#C81235] active:scale-[0.97]"
                aria-label="Abrir carrinho de compras"
              >
                <ShoppingCart className="h-4 w-4" />
                <span className="hidden sm:inline">Carrinho</span>
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 text-[11px] font-extrabold text-[#0B1E3D]">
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
        </div>

        {/* Navegação Desktop */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:block border-t border-white/10 bg-[#091833]"
        >
          <div className="mx-auto flex max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8">
            <ul className="flex items-center gap-1 py-2">
              {navItems.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={item.action}
                    className="cursor-pointer rounded-lg px-3.5 py-2 text-xs font-semibold tracking-wide text-blue-100/90 transition hover:bg-white/10 hover:text-white"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Menu Mobile */}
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
                  className="cursor-pointer rounded-xl bg-white/5 px-3 py-2.5 text-xs font-semibold text-blue-100 transition hover:bg-white/15"
                >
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
