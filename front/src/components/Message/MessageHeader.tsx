// כותרת ההודעה - תפקיד שולח ושעת קבלה
import { formatTime } from '@/utils/date';
import type { MessageRole } from '@/types/chat.types';
import styles from './MessageHeader.module.css';

// תכונות הכותרת
interface MessageHeaderProps {
  role: MessageRole;
  createdAt: number;
}

// תווית קצרה למעלה של ההודעה
export const MessageHeader = ({ role, createdAt }: MessageHeaderProps) => (
  <div className={styles.header}>
    <span className={styles.role}>{role === 'user' ? 'אני' : 'Zchat'}</span>
    <span className={styles.time}>{formatTime(createdAt)}</span>
  </div>
);
