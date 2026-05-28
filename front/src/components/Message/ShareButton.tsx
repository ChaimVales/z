// כפתור שיתוף תשובה - 🔧 הוטמע בהמשך לפי דרישות
import { Share2 } from 'lucide-react';
import { IconButton } from '@/components/common/IconButton';
import { TEXTS } from '@/config/constants';

// כפתור שיתוף - לא פעיל בשלב זה
export const ShareButton = () => (
  <IconButton
    aria-label={TEXTS.share}
    icon={<Share2 />}
    disabled
    title="בהמשך"
  />
);
