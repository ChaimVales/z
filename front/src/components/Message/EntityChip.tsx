// "צ'יפ" של ישות מפתית - לחיצה מבצעת פעולה במפה
import { useMapInteraction } from '@/hooks/useMapInteraction';
import { useAnalytics } from '@/hooks/useAnalytics';
import type { Entity } from '@/types/entity.types';
import styles from './EntityChip.module.css';

// תכונות הצ'יפ - הישות עצמה
interface EntityChipProps {
  entity: Entity;
}

// תווית אינטראקטיבית של ישות
export const EntityChip = ({ entity }: EntityChipProps) => {
  const { focusEntity, highlightEntity } = useMapInteraction();
  const { log } = useAnalytics();

  // טיפול בלחיצה: מסמן ומקרב למפה
  const handleClick = () => {
    log('entity_clicked', { id: entity.id, kind: entity.kind });
    highlightEntity(entity.id);
    if (entity.location || entity.polygon) focusEntity(entity);
  };

  return (
    <button className={styles.chip} onClick={handleClick} type="button">
      <span className={styles.kind}>{entity.kind}</span>
      <span className={styles.name}>{entity.name}</span>
    </button>
  );
};
