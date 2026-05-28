// ➕ חדש: כל הקובץ - parser טהור למחרוזות WKT (Well-Known Text)
// הבקאנד מחזיר גיאומטריה בפורמט WKT עם סדר קואורדינטות לא תקני: latitude longitude
// תומך ב-POINT, LINESTRING, POLYGON

import type { GeoPoint, GeoPolygon } from '@/types/entity.types';

// סוג הגיאומטריה המזוהה מתוך מחרוזת WKT
export type WktKind = 'POINT' | 'LINESTRING' | 'POLYGON' | 'UNKNOWN';

// תוצאה מאוחדת של parsing - רק אחד מהשדות יהיה מאוכלס לפי הסוג
export interface ParsedWkt {
  kind: WktKind;
  point?: GeoPoint;
  line?: GeoPoint[];
  polygon?: GeoPolygon;
}

// מנתח מחרוזת WKT ומחזיר אובייקט מובנה. אם לא תקין - מחזיר kind='UNKNOWN'
export const parseWkt = (wkt: string | null | undefined): ParsedWkt => {
  if (!wkt) return { kind: 'UNKNOWN' };
  const trimmed = wkt.trim();
  const upper = trimmed.toUpperCase();

  if (upper.startsWith('POINT')) return parsePoint(trimmed);
  if (upper.startsWith('LINESTRING')) return parseLineString(trimmed);
  if (upper.startsWith('POLYGON')) return parsePolygon(trimmed);
  return { kind: 'UNKNOWN' };
};

// ממיר זוג מספרים "lat lon" לאובייקט GeoPoint
const toGeoPoint = (pair: string): GeoPoint | null => {
  const parts = pair.trim().split(/\s+/);
  if (parts.length < 2) return null;
  const lat = Number(parts[0]);
  const lng = Number(parts[1]);
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  return { lat, lng };
};

// מחלץ את התוכן שבין סוגריים החיצוניים. דוגמה: "POINT (32 34)" -> "32 34"
const stripOuterParens = (s: string): string => {
  const open = s.indexOf('(');
  const close = s.lastIndexOf(')');
  if (open < 0 || close < 0) return '';
  return s.slice(open + 1, close).trim();
};

// פירוק POINT (lat lon)
const parsePoint = (wkt: string): ParsedWkt => {
  const inner = stripOuterParens(wkt);
  const point = toGeoPoint(inner);
  return point ? { kind: 'POINT', point } : { kind: 'UNKNOWN' };
};

// פירוק LINESTRING (lat lon, lat lon, ...)
const parseLineString = (wkt: string): ParsedWkt => {
  const inner = stripOuterParens(wkt);
  const points = inner.split(',').map(toGeoPoint).filter(Boolean) as GeoPoint[];
  return points.length >= 2 ? { kind: 'LINESTRING', line: points } : { kind: 'UNKNOWN' };
};

// פירוק POLYGON ((lat lon, lat lon, ...)) - לוקח טבעת חיצונית בלבד
const parsePolygon = (wkt: string): ParsedWkt => {
  const outer = stripOuterParens(wkt); // יוריד את הסוגריים החיצוניים של POLYGON(...)
  const ring = stripOuterParens(outer); // יוריד את הסוגריים של הטבעת הראשונה
  const points = ring.split(',').map(toGeoPoint).filter(Boolean) as GeoPoint[];
  return points.length >= 3 ? { kind: 'POLYGON', polygon: points } : { kind: 'UNKNOWN' };
};
