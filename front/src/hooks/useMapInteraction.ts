// הוק לשליחת פעולות מפה לאקוסיסטם החיצוני
import { useCallback } from 'react';
import { dispatchMapAction, dispatchMapActions } from '@/services/map/mapBridge';
import type { Entity } from '@/types/entity.types';
import type { MapAction } from '@/types/map.types';
import { env } from '@/config/env';

// מחזיר ממשק נוח לשליחת פעולות מפה מהקומפוננטות
export const useMapInteraction = () => {
  // מיקוד לישות בודדת על המפה
  const focusEntity = useCallback((entity: Entity) => {
    dispatchMapAction({
      kind: 'focus_entity',
      entity,
      zoomRadiusMeters: env.mapDefaultRadiusMeters,
    });
  }, []);

  // הצגת כמה ישויות עם התאמת תצוגה
  const showEntities = useCallback((entities: Entity[], primaryId?: string) => {
    dispatchMapAction({ kind: 'show_entities', entities, primaryId });
  }, []);

  // הדגשת ישות לפי id
  const highlightEntity = useCallback((entityId: string) => {
    dispatchMapAction({ kind: 'highlight_entity', entityId });
  }, []);

  // ביצוע רצף פעולות שהגיע מהבקאנד
  const runActions = useCallback((actions: MapAction[]) => {
    dispatchMapActions(actions);
  }, []);

  // ניקוי כל הסימונים
  const clear = useCallback(() => {
    dispatchMapAction({ kind: 'clear' });
  }, []);

  return { focusEntity, showEntities, highlightEntity, runActions, clear };
};
