export type CategoryId =
  | 'cervejas'
  | 'vodkas'
  | 'whiskys'
  | 'gin'
  | 'vinhos'
  | 'espumantes'
  | 'energeticos'
  | 'refrigerantes'
  | 'aguas'
  | 'sucos'
  | 'gelo-acessorios';

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  shortName: string;
  group: 'alcolicos' | 'nao-alcolicos' | 'conveniencia';
  description: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategoryId;
  shortDescription: string;
  fullDescription: string;
  origin: string;
  manufacturer: string;
  volume: string;
  abv: string | null;
  isAlcoholic: boolean;
  flavorProfile: string[];
  servingSuggestions: string;
  price: number;
  originalPrice?: number;
  image: string;
  badge?: string;
  isWeeklyDeal?: boolean;
  isCombo?: boolean;
  chilled?: boolean;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Coupon {
  code: string;
  description: string;
  type: 'percent' | 'fixed' | 'free_shipping';
  value: number;
  minSubtotal?: number;
}

export interface CheckoutFormData {
  fullName: string;
  cpf: string;
  phone: string;
  birthDate: string;
  cep: string;
  street: string;
  number: string;
  complement: string;
  neighborhood: string;
  city: string;
  state: string;
  paymentMethod: 'pix';
  notes: string;
}

export interface OrderRecord {
  id: string;
  createdAt: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  couponCode?: string;
  customerName: string;
  customerCpf: string;
  customerPhone: string;
  addressSummary: string;
  pixTxid: string;
  pixMode: 'DEMO' | 'LIVE';
}

export interface SupplierLead {
  id: string;
  createdAt: string;
  personName: string;
  companyName: string;
  companyLocation: string;
  companySize: string;
  drinkTypes: string[];
  notes?: string;
}

export interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  cpf: string;
  phone: string;
  passwordHash: string;
  createdAt: string;
  orders: OrderRecord[];
}

export interface PromoSlide {
  id: string;
  title: string;
  highlight: string;
  subtitle: string;
  ctaLabel: string;
  ctaRoute: ActiveRoute;
  couponCode?: string;
  imageUrl?: string;
}

export type AgeStatus = 'unverified' | 'adult' | 'underage';

export type ActiveRoute =
  | '/'
  | '/bebidas'
  | '/checkout'
  | '/conta'
  | '/fornecedor'
  | '/recorrente'
  | '/admin-imperial'
  | `/artigos/${string}`;
