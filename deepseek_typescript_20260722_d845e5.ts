// src/types/index.ts
export type UserRole = 'customer' | 'guest' | 'manager' | 'admin';

export interface UserProfile {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  role: UserRole;
  avatar_url?: string;
  created_at: string;
  addresses?: Address[];
}

export interface Address {
  id: string;
  user_id: string;
  label: string;
  street: string;
  city: string;
  area: string;
  building?: string;
  floor?: string;
  apartment?: string;
  is_default: boolean;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
}

export interface Product {
  id: string;
  name: string;
  name_en?: string;
  description: string;
  description_en?: string;
  price: number;
  original_price?: number;
  images: string[];
  category_id: string;
  category?: Category;
  unit: string;
  stock_quantity: number;
  min_order_quantity: number;
  max_order_quantity?: number;
  is_available: boolean;
  is_featured: boolean;
  discount_percentage?: number;
  sales_count: number;
  rating: number;
  reviews_count: number;
  created_at: string;
  updated_at: string;
}

export interface Category {
  id: string;
  name: string;
  name_en?: string;
  description?: string;
  image_url?: string;
  icon?: string;
  parent_id?: string;
  sort_order: number;
  is_active: boolean;
  products_count: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  user_id: string;
  order_number: string;
  status: OrderStatus;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  delivery_fee: number;
  total: number;
  payment_method: PaymentMethod;
  payment_status: PaymentStatus;
  delivery_address: Address;
  coupon_code?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export type OrderStatus = 
  | 'pending'
  | 'confirmed'
  | 'preparing'
  | 'delivering'
  | 'delivered'
  | 'cancelled';

export type PaymentMethod = 
  | 'cash_on_delivery'
  | 'credit_card'
  | 'wallet';

export type PaymentStatus = 
  | 'pending'
  | 'paid'
  | 'failed'
  | 'refunded';

export interface OrderItem {
  product_id: string;
  product_name: string;
  quantity: number;
  unit_price: number;
  total_price: number;
  image_url?: string;
}

export interface Coupon {
  id: string;
  code: string;
  description: string;
  discount_type: 'percentage' | 'fixed';
  discount_value: number;
  min_order_amount?: number;
  max_discount?: number;
  valid_from: string;
  valid_until: string;
  usage_limit?: number;
  usage_count: number;
  is_active: boolean;
}

export interface Offer {
  id: string;
  title: string;
  description?: string;
  image_url: string;
  product_id?: string;
  product?: Product;
  category_id?: string;
  discount_percentage?: number;
  start_date: string;
  end_date: string;
  is_active: boolean;
}