// אינסטנס axios מרכזי - timeout, baseURL, headers ואינטרספטורים
import axios, { AxiosError, AxiosInstance, InternalAxiosRequestConfig } from 'axios'; // ✏️ שינוי: הוספת InternalAxiosRequestConfig לטיפוס interceptor
import { env } from '@/config/env';
import type { ApiError } from '@/types/api.types';

// ➕ חדש: שמות headers שנדרשים ע"י הבקאנד בכל endpoint
const HEADER_API_KEY = 'api-key';
const HEADER_USER_PERSONAL_NUMBER = 'user-personal-number';

// ➕ חדש: מזריק headers נדרשים לכל בקשה לפני שליחה
// בפרודקשן: יש להחליף את הקריאות ל-env לקריאות מ-context שמקבל מהאקוסיסטם
const attachAuthHeaders = (config: InternalAxiosRequestConfig): InternalAxiosRequestConfig => {
  config.headers.set(HEADER_API_KEY, env.apiKey);
  config.headers.set(HEADER_USER_PERSONAL_NUMBER, env.userPersonalNumber);
  return config;
};

// בונה אינסטנס axios מוגדר מראש לפי משתני סביבה
const createClient = (): AxiosInstance => {
  const instance = axios.create({
    baseURL: env.apiBaseUrl,
    timeout: env.apiTimeoutMs,
    headers: { 'Content-Type': 'application/json' },
  });

  // ➕ חדש: request interceptor שמוסיף את ה-headers הנדרשים לכל בקשה
  instance.interceptors.request.use(attachAuthHeaders);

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
