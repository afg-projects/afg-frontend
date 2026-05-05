export const API_PREFIX = '/api';

export const STORAGE_KEYS = {
  TOKEN: 'afg_token',
  REFRESH_TOKEN: 'afg_refresh_token',
  USER_INFO: 'afg_user_info',
  THEME: 'afg_theme',
  LANGUAGE: 'afg_language',
} as const;

export const DEFAULT_PAGE_SIZE = 10;

export const HTTP_STATUS = {
  OK: 200,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  SERVER_ERROR: 500,
} as const;