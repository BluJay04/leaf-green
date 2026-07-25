import { create } from 'zustand';
import { Spice } from '@/data/spices';

export interface CartItem extends Spice {
  quantity: number;
}

interface CartStore {
  items: CartItem[];
  isOpen: boolean;
  addItem: (spice: Spice, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  toggleCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  clearCart: () => void;
}

export const useCartStore = create<CartStore>((set) => ({
  items: [],
  isOpen: false,
  addItem: (spice, quantity = 1) => set((state) => {
    const existingItem = state.items.find(item => item.id === spice.id);
    if (existingItem) {
      return {
        items: state.items.map(item =>
          item.id === spice.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        ),
        isOpen: true
      };
    }
    return { items: [...state.items, { ...spice, quantity }], isOpen: true };
  }),
  removeItem: (id) => set((state) => ({
    items: state.items.filter(item => item.id !== id)
  })),
  updateQuantity: (id, quantity) => set((state) => ({
    items: state.items.map(item =>
      item.id === id ? { ...item, quantity } : item
    )
  })),
  toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),
  openCart: () => set({ isOpen: true }),
  closeCart: () => set({ isOpen: false }),
  clearCart: () => set({ items: [] }),
}));
