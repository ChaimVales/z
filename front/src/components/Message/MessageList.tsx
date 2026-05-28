// רשימת הודעות עם גלילה אוטומטית לסוף
import { MessageCard } from './MessageCard';
import { useAutoScroll } from '@/hooks/useAutoScroll';
import type { ChatMessage } from '@/types/chat.types';
import styles from './MessageList.module.css';

// תכונות הרשימה - מערך ההודעות
interface MessageListProps {
  messages: ChatMessage[];
}

// מציג את ההודעות לפי הסדר עם גלילה לסוף בעדכון
export const MessageList = ({ messages }: MessageListProps) => {
  const ref = useAutoScroll<HTMLDivElement>([messages.length, messages.at(-1)?.content]);

  return (
    <div ref={ref} className={styles.list}>
      {messages.map((m) => (
        <MessageCard key={m.id} message={m} />
      ))}
    </div>
  );
};
