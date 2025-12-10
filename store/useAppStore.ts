// store/useAppStore.ts
import { create } from "zustand";

// Define the Book type (or import from your types)
export type Book = {
  id: number;
  title: string;
  price: number;
};

// Define the store's state and actions
type AppStore = {
  // Filter state
  searchTerm: string;
  setSearchTerm: (term: string) => void;

  // Cart state
  cartItems: Book[];
  addToCart: (book: Book) => void;
  removeFromCart: (index: number) => void;
};

// Create the Zustand store
export const useAppStore = create<AppStore>((set) => ({
  // Filter state & actions
  searchTerm: "",
  setSearchTerm: (term) => set({ searchTerm: term }),

  // Cart state & actions
  cartItems: [],
  addToCart: (book) =>
    set((state) => ({
      cartItems: [...state.cartItems, book],
    })),
  removeFromCart: (index) =>
    set((state) => ({
      cartItems: state.cartItems.filter((_, i) => i !== index),
    })),
}));
