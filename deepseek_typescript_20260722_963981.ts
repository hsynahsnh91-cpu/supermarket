// src/store/index.ts
import { create } from 'zustand';
import { Product, CartItem, Order, UserProfile } from '../types';

// متجر سلة التسوق
interface CartStore {
  items: CartItem[];
  couponCode: string | null;
  discount: number;
  
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  applyCoupon: (code: string) => void;
  clearCart: () => void;
  getTotal: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  couponCode: null,
  discount: 0,

  addToCart: (product, quantity = 1) => {
    set((state) => {
      const existingItem = state.items.find(
        (item) => item.product.id === product.id
      );

      if (existingItem) {
        return {
          items: state.items.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
        };
      }

      return {
        items: [...state.items, { product, quantity }],
      };
    });
  },

  removeFromCart: (productId) => {
    set((state) => ({
      items: state.items.filter((item) => item.product.id !== productId),
    }));
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeFromCart(productId);
      return;
    }

    set((state) => ({
      items: state.items.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      ),
    }));
  },

  applyCoupon: (code) => {
    // سيتم تنفيذ منطق التحقق من الكوبون
    set({ couponCode: code, discount: 0 }); // تحديث مؤقت
  },

  clearCart: () => {
    set({ items: [], couponCode: null, discount: 0 });
  },

  getTotal: () => {
    const { items, discount } = get();
    const subtotal = items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
    return subtotal - discount;
  },
}));

// متجر المفضلة
interface FavoritesStore {
  items: Product[];
  addToFavorites: (product: Product) => void;
  removeFromFavorites: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
}

export const useFavoritesStore = create<FavoritesStore>((set, get) => ({
  items: [],

  addToFavorites: (product) => {
    set((state) => ({
      items: [...state.items, product],
    }));
  },

  removeFromFavorites: (productId) => {
    set((state) => ({
      items: state.items.filter((item) => item.id !== productId),
    }));
  },

  isFavorite: (productId) => {
    return get().items.some((item) => item.id === productId);
  },
}));

// متجر المستخدم
interface UserStore {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isGuest: boolean;
  setUser: (user: UserProfile | null) => void;
  logout: () => void;
}

export const useUserStore = create<UserStore>((set) => ({
  user: null,
  isAuthenticated: false,
  isGuest: false,

  setUser: (user) => {
    set({
      user,
      isAuthenticated: !!user,
      isGuest: user?.role === 'guest',
    });
  },

  logout: () => {
    set({
      user: null,
      isAuthenticated: false,
      isGuest: false,
    });
  },
}));