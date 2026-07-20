// apps/web/src/store/useAuthStore.ts
import { create } from "zustand";

interface AuthState {
  token: string | null;
  userEmail: string | null;
  setAuth: (token: string, email: string) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  // On load, check if a token already exists in the browser (Day 54 will make
  // this properly persistent — for now, this reads it once at startup).
  token: localStorage.getItem("token"),
  userEmail: localStorage.getItem("userEmail"),

  setAuth: (token, email) => {
    localStorage.setItem("token", token);
    localStorage.setItem("userEmail", email);
    set({ token, userEmail: email });
  },

  logout: () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    set({ token: null, userEmail: null });
  },
}));