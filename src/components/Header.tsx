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
    { label: 'Catálogo de Bebidas', action: () => onNavigate('/bebidas') },
    { label: 'Contato', action: () => onNavigate('/', 'localizacao') },
    { label: 'Trabalhe Conosco', action: () => onNavigate('/', 'trabalhe-conosco') },
    { label: 'Localização', action: () => onNavigate('/', 'localizacao') },
  ];

  return (
    <header className="sticky top-0 z-50 w-full shadow-md shadow-[#061226]/20">
      {/* Barra superior: somente frete grátis acima de R$ 180,00 */}
      <div className="bg-[#040D1C] text-center text-xs font-semibold tracking-wide text-white py-2 px-4 border-b border-white/10">
        Frete grátis acima de R$ {STORE_INFO.freeShippingThreshold},00
      </div>

      {/* Navbar principal — fundo escuro para mesclar a logo sem fundo */}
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

            {/* Links da Navbar Desktop */}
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

            {/* Ações Direita: Conta + Carrinho (bordas quadradas) */}
            <div className="flex items-center gap-2">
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
                className="inline-flex cursor-pointer items-center gap-2 bg-[#E61E43] px-3.5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white transition hover:bg-[#C81235] active:scale-[0.98]"
                aria-label="Abrir carrinho de compras"
              >
                <ShoppingCart className="h-4 w-4" />
                <span className="hidden sm:inline">Carrinho</span>
                <span className="flex h-5 min-w-5 items-center justify-center bg-white px-1.5 text-[11px] font-extrabold text-[#0B1E3D]">
                  {cartCount}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className="inline-flex cursor-pointer items-center justify-center border border-white/20 bg-white/5 p-2.5 text-white transition hover:bg-white/15 lg:hidden"
                aria-label="Abrir menu de navegação"
              >
                {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
              </button>
            </div>
          </div>
        </div>

        {/* Menu Mobile */}
        {mobileMenuOpen && (
          <div className="border-t border-white/10 bg-[#040D1C] px-4 py-3 lg:hidden">
            <div className="grid grid-cols-1 gap-2">
              {navItems.map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    item.action();
                    setMobileMenuOpen(false);
                  }}
                  className="cursor-pointer border border-white/10 bg-white/5 px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-blue-100 transition hover:bg-white/15"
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
