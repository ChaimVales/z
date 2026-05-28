// כפתור עצירת יצירת תשובה
import { Square } from 'lucide-react';
import { IconButton } from '@/components/common/IconButton';
import { TEXTS } from '@/config/constants';

// תכונות הכפתור
interface StopButtonProps {
  onClick: () => void;
}

// כפתור עצירה במצב יצירת תשובה
export const StopButton = ({ onClick }: StopButtonProps) => (
  <IconButton
    aria-label={TEXTS.stop}
    icon={<Square />}
    onClick={onClick}
    variant="danger"
  />
);
