// פריט יחיד ברשימת ההיסטוריה
import { Download } from 'lucide-react';
import { IconButton } from '@/components/common/IconButton';
import { formatDateTime } from '@/utils/date';
import type { ConversationSummary } from '@/types/chat.types';
import styles from './HistoryItem.module.css';

// תכונות הפריט - שיחה ופעולות
interface HistoryItemProps {
  item: ConversationSummary;
  onOpen: (id: string) => void;
  onExport: (id: string) => void;
}

// שורה בודדת בהיסטוריית שיחות
export const HistoryItem = ({ item, onOpen, onExport }: HistoryItemProps) => (
  <div className={styles.row}>
    <button className={styles.main} onClick={() => onOpen(item.id)}>
      <div className={styles.title}>{item.title}</div>
      <div className={styles.meta}>{formatDateTime(item.updatedAt)}</div>
      {item.lastMessagePreview && (
        <div className={styles.preview}>{item.lastMessagePreview}</div>
      )}
    </button>
    <IconButton
      aria-label="ייצא ל-docx"
      icon={<Download />}
      onClick={() => onExport(item.id)}
    />
  </div>
);
