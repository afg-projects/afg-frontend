import { request } from '../request';
import { LoginRequest, LoginResponse, UserInfo } from '@afg/types';

export const authApi = {
  login(data: LoginRequest): Promise<LoginResponse> {
    return request.post('/auth/login', data);
  },

  logout(): Promise<void> {
    return request.post('/auth/logout');
  },

  refreshToken(refreshToken: string): Promise<LoginResponse> {
    return request.post('/auth/refresh', { refreshToken });
  },

  getUserInfo(): Promise<UserInfo> {
    return request.get('/auth/userinfo');
  },

  getCaptcha(): Promise<{ captchaKey: string; captchaImage: string }> {
    return request.get('/auth/captcha');
  },
};