// כפתור שליחת שאלה
import { Send } from 'lucide-react';
import { IconButton } from '@/components/common/IconButton';
import { TEXTS } from '@/config/constants';

// תכונות הכפתור
interface SendButtonProps {
  onClick: () => void;
  disabled?: boolean;
}

// כפתור שליחה רגיל
export const SendButton = ({ onClick, disabled }: SendButtonProps) => (
  <IconButton
    aria-label={TEXTS.send}
    icon={<Send />}
    onClick={onClick}
    disabled={disabled}
    variant="primary"
  />
);
