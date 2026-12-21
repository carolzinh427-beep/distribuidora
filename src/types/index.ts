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

export type AgeStatus = 'unverified' | 'adult' | 'underage';

export type ActiveView = 'store' | 'checkout' | 'admin';
