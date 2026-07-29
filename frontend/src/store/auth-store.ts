"use client";

import { create } from "zustand";
import {
  apiLogin,
  apiMe,
  apiRegister,
  type AuthUser,
} from "@/src/lib/api";
import {
  clearTokens,
  getAccessToken,
  setTokens,
} from "@/src/lib/auth-storage";

interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  hydrated: boolean;
  error: string | null;
  hydrate: () => Promise<void>;
  login: (email: string, password: string) => Promise<AuthUser>;
  register: (email: string, password: string) => Promise<void>;
  logout: () => void;
  clearError: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  hydrated: false,
  error: null,

  clearError: () => set({ error: null }),

  hydrate: async () => {
    const token = getAccessToken();
    if (!token) {
      set({ user: null, hydrated: true });
      return;
    }
    try {
      const user = await apiMe(token);
      set({ user, hydrated: true });
    } catch {
      clearTokens();
      set({ user: null, hydrated: true });
    }
  },

  login: async (email, password) => {
    set({ loading: true, error: null });
    try {
      const tokens = await apiLogin(email, password);
      setTokens(tokens.access_token, tokens.refresh_token);
      const user = await apiMe(tokens.access_token);
      set({ user, loading: false });
      return user;
    } catch (e) {
      const message = e instanceof Error ? e.message : "Login failed";
      set({ loading: false, error: message });
      throw e;
    }
  },

  register: async (email, password) => {
    set({ loading: true, error: null });
    try {
      await apiRegister(email, password);
      set({ loading: false });
    } catch (e) {
      const message = e instanceof Error ? e.message : "Registration failed";
      set({ loading: false, error: message });
      throw e;
    }
  },

  logout: () => {
    clearTokens();
    set({ user: null, error: null });
  },
}));
