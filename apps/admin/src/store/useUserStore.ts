import { create } from 'zustand';
import { UserInfo } from '@afg/types';
import { getToken, setToken, clearAuth, setUserInfo, getUserInfo } from '@afg/shared';

interface UserState {
  user: UserInfo | null;
  token: string | null;
  isAuthenticated: boolean;
  setUser: (user: UserInfo) => void;
  setToken: (token: string) => void;
  logout: () => void;
  init: () => void;
}

export const useUserStore = create<UserState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,

  setUser: (user) => {
    setUserInfo(user);
    set({ user, isAuthenticated: true });
  },

  setToken: (token) => {
    setToken(token);
    set({ token, isAuthenticated: true });
  },

  logout: () => {
    clearAuth();
    set({ user: null, token: null, isAuthenticated: false });
  },

  init: () => {
    const token = getToken();
    const user = getUserInfo() as UserInfo | null;
    if (token && user) {
      set({ token, user, isAuthenticated: true });
    }
  },
}));