export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    ME: '/auth/me',
    LOGOUT: '/auth/logout',
  },
} as const

export const STORAGE_KEYS = {
  TOKEN: 'token',
  THEME: 'theme-storage',
} as const
