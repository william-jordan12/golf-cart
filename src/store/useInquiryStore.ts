import { create } from 'zustand';

export interface InquiryItem {
  productId: string;
  model: string;
  name: string;
  quantity: number;
}

interface InquiryStore {
  items: InquiryItem[];
  isDrawerOpen: boolean;
  addItem: (item: InquiryItem) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearAll: () => void;
  toggleDrawer: () => void;
  openDrawer: () => void;
  closeDrawer: () => void;
  itemCount: () => number;
}

export const useInquiryStore = create<InquiryStore>((set, get) => ({
  items: [],
  isDrawerOpen: false,
  addItem: (item) => {
    const existing = get().items.find((i) => i.productId === item.productId);
    if (existing) {
      set({ items: get().items.map((i) => i.productId === item.productId ? { ...i, quantity: i.quantity + item.quantity } : i) });
    } else {
      set({ items: [...get().items, item] });
    }
  },
  removeItem: (productId) => set({ items: get().items.filter((i) => i.productId !== productId) }),
  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) { get().removeItem(productId); return; }
    set({ items: get().items.map((i) => i.productId === productId ? { ...i, quantity } : i) });
  },
  clearAll: () => set({ items: [] }),
  toggleDrawer: () => set((s) => ({ isDrawerOpen: !s.isDrawerOpen })),
  openDrawer: () => set({ isDrawerOpen: true }),
  closeDrawer: () => set({ isDrawerOpen: false }),
  itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
}));
