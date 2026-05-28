// ➕ חדש: כל הקובץ - מיפוי בין ישות הבקאנד (WKT + layer) לישות הפרונט (location/polygon + kind)

import type { Entity, EntityKind } from '@/types/entity.types';
import { parseWkt } from '@/utils/wkt';
import type { BackendEntity } from './backend.types';

// מיפוי שמות שכבות מהבקאנד לסוגי ישות בפרונט
// ערכים שלא נמצאים במפה יקבלו 'unknown'
const LAYER_TO_KIND: Record<string, EntityKind> = {
  targets: 'target',
  missions: 'mission',
  enemy_sightings: 'enemy_sighting',
  event_sightings: 'event_sighting',
  tmk: 'tmk',
  coordination_lines: 'coordination_line',
  landing_zones: 'landing_zone',
  forces: 'force',
  areas: 'area',
  points: 'point',
};

// ממיר שם שכבה לסוג ישות. אם אין מיפוי - מחזיר 'unknown'
const mapLayerToKind = (layer: string | null | undefined): EntityKind => {
  if (!layer) return 'unknown';
  return LAYER_TO_KIND[layer.toLowerCase()] ?? 'unknown';
};

// ממיר ישות בודדת מהבקאנד למבנה של הפרונט
export const adaptBackendEntity = (be: BackendEntity): Entity | null => {
  // ללא entity_id אי אפשר לזהות ישות חד-משמעית
  if (!be.entity_id) return null;

  const parsed = parseWkt(be.geometry);
  const kind = mapLayerToKind(be.layer);

  const entity: Entity = {
    id: be.entity_id,
    name: be.name ?? '',
    kind,
  };

  if (parsed.kind === 'POINT' && parsed.point) {
    entity.location = parsed.point;
  } else if (parsed.kind === 'POLYGON' && parsed.polygon) {
    entity.polygon = parsed.polygon;
  } else if (parsed.kind === 'LINESTRING' && parsed.line) {
    // קווים נשמרים ב-metadata כי אין שדה ייעודי בטיפוס הפרונט
    entity.metadata = { line: parsed.line };
  }

  return entity;
};

// ממיר רשימת ישויות. דוחה ישויות לא תקפות
export const adaptBackendEntities = (list: BackendEntity[]): Entity[] =>
  list.map(adaptBackendEntity).filter((e): e is Entity => e !== null);
