import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AVAILABLE_COUPONS, INITIAL_PRODUCTS } from './data/catalog';
import type {
  ActiveRoute,
  AgeStatus,
  CartItem,
  Coupon,
  OrderRecord,
  Product,
  SupplierLead,
  UserAccount,
} from './types';
import { AgeGateModal } from './components/AgeGateModal';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { HighlightsStrip } from './components/HighlightsStrip';
import { ExperienceShowcaseSection } from './components/ExperienceShowcaseSection';
import { HorizontalCategoryRow } from './components/HorizontalCategoryRow';
import { AnimatedDivider } from './components/AnimatedDivider';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { AllDrinksPage } from './components/AllDrinksPage';
import { AccountPage } from './components/AccountPage';
import { SupplierSplitSection } from './components/SupplierSplitSection';
import { SupplierPage } from './components/SupplierPage';
import { RecurrentPage } from './components/RecurrentPage';
import { ArticlesSection } from './components/ArticlesSection';
import { ArticleDetailPage } from './components/ArticleDetailPage';
import { TestimonialsSection } from './components/TestimonialsSection';
import { MotoboySection } from './components/MotoboySection';
import { ProductModal } from './components/ProductModal';
import { PromoStoriesModal } from './components/PromoStoriesModal';
import { SacModal } from './components/SacModal';
import { AdminPage } from './components/AdminPage';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutPage } from './components/CheckoutPage';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';

const STORAGE_KEYS = {
  PRODUCTS: 'imperial_admin_products_v1',
  CART: 'imperial_bebidas_cart_v2',
  COUPON: 'imperial_bebidas_coupon_v2',
  ADMIN_COUPONS: 'imperial_admin_coupons',
  SUPPLIER_LEADS: 'imperial_admin_supplier_leads',
  AGE: 'imperial_bebidas_age_v2',
  USERS: 'imperial_bebidas_users_v1',
  SESSION: 'imperial_bebidas_session_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function getRouteFromLocation(): ActiveRoute {
  const path = window.location.pathname;
  if (path === '/bebidas') return '/bebidas';
  if (path === '/checkout') return '/checkout';
  if (path === '/conta') return '/conta';
  if (path === '/fornecedor') return '/fornecedor';
  if (path === '/recorrente') return '/recorrente';
  if (path === '/admin-imperial') return '/admin-imperial';
  if (path.startsWith('/artigos/')) return path as ActiveRoute;
  return '/';
}

export function App() {
  const [products, setProducts] = useState<Product[]>(() =>
    loadFromStorage<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS)
  );
  const [activeRoute, setActiveRoute] = useState<ActiveRoute>(() => getRouteFromLocation());
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>(STORAGE_KEYS.CART, [])
  );
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(() =>
    loadFromStorage<Coupon | null>(STORAGE_KEYS.COUPON, null)
  );
  const [ageStatus, setAgeStatus] = useState<AgeStatus>(() =>
    loadFromStorage<AgeStatus>(STORAGE_KEYS.AGE, 'unverified')
  );
  const [users, setUsers] = useState<UserAccount[]>(() =>
    loadFromStorage<UserAccount[]>(STORAGE_KEYS.USERS, [])
  );
  const [sessionUserId, setSessionUserId] = useState<string | null>(() =>
    loadFromStorage<string | null>(STORAGE_KEYS.SESSION, null)
  );

  const [showAgeGate, setShowAgeGate] = useState<boolean>(() => ageStatus === 'unverified');
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [promoStoriesOpen, setPromoStoriesOpen] = useState(false);
  const [sacOpen, setSacOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const currentUser = useMemo(
    () => users.find((u) => u.id === sessionUserId) || null,
    [users, sessionUserId]
  );

  useEffect(() => {
    const onPopState = () => setActiveRoute(getRouteFromLocation());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.COUPON, JSON.stringify(appliedCoupon));
  }, [appliedCoupon]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.AGE, JSON.stringify(ageStatus));
  }, [ageStatus]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionUserId));
  }, [sessionUserId]);

  const navigate = (route: ActiveRoute, sectionId?: string) => {
    if (window.location.pathname !== route) {
      window.history.pushState({}, '', route);
    }
    setActiveRoute(route);

    if (sectionId) {
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  // 3 Seções da Home: Promoções da Semana, Cervejas e Destilados
  const promoProducts = useMemo(
    () =>
      products.filter(
        (p) => p.isWeeklyDeal || p.isCombo || (p.originalPrice && p.originalPrice > p.price)
      ),
    [products]
  );
  const beerProducts = useMemo(
    () => products.filter((p) => p.category === 'cervejas'),
    [products]
  );
  const spiritProducts = useMemo(
    () => products.filter((p) => ['vodkas', 'whiskys', 'gin'].includes(p.category)),
    [products]
  );

  const handleConfirmAdult = () => {
    setAgeStatus('adult');
    setShowAgeGate(false);
  };

  const handleConfirmUnderage = () => {
    setAgeStatus('underage');
    setShowAgeGate(false);
    setCart((prev) => prev.filter((item) => !item.product.isAlcoholic));
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    if (product.isAlcoholic && ageStatus === 'underage') {
      showToast('Bloqueado: venda de bebidas alcoólicas proibida para menores de 18 anos.');
      return;
    }
    if (product.isAlcoholic && ageStatus !== 'adult') {
      setShowAgeGate(true);
      return;
    }
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i
        );
      }
      return [...prev, { product, quantity }];
    });
    showToast(`${quantity}x ${product.name} adicionado ao carrinho`);
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    if (delta > 0 && ageStatus === 'underage') {
      const target = cart.find((i) => i.product.id === productId);
      if (target?.product.isAlcoholic) {
        showToast('Bloqueado: venda de bebidas alcoólicas proibida para menores de 18 anos.');
        return;
      }
    }
    setCart((prev) =>
      prev
        .map((i) => (i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const handleApplyCoupon = (rawCode: string): { ok: boolean; message: string } => {
    const code = rawCode.trim().toUpperCase();
    const adminCoupons = loadFromStorage<Coupon[]>(STORAGE_KEYS.ADMIN_COUPONS, []);
    const allCoupons = [...adminCoupons, ...AVAILABLE_COUPONS];
    const found = allCoupons.find((c) => c.code.toUpperCase() === code);

    if (!found) {
      return { ok: false, message: 'Cupom não encontrado ou expirado.' };
    }
    const subtotal = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
    if (found.minSubtotal && subtotal < found.minSubtotal) {
      return {
        ok: false,
        message: `Este cupom exige pedido mínimo de R$ ${found.minSubtotal},00.`,
      };
    }
    setAppliedCoupon(found);
    return { ok: true, message: `Cupom ${found.code} aplicado!` };
  };

  const handleSaveSupplierLead = (lead: SupplierLead) => {
    const existing = loadFromStorage<SupplierLead[]>(STORAGE_KEYS.SUPPLIER_LEADS, []);
    localStorage.setItem(STORAGE_KEYS.SUPPLIER_LEADS, JSON.stringify([lead, ...existing]));
    showToast('Questionário salvo e enviado!');
  };

  const handleRegister = (data: {
    fullName: string;
    email: string;
    cpf: string;
    phone: string;
    password: string;
  }) => {
    const normalizedEmail = data.email.trim().toLowerCase();
    if (users.some((u) => u.email === normalizedEmail)) {
      return { ok: false, message: 'Já existe uma conta cadastrada com este e-mail.' };
    }
    const newUser: UserAccount = {
      id: `usr-${Date.now()}`,
      fullName: data.fullName.trim(),
      email: normalizedEmail,
      cpf: data.cpf,
      phone: data.phone,
      passwordHash: btoa(data.password),
      createdAt: new Date().toISOString(),
      orders: [],
    };
    setUsers((prev) => [...prev, newUser]);
    setSessionUserId(newUser.id);
    showToast(`Bem-vindo, ${newUser.fullName.split(' ')[0]}!`);
    return { ok: true, message: 'Conta criada e login salvo.' };
  };

  const handleLogin = (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    const found = users.find(
      (u) => u.email === normalizedEmail && u.passwordHash === btoa(password)
    );
    if (!found) {
      return { ok: false, message: 'E-mail ou senha inválidos.' };
    }
    setSessionUserId(found.id);
    showToast(`Login realizado como ${found.fullName.split(' ')[0]}`);
    return { ok: true, message: 'Login realizado.' };
  };

  const handleLogout = () => {
    setSessionUserId(null);
    showToast('Você saiu da sua conta.');
  };

  const handleSaveOrder = (order: OrderRecord) => {
    if (currentUser) {
      setUsers((prev) =>
        prev.map((u) =>
          u.id === currentUser.id ? { ...u, orders: [order, ...u.orders] } : u
        )
      );
    }
  };

  const handleBuyAgain = (order: OrderRecord) => {
    const allowedItems = order.items.filter(
      (item) => !(item.product.isAlcoholic && ageStatus === 'underage')
    );
    if (allowedItems.length === 0) {
      if (ageStatus === 'underage') {
        showToast('Bloqueado: bebidas alcoólicas não podem ser adicionadas por menores de 18 anos.');
      } else {
        setShowAgeGate(true);
      }
      return;
    }
    setCart((prev) => {
      const next = [...prev];
      for (const orderItem of allowedItems) {
        const idx = next.findIndex((i) => i.product.id === orderItem.product.id);
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: next[idx].quantity + orderItem.quantity };
        } else {
          next.push({ product: orderItem.product, quantity: orderItem.quantity });
        }
      }
      return next;
    });
    setCartOpen(true);
    showToast('Itens do pedido adicionados ao carrinho!');
  };

  const handleUpdateProduct = (updated: Product) => {
    setProducts((prev) => prev.map((p) => (p.id === updated.id ? updated : p)));
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === updated.id ? { ...item, product: updated } : item
      )
    );
  };

  const handleAddProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setCart((prev) => prev.filter((i) => i.product.id !== id));
  };

  const handleResetProducts = () => {
    setProducts(INITIAL_PRODUCTS);
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Rota secreta do Painel Administrativo (sem expor botão no site)
  if (activeRoute === '/admin-imperial') {
    return (
      <AdminPage
        products={products}
        onUpdateProduct={handleUpdateProduct}
        onAddProduct={handleAddProduct}
        onDeleteProduct={handleDeleteProduct}
        onResetProducts={handleResetProducts}
        onBackToStore={() => navigate('/')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0B1E3D]">
      <AgeGateModal
        isOpen={showAgeGate}
        onConfirmAdult={handleConfirmAdult}
        onConfirmUnderage={handleConfirmUnderage}
      />

      <Header
        cartCount={totalCartItems}
        onOpenCart={() => setCartOpen(true)}
        onOpenPromos={() => setPromoStoriesOpen(true)}
        onOpenSac={() => setSacOpen(true)}
        activeRoute={activeRoute}
        onNavigate={navigate}
        currentUser={currentUser}
      />

      <main className="flex-1 bg-white">
        {activeRoute === '/' && (
          <>
            <HeroBanner />

            <HighlightsStrip
              onSelectCategory={(target) => {
                if (target === 'bebidas') {
                  navigate('/bebidas');
                } else {
                  document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            />

            <AnimatedDivider dividerStyle="liquid" />

            {/* 1. Promoções da Semana */}
            <HorizontalCategoryRow
              id="promocao"
              title="Promoções da Semana"
              products={promoProducts}
              onOpenModal={setModalProduct}
              onAddToCart={handleAddToCart}
              ageStatus={ageStatus}
            />
            <AnimatedDivider dividerStyle="drink" />

            {/* 2. Cervejas */}
            <HorizontalCategoryRow
              id="cervejas"
              title="Cervejas"
              products={beerProducts}
              onOpenModal={setModalProduct}
              onAddToCart={handleAddToCart}
              ageStatus={ageStatus}
            />
            <AnimatedDivider dividerStyle="liquid-alt" />

            {/* 3. Destilados */}
            <HorizontalCategoryRow
              id="destilados"
              title="Destilados"
              products={spiritProducts}
              onOpenModal={setModalProduct}
              onAddToCart={handleAddToCart}
              ageStatus={ageStatus}
            />

            {/* Botão Ver Catálogo Completo -> /bebidas */}
            <div className="bg-white py-10 text-center">
              <button
                type="button"
                onClick={() => navigate('/bebidas')}
                className="cursor-pointer bg-[#E61E43] px-10 py-4 text-xs font-extrabold uppercase tracking-widest text-white shadow-lg transition hover:bg-[#C81235]"
              >
                Ver Catálogo Completo
              </button>
            </div>

            {/* 4 Banners + Banner Largo Peça GELANDO */}
            <ExperienceShowcaseSection
              onNavigate={(route) => navigate(route)}
              onOpenPromos={() => setPromoStoriesOpen(true)}
            />

            <AnimatedDivider dividerStyle="drink" />

            {/* Seção Fornecedora B2B (dividida na vertical mobile e desktop) */}
            <SupplierSplitSection onOpenQuestionnaire={() => navigate('/fornecedor')} />

            <AnimatedDivider dividerStyle="drink" />

            {/* Seção Artigos + Cadastro de E-mail para novidades */}
            <ArticlesSection onNavigate={(route) => navigate(route)} />

            <AnimatedDivider dividerStyle="liquid" />

            {/* Seção Trabalhe como nosso Motoboy */}
            <MotoboySection />

            <AnimatedDivider dividerStyle="drink" />

            {/* O que os clientes dizem (5 estrelas) + Receba ofertas */}
            <TestimonialsSection />

            <AnimatedDivider dividerStyle="liquid-alt" />

            {/* Localização */}
            <LocationSection />
          </>
        )}

        {activeRoute === '/bebidas' && (
          <AllDrinksPage
            products={products}
            onOpenModal={setModalProduct}
            onAddToCart={handleAddToCart}
            ageStatus={ageStatus}
            onBackHome={() => navigate('/')}
          />
        )}

        {activeRoute === '/fornecedor' && (
          <SupplierPage
            onSaveLead={handleSaveSupplierLead}
            onBackHome={() => navigate('/')}
          />
        )}

        {activeRoute === '/recorrente' && (
          <RecurrentPage
            onBackHome={() => navigate('/')}
            onStartShopping={() => navigate('/bebidas')}
          />
        )}

        {activeRoute.startsWith('/artigos/') && (
          <ArticleDetailPage
            slug={activeRoute.replace('/artigos/', '')}
            onNavigate={(route) => navigate(route)}
          />
        )}

        {activeRoute === '/conta' && (
          <AccountPage
            currentUser={currentUser}
            onLogin={handleLogin}
            onRegister={handleRegister}
            onLogout={handleLogout}
            onBuyAgain={handleBuyAgain}
            onBackHome={() => navigate('/')}
          />
        )}

        {activeRoute === '/checkout' && (
          <CheckoutPage
            items={cart}
            appliedCoupon={appliedCoupon}
            ageStatus={ageStatus}
            currentUser={currentUser}
            onReopenAgeGate={() => setShowAgeGate(true)}
            onBackToStore={() => navigate('/')}
            onSaveOrder={handleSaveOrder}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <ProductModal
        product={modalProduct}
        onClose={() => setModalProduct(null)}
        onAddToCart={handleAddToCart}
        isRestricted={Boolean(modalProduct?.isAlcoholic && ageStatus === 'underage')}
      />

      <PromoStoriesModal
        isOpen={promoStoriesOpen}
        onClose={() => setPromoStoriesOpen(false)}
        onNavigate={(route) => navigate(route)}
      />

      <SacModal isOpen={sacOpen} onClose={() => setSacOpen(false)} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        appliedCoupon={appliedCoupon}
        onApplyCoupon={handleApplyCoupon}
        onRemoveCoupon={() => setAppliedCoupon(null)}
        onProceedToCheckout={() => {
          setCartOpen(false);
          navigate('/checkout');
        }}
      />

      <WhatsAppButton />

      <CookieConsentBanner />

      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 z-[75] flex -translate-x-1/2 items-center gap-2 bg-[#0B1E3D] px-5 py-3 text-xs font-bold text-white shadow-2xl animate-modal-content">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
