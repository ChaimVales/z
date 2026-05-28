// טיפוסי פעולות מפה המועברים למפת האקוסיסטם החיצונית
import type { Entity, GeoPoint, GeoPolygon } from './entity.types';

// סוגי פעולה אפשריים על המפה
export type MapActionKind =
  | 'focus_entity'
  | 'show_entities'
  | 'highlight_entity'
  | 'show_nearby'
  | 'draw_distance'
  | 'show_area'
  | 'show_radius'
  | 'show_layer'
  | 'show_route'
  | 'clear';

// פעולה: מיקוד לישות בודדת + סימון
export interface FocusEntityAction {
  kind: 'focus_entity';
  entity: Entity;
  zoomRadiusMeters?: number;
}

// פעולה: הצגת כמה ישויות והתאמת התצוגה אליהן
export interface ShowEntitiesAction {
  kind: 'show_entities';
  entities: Entity[];
  primaryId?: string;
}

// פעולה: הדגשת ישות אחת על המפה
export interface HighlightEntityAction {
  kind: 'highlight_entity';
  entityId: string;
}

// פעולה: ישויות בקרבת ישות מרכזית
export interface ShowNearbyAction {
  kind: 'show_nearby';
  central: Entity;
  nearby: Entity[];
}

// פעולה: שרטוט מרחק בין שתי ישויות
export interface DrawDistanceAction {
  kind: 'draw_distance';
  from: Entity;
  to: Entity;
  distanceMeters: number;
}

// פעולה: הצגת אזור כפוליגון עם ישויות בתוכו
export interface ShowAreaAction {
  kind: 'show_area';
  polygon: GeoPolygon;
  entitiesInside?: Entity[];
}

// פעולה: רדיוס סביב ישות עם הדגשת ישויות בתוכו
export interface ShowRadiusAction {
  kind: 'show_radius';
  center: Entity;
  radiusMeters: number;
  entitiesInside?: Entity[];
}

// פעולה: הדלקת/הסתרת שכבת מידע
export interface ShowLayerAction {
  kind: 'show_layer';
  layerId: string;
  visible: boolean;
}

// פעולה: שרטוט מסלול בין שתי נקודות
export interface ShowRouteAction {
  kind: 'show_route';
  start: GeoPoint;
  end: GeoPoint;
  waypoints?: GeoPoint[];
}

// פעולה: ניקוי כל הסימונים
export interface ClearMapAction {
  kind: 'clear';
}

// איחוד של כל פעולות המפה
export type MapAction =
  | FocusEntityAction
  | ShowEntitiesAction
  | HighlightEntityAction
  | ShowNearbyAction
  | DrawDistanceAction
  | ShowAreaAction
  | ShowRadiusAction
  | ShowLayerAction
  | ShowRouteAction
  | ClearMapAction;
