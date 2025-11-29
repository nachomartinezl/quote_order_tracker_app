import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import { goto } from '$app/navigation';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'sales' | 'purchases' | 'client';
}

interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

// 1. Initialize from LocalStorage (if available)
const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false
};

if (browser) {
  const stored = localStorage.getItem('wts_auth');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      initialState.user = parsed.user;
      initialState.token = parsed.token;
      initialState.isAuthenticated = !!parsed.token;
    } catch (e) {
      console.error("Failed to parse auth storage");
    }
  }
}

export const auth = writable<AuthState>(initialState);

// 2. Subscribe to changes to auto-save to LocalStorage & Cookie
auth.subscribe((value) => {
  if (browser) {
    if (value.token) {
      localStorage.setItem('wts_auth', JSON.stringify(value));
      document.cookie = `wts_auth=${value.token}; path=/; SameSite=Lax; max-age=${60 * 60 * 24 * 7}`; // 1 week
    } else {
      localStorage.removeItem('wts_auth');
      document.cookie = 'wts_auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    }
  }
});

// 3. Helper Actions
export const loginUser = (user: User, token: string) => {
  auth.set({ user, token, isAuthenticated: true });
  
  // Redirect based on role
  switch (user.role) {
    case 'admin': goto('/admin'); break;
    case 'sales': goto('/sales'); break;
    case 'purchases': goto('/purchases'); break;
    case 'client': goto('/client'); break;
    default: goto('/');
  }
};

export const logout = () => {
  auth.set({ user: null, token: null, isAuthenticated: false });
  goto('/login');
};