// טיפוסי ישויות מבצעיות המוצגות בתשובות ובמפה

// סוג הישות לפי השפה המשותפת ב-mapit
export type EntityKind =
  | 'target'
  | 'mission'
  | 'enemy_sighting'
  | 'event_sighting'
  | 'tmk'
  | 'coordination_line'
  | 'landing_zone'
  | 'force'
  | 'area'
  | 'point'
  | 'unknown';

// נקודת ציון גיאוגרפית
export interface GeoPoint {
  lat: number;
  lng: number;
}

// פוליגון לאזור (רשימת קודקודים)
export type GeoPolygon = GeoPoint[];

// ייצוג ישות בודדת
export interface Entity {
  id: string;
  name: string;
  kind: EntityKind;
  location?: GeoPoint;
  polygon?: GeoPolygon;
  iconKey?: string; // 🔧 מפתח אייקון לפי השפה של mapit
  metadata?: Record<string, unknown>;
}
