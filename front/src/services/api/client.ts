// אינסטנס axios מרכזי - timeout, baseURL ואינטרספטורים
import axios, { AxiosError, AxiosInstance } from 'axios';
import { env } from '@/config/env';
import type { ApiError } from '@/types/api.types';

// בונה אינסטנס axios מוגדר מראש לפי משתני סביבה
const createClient = (): AxiosInstance => {
  const instance = axios.create({
    baseURL: env.apiBaseUrl,
    timeout: env.apiTimeoutMs,
    headers: { 'Content-Type': 'application/json' },
  });

  instance.interceptors.response.use(
    (res) => res,
    (err: AxiosError) => Promise.reject(normalizeError(err)),
  );

  return instance;
};

// ממיר שגיאת axios לאובייקט שגיאה אחיד
const normalizeError = (err: AxiosError): ApiError => ({
  status: err.response?.status,
  message: err.message,
  code: err.code,
  retryable: !err.response || (err.response.status ?? 0) >= 500,
});

export const apiClient = createClient();
