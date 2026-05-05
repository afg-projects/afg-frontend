export interface User {
  id: number;
  username: string;
  realName: string;
  email?: string;
  phone?: string;
  avatar?: string;
  status: UserStatus;
  tenantId?: number;
  createdAt: string;
  updatedAt: string;
}

export enum UserStatus {
  ACTIVE = 1,
  DISABLED = 0,
}

export interface UserInfo {
  id: number;
  username: string;
  realName: string;
  avatar?: string;
}

export interface LoginRequest {
  username: string;
  password: string;
  captcha?: string;
  captchaKey?: string;
}

export interface LoginResponse {
  token: string;
  refreshToken: string;
  expiresIn: number;
}

export interface UserQuery {
  username?: string;
  realName?: string;
  status?: UserStatus;
  page: number;
  size: number;
}