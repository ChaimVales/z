// כפתור פתיחת חלון היסטוריית שיחות
import { History } from 'lucide-react';
import { IconButton } from '@/components/common/IconButton';
import { Tooltip } from '@/components/common/Tooltip';
import { TEXTS } from '@/config/constants';

// תכונות הכפתור - פותח דיאלוג היסטוריה
interface HistoryButtonProps {
  onOpen: () => void;
}

// כפתור עם טולטיפ הסבר על מגבלת 30 השיחות
export const HistoryButton = ({ onOpen }: HistoryButtonProps) => (
  <Tooltip content={TEXTS.historyTooltip}>
    <IconButton aria-label="היסטוריה" icon={<History />} onClick={onOpen} />
  </Tooltip>
);
