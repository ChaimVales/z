// כפתור העתקת נ.צ של ישות עם מיקום
import { MapPin } from 'lucide-react';
import { IconButton } from '@/components/common/IconButton';
import { useClipboard } from '@/hooks/useClipboard';
import { useAnalytics } from '@/hooks/useAnalytics';
import { formatCoords } from '@/utils/coords';
import { TEXTS } from '@/config/constants';
import type { GeoPoint } from '@/types/entity.types';

// תכונות - נקודת ציון להעתקה
interface CopyCoordsButtonProps {
  point: GeoPoint;
  entityId?: string;
}

// כפתור שמעתיק "lat, lng" ושולח אירוע
export const CopyCoordsButton = ({ point, entityId }: CopyCoordsButtonProps) => {
  const { copy } = useClipboard();
  const { log } = useAnalytics();

  // ביצוע ההעתקה ושליחת אירוע אנליטיקה
  const handleClick = async () => {
    const ok = await copy(formatCoords(point));
    if (ok) log('coords_copied', { entityId });
  };

  return <IconButton aria-label={TEXTS.copyCoords} icon={<MapPin />} onClick={handleClick} />;
};
