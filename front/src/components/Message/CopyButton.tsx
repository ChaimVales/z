// כפתור העתקת תוכן תשובה ללוח
import { Copy, Check } from 'lucide-react';
import { IconButton } from '@/components/common/IconButton';
import { useClipboard } from '@/hooks/useClipboard';
import { TEXTS } from '@/config/constants';

// תכונות - הטקסט להעתקה
interface CopyButtonProps {
  text: string;
}

// כפתור עם משוב ויזואלי קצר על הצלחה
export const CopyButton = ({ text }: CopyButtonProps) => {
  const { copy, copied } = useClipboard();
  return (
    <IconButton
      aria-label={TEXTS.copy}
      icon={copied ? <Check /> : <Copy />}
      onClick={() => void copy(text)}
    />
  );
};
