// ➕ חדש: כל הקובץ - שירות איתחול משתמש בבקאנד (/init)
// יש לקרוא לזה פעם אחת בעלייה של האפליקציה, לפני קריאות /chat
// השרת שומר את ההקשר העסקי (יחידה, תפקיד, תוכנית וכו') לפי user_personal_number

import { apiClient } from './client';
import { env } from '@/config/env';
import type { BackendInitRequest } from './adapters/backend.types';

// הקשר עסקי של המשתמש - כל השדות אופציונליים
// בפרודקשן: יגיע מהאקוסיסטם דרך postMessage / window event / API
export interface InitContext {
  unit?: string;
  reality?: string;
  module?: string;
  role?: string;
  plan?: string;
  case?: string;
}

// שולח את הקשר המשתמש לבקאנד. מחזיר 204 (No Content)
export const initUserContext = async (ctx: InitContext = {}): Promise<void> => {
  const body: BackendInitRequest = {
    unit: ctx.unit ?? null,
    reality: ctx.reality ?? null,
    module: ctx.module ?? null,
    role: ctx.role ?? null,
    plan: ctx.plan ?? null,
    case: ctx.case ?? null,
  };
  await apiClient.post(env.endpoints.init, body);
};
