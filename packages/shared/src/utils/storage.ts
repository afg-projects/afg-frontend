const TOKEN_KEY = 'afg_token';
const REFRESH_TOKEN_KEY = 'afg_refresh_token';
const USER_INFO_KEY = 'afg_user_info';

export const getToken = (): string | null => {
  return localStorage.getItem(TOKEN_KEY);
};

export const setToken = (token: string): void => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const removeToken = (): void => {
  localStorage.removeItem(TOKEN_KEY);
};

export const getRefreshToken = (): string | null => {
  return localStorage.getItem(REFRESH_TOKEN_KEY);
};

export const setRefreshToken = (token: string): void => {
  localStorage.setItem(REFRESH_TOKEN_KEY, token);
};

export const removeRefreshToken = (): void => {
  localStorage.removeItem(REFRESH_TOKEN_KEY);
};

export const getUserInfo = (): unknown | null => {
  const info = localStorage.getItem(USER_INFO_KEY);
  return info ? JSON.parse(info) : null;
};

export const setUserInfo = (info: unknown): void => {
  localStorage.setItem(USER_INFO_KEY, JSON.stringify(info));
};

export const removeUserInfo = (): void => {
  localStorage.removeItem(USER_INFO_KEY);
};

export const clearAuth = (): void => {
  removeToken();
  removeRefreshToken();
  removeUserInfo();
};