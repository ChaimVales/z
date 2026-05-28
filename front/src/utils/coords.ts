// פונקציות עזר לעבודה עם נקודות גיאוגרפיות
import type { GeoPoint } from '@/types/entity.types';

// פורמט נ.צ לתצוגה ולהעתקה
export const formatCoords = (point: GeoPoint, digits = 5): string =>
  `${point.lat.toFixed(digits)}, ${point.lng.toFixed(digits)}`;

// בדיקה האם נקודה תקפה
export const isValidPoint = (p: unknown): p is GeoPoint =>
  !!p &&
  typeof (p as GeoPoint).lat === 'number' &&
  typeof (p as GeoPoint).lng === 'number';
