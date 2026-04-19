import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface CartItem {
  id: string | number;
  name: string;
  price: number;
  qty: number;
  img: string;
}

export interface StoreState {
  cartItems: CartItem[];
  addToCart: (item: Omit<CartItem, 'qty'>) => void;
  removeFromCart: (id: string | number) => void;
  updateQuantity: (id: string | number, delta: number) => void;
  clearCart: () => void;
}

export const useStore = create<StoreState>()(
  persist(
    (set) => ({
      cartItems: [],
      addToCart: (item) => set((state) => {
        const existingItem = state.cartItems.find(i => i.id === item.id);
        if (existingItem) {
          return { cartItems: state.cartItems.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i) };
        }
        return { cartItems: [...state.cartItems, { ...item, qty: 1 }] };
      }),
      removeFromCart: (id) => set((state) => ({
        cartItems: state.cartItems.filter(i => i.id !== id)
      })),
      updateQuantity: (id, delta) => set((state) => ({
        cartItems: state.cartItems.map(i => {
          if (i.id === id) {
            const newQty = Math.max(1, i.qty + delta);
            return { ...i, qty: newQty };
          }
          return i;
        })
      })),
      clearCart: () => set({ cartItems: [] }),
    }),
    {
      name: 'raghuveer-storage',
    }
  )
);
