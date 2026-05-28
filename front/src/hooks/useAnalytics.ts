// הוק לשליחת אירועי אנליטיקה - עוטף את השירות
import { useCallback } from 'react';
import { trackEvent } from '@/services/api/analytics.service';
import type { AnalyticsEvent, AnalyticsEventKind } from '@/types/analytics.types';

// מחזיר פונקציה לשליחת אירוע אנליטיקה אחיד
export const useAnalytics = () => {
  // שולח אירוע בודד עם זמן עכשווי
  const log = useCallback(
    (kind: AnalyticsEventKind, payload?: Record<string, unknown>) => {
      const event: AnalyticsEvent = {
        kind,
        timestamp: Date.now(),
        payload,
        // 🔧 כאן ניתן להזריק את user (מס' אישי / תפקיד / איזור עניין)
      };
      void trackEvent(event);
    },
    [],
  );

  return { log };
};
