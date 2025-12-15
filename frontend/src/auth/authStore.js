import {create} from 'zustand';

const STORAGE_KEY = 'mve_auth_v1';

const persisted = (() => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : { token: null, user: null };
  } catch (e) {
    return { token: null, user: null };
  }
})();

export const useAuthStore = create((set, get) => ({
  token: persisted.token,
  user: persisted.user,
  setAuth: (token, user) => {
    set({ token, user });
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, user })); } catch (e) {}
  },
  clearAuth: () => {
    set({ token: null, user: null });
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
  },
  getToken: () => get().token,
  isAuthenticated: () => Boolean(get().token)
}));

export const getToken = () => useAuthStore.getState().token;

