import { create } from 'zustand';
import { CartItem } from '@/types/product';

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id:  string, quantity: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  
  addItem: (item) => set((state) => {
    const existingItem = state.items. find(
      (i) => i.id === item.id && i.selectedSize === item.selectedSize && i.selectedColor === item.selectedColor
    );
    
    if (existingItem) {
      return {
        items: state.items.map((i) =>
          i === existingItem ? { ...i, quantity: i.quantity + item.quantity } : i
        ),
      };
    }
    
    return { items: [...state.items, item] };
  }),
  
  removeItem: (id) => set((state) => ({
    items: state.items. filter((item) => item.id !== id),
  })),
  
  updateQuantity: (id, quantity) => set((state) => ({
    items: state.items. map((item) =>
      item.id === id ? { ...item, quantity:  Math.max(0, quantity) } : item
    ).filter((item) => item.quantity > 0),
  })),
  
  clearCart: () => set({ items: [] }),
  
  getTotalPrice: () => {
    const items = get().items;
    return items.reduce((total, item) => total + item.price * item.quantity, 0);
  },
  
  getTotalItems: () => {
    const items = get().items;
    return items.reduce((total, item) => total + item.quantity, 0);
  },
}));