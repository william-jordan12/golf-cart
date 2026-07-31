import { create } from 'zustand';

export interface FilterState {
  categories: string[];
  passengerCapacity: number[];
  batteryType: string[];
  searchQuery: string;
  viewMode: 'grid' | 'list';
  setCategories: (categories: string[]) => void;
  toggleCategory: (category: string) => void;
  setPassengerCapacity: (capacities: number[]) => void;
  togglePassengerCapacity: (capacity: number) => void;
  setBatteryType: (types: string[]) => void;
  toggleBatteryType: (type: string) => void;
  setSearchQuery: (query: string) => void;
  setViewMode: (mode: 'grid' | 'list') => void;
  resetFilters: () => void;
}

const initialState = { categories: [] as string[], passengerCapacity: [] as number[], batteryType: [] as string[], searchQuery: '', viewMode: 'grid' as const };

export const useFilterStore = create<FilterState>((set, get) => ({
  ...initialState,
  setCategories: (categories) => set({ categories }),
  toggleCategory: (category) => {
    const current = get().categories;
    if (current.includes(category)) { set({ categories: current.filter((c) => c !== category) }); }
    else { set({ categories: [...current, category] }); }
  },
  setPassengerCapacity: (capacities) => set({ passengerCapacity: capacities }),
  togglePassengerCapacity: (capacity) => {
    const current = get().passengerCapacity;
    if (current.includes(capacity)) { set({ passengerCapacity: current.filter((c) => c !== capacity) }); }
    else { set({ passengerCapacity: [...current, capacity] }); }
  },
  setBatteryType: (types) => set({ batteryType: types }),
  toggleBatteryType: (type) => {
    const current = get().batteryType;
    if (current.includes(type)) { set({ batteryType: current.filter((t) => t !== type) }); }
    else { set({ batteryType: [...current, type] }); }
  },
  setSearchQuery: (query) => set({ searchQuery: query }),
  setViewMode: (mode) => set({ viewMode: mode }),
  resetFilters: () => set(initialState),
}));
