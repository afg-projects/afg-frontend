import { useCallback } from 'react';
import { getToken, setToken, clearAuth, getUserInfo, setUserInfo } from '../utils/storage';

export const useAuth = () => {
  const isAuthenticated = useCallback(() => {
    return !!getToken();
  }, []);

  const login = useCallback((token: string, refreshToken: string, userInfo: unknown) => {
    setToken(token);
    setUserInfo(userInfo);
  }, []);

  const logout = useCallback(() => {
    clearAuth();
  }, []);

  const user = useCallback(() => {
    return getUserInfo();
  }, []);

  return {
    isAuthenticated,
    login,
    logout,
    user,
  };
};