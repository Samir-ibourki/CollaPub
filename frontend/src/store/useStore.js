import { create } from "zustand";

const useUserStore = create((set) => ({
  role: "brand",
  showPassword: false,

  setRole: (role) => set({ role }),
  setShowPassword: () =>
    set((state) => ({ showPassword: !state.showPassword })),
}));

export default useUserStore;
