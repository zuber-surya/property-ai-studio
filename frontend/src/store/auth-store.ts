"use client";

import { create } from "zustand";
import {
  apiLogin,
  apiMe,
  apiRefresh,
  apiRegister,
  type AuthUser,
} from "@/src/lib/api";
import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  setTokens,
} from "@/src/lib/auth-storage";

interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  hydrated: boolean;
  error: string | null;
  hydrate: () => Promise<void>;
  refreshSession: () => Promise<string | null>;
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
      const refresh = getRefreshToken();
      if (!refresh) {
        clearTokens();
        set({ user: null, hydrated: true });
        return;
      }
      try {
        const tokens = await apiRefresh(refresh);
        setTokens(tokens.access_token, tokens.refresh_token);
        const user = await apiMe(tokens.access_token);
        set({ user, hydrated: true, error: null });
      } catch {
        clearTokens();
        set({ user: null, hydrated: true });
      }
    }
  },

  refreshSession: async () => {
    const refresh = getRefreshToken();
    if (!refresh) return null;
    try {
      const tokens = await apiRefresh(refresh);
      setTokens(tokens.access_token, tokens.refresh_token);
      const user = await apiMe(tokens.access_token);
      set({ user, hydrated: true, error: null });
      return tokens.access_token;
    } catch {
      clearTokens();
      set({ user: null, hydrated: true });
      return null;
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
