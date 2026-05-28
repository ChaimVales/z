// הוק לניהול מצב פתיחה/סגירה של תשובה ארוכה
import { useState, useCallback } from 'react';
import { useAnalytics } from './useAnalytics';

// מחזיר state ופעולות toggle עם דיווח אנליטיקה
export const useExpandable = (initial = false, analyticsId?: string) => {
  const [expanded, setExpanded] = useState(initial);
  const { log } = useAnalytics();

  // הופך את מצב הפתיחה ומדווח אנליטיקה
  const toggle = useCallback(() => {
    setExpanded((prev) => {
      const next = !prev;
      log(next ? 'message_expanded' : 'message_collapsed', { id: analyticsId });
      return next;
    });
  }, [analyticsId, log]);

  return { expanded, toggle };
};
