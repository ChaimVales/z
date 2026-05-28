// רשימת שיחות בהיסטוריה
import { HistoryItem } from './HistoryItem';
import type { ConversationSummary } from '@/types/chat.types';
import styles from './HistoryList.module.css';

// תכונות הרשימה - הפריטים ופעולות
interface HistoryListProps {
  items: ConversationSummary[];
  onOpen: (id: string) => void;
  onExport: (id: string) => void;
}

// רינדור פריטי היסטוריה
export const HistoryList = ({ items, onOpen, onExport }: HistoryListProps) => (
  <div className={styles.list}>
    {items.map((it) => (
      <HistoryItem key={it.id} item={it} onOpen={onOpen} onExport={onExport} />
    ))}
  </div>
);
