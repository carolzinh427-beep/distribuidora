import { useEffect, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { AVAILABLE_COUPONS, INITIAL_PRODUCTS } from './data/catalog';
import type { ActiveView, AgeStatus, CartItem, CategoryId, Coupon, Product } from './types';
import { AgeGateModal } from './components/AgeGateModal';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { OffersSection } from './components/OffersSection';
import { CatalogSection } from './components/CatalogSection';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutPage } from './components/CheckoutPage';
import { LocationSection } from './components/LocationSection';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { AdminPanel } from './components/AdminPanel';

const STORAGE_KEYS = {
  PRODUCTS: 'imperial_bebidas_products_v1',
  CART: 'imperial_bebidas_cart_v1',
  COUPON: 'imperial_bebidas_coupon_v1',
  AGE: 'imperial_bebidas_age_v1',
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

export function App() {
  const [products, setProducts] = useState<Product[]>(() =>
    loadFromStorage<Product[]>(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadFromStorage<CartItem[]>(STORAGE_KEYS.CART, [])
  );
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(() =>
    loadFromStorage<Coupon | null>(STORAGE_KEYS.COUPON, null)
  );
  const [ageStatus, setAgeStatus] = useState<AgeStatus>(() =>
    loadFromStorage<AgeStatus>(STORAGE_KEYS.AGE, 'unverified')
  );

  const [showAgeGate, setShowAgeGate] = useState<boolean>(() => ageStatus === 'unverified');
  const [activeView, setActiveView] = useState<ActiveView>('store');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'destilados' | CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [modalProduct, setModalProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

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

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const handleConfirmAdult = () => {
    setAgeStatus('adult');
    setShowAgeGate(false);
  };

  const handleConfirmUnderage = () => {
    setAgeStatus('underage');
    setShowAgeGate(false);
    // Remove any alcoholic beverages already in cart for strict safety
    setCart((prev) => prev.filter((item) => !item.product.isAlcoholic));
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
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
    setCart((prev) =>
      prev
        .map((i) =>
          i.product.id === productId ? { ...i, quantity: i.quantity + delta } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const handleApplyCoupon = (rawCode: string): { ok: boolean; message: string } => {
    const code = rawCode.trim().toUpperCase();
    const found = AVAILABLE_COUPONS.find((c) => c.code === code);
    if (!found) {
      return { ok: false, message: 'Cupom inválido. Tente IMPERIAL10, CHURRASCO15 ou FRETEGRATIS.' };
    }
    const subtotal = cart.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
    if (found.minSubtotal && subtotal < found.minSubtotal) {
      return {
        ok: false,
        message: `Cupom ${found.code} exige pedido mínimo de R$ ${found.minSubtotal},00.`,
      };
    }
    setAppliedCoupon(found);
    return { ok: true, message: `Cupom ${found.code} aplicado com sucesso!` };
  };

  const handleSelectNavCategory = (
    filter: 'all' | 'destilados' | CategoryId,
    sectionId = 'catalogo'
  ) => {
    setSelectedFilter(filter);
    setActiveView('store');
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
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
    showToast(`Produto "${product.name}" cadastrado no catálogo`);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setCart((prev) => prev.filter((i) => i.product.id !== id));
  };

  const handleResetCatalog = () => {
    setProducts(INITIAL_PRODUCTS);
    showToast('Catálogo padrão restaurado');
  };

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      {/* 18+ Entry Verification Modal */}
      <AgeGateModal
        isOpen={showAgeGate}
        onConfirmAdult={handleConfirmAdult}
        onConfirmUnderage={handleConfirmUnderage}
      />

      {/* Sticky Header */}
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={totalCartItems}
        onOpenCart={() => setCartOpen(true)}
        activeView={activeView}
        onNavigateView={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectNavCategory={handleSelectNavCategory}
        ageStatus={ageStatus}
        onReopenAgeGate={() => setShowAgeGate(true)}
      />

      {/* Main Content */}
      <main className="flex-1">
        {activeView === 'store' && (
          <>
            <HeroBanner
              onShopNow={() =>
                document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' })
              }
              onViewOffers={() =>
                document.getElementById('ofertas')?.scrollIntoView({ behavior: 'smooth' })
              }
            />

            <OffersSection
              products={products}
              onOpenModal={setModalProduct}
              onAddToCart={handleAddToCart}
              ageStatus={ageStatus}
            />

            <CatalogSection
              products={products}
              selectedFilter={selectedFilter}
              onSelectFilter={setSelectedFilter}
              searchQuery={searchQuery}
              onClearSearch={() => setSearchQuery('')}
              onOpenModal={setModalProduct}
              onAddToCart={handleAddToCart}
              ageStatus={ageStatus}
            />

            <LocationSection />
          </>
        )}

        {activeView === 'checkout' && (
          <CheckoutPage
            items={cart}
            appliedCoupon={appliedCoupon}
            ageStatus={ageStatus}
            onReopenAgeGate={() => setShowAgeGate(true)}
            onBackToStore={() => setActiveView('store')}
          />
        )}

        {activeView === 'admin' && (
          <AdminPanel
            products={products}
            onUpdateProduct={handleUpdateProduct}
            onAddProduct={handleAddProduct}
            onDeleteProduct={handleDeleteProduct}
            onResetCatalog={handleResetCatalog}
            onBackToStore={() => setActiveView('store')}
          />
        )}
      </main>

      {/* Footer */}
      <Footer
        onSelectNavCategory={handleSelectNavCategory}
        onNavigateView={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Product Detail Modal */}
      <ProductModal
        product={modalProduct}
        onClose={() => setModalProduct(null)}
        onAddToCart={handleAddToCart}
        isRestricted={Boolean(modalProduct?.isAlcoholic && ageStatus === 'underage')}
      />

      {/* Persistent Cart Drawer */}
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
          setActiveView('checkout');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Floating WhatsApp Button across all views */}
      <WhatsAppButton />

      {/* Subtle Add-to-Cart Toast */}
      {toastMessage && (
        <div className="fixed bottom-20 left-1/2 z-[75] flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#0B1E3D] px-5 py-3 text-xs font-bold text-white shadow-2xl ring-1 ring-white/15 animate-modal-content">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
