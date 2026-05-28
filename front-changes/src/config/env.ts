// טוען ומחזיר את משתני הסביבה של Vite בצורה מסודרת וטיפוסית

// המרה בטוחה ל-boolean
const toBool = (v: string | undefined, fallback = false): boolean =>
  v === undefined ? fallback : v.toLowerCase() === 'true';

// המרה בטוחה ל-number עם ברירת מחדל
const toNumber = (v: string | undefined, fallback: number): number => {
  const n = Number(v);
  return Number.isFinite(n) ? n : fallback;
};

// אובייקט ENV מרוכז - שימוש יחיד מכל המקומות
export const env = {
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '',
  endpoints: {
    init: import.meta.env.VITE_API_INIT_ENDPOINT ?? '/init', // ➕ חדש: endpoint לאיתחול משתמש
    chat: import.meta.env.VITE_API_CHAT_ENDPOINT ?? '',
    // ❌ נמחק: stop: import.meta.env.VITE_API_STOP_ENDPOINT ?? '',
    // אין endpoint כזה בבקאנד. עצירה תתבצע ב-AbortController מקומית
    history: import.meta.env.VITE_API_HISTORY_ENDPOINT ?? '',
    conversation: import.meta.env.VITE_API_CONVERSATION_ENDPOINT ?? '',
    feedback: import.meta.env.VITE_API_FEEDBACK_ENDPOINT ?? '',
    analytics: import.meta.env.VITE_API_ANALYTICS_ENDPOINT ?? '', // נשאר כפי שהיה - השירות מטפל ב-endpoint ריק
  },
  // ➕ חדש: ערכי headers שנשלחים בכל בקשה. בפרודקשן יוחלפו ע"י context מהאקוסיסטם
  apiKey: import.meta.env.VITE_API_KEY ?? '',
  userPersonalNumber: import.meta.env.VITE_USER_PERSONAL_NUMBER ?? '',
  forumChatUrl: import.meta.env.VITE_FORUM_CHAT_URL ?? '',
  historyMaxItems: toNumber(import.meta.env.VITE_HISTORY_MAX_ITEMS, 30),
  mapDefaultRadiusMeters: toNumber(import.meta.env.VITE_MAP_DEFAULT_RADIUS_METERS, 2000),
  apiTimeoutMs: toNumber(import.meta.env.VITE_API_TIMEOUT_MS, 60000),
  analyticsEnabled: toBool(import.meta.env.VITE_ANALYTICS_ENABLED, true),
} as const;
