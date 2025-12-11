import { create } from "zustand";

export const useUIStore = create((set) => ({
  loading: false,
  setLoading: (v: boolean) => set({ loading: v })
}));
