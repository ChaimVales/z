// שירות אנליטיקה - שליחת אירועי שימוש לבקאנד
import { apiClient } from './client';
import { env } from '@/config/env';
import type { AnalyticsEvent } from '@/types/analytics.types';

// שולח אירוע אנליטיקה בודד (לא חוסם, לא נכשל ב-UI במקרה תקלה)
export const trackEvent = async (event: AnalyticsEvent): Promise<void> => {
  if (!env.analyticsEnabled || !env.endpoints.analytics) return;
  try {
    await apiClient.post(env.endpoints.analytics, event);
  } catch {
    /* אנליטיקה לא צריכה לשבור את ה-UI */
  }
};
