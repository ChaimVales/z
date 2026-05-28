// קישור לפורום המבצעי של משתמשי המערכת
import { MessageSquare } from 'lucide-react';
import { env } from '@/config/env';
import { TEXTS } from '@/config/constants';
import styles from './ForumLink.module.css';

// קישור חיצוני קבוע באזור השיחה
export const ForumLink = () => {
  if (!env.forumChatUrl) return null;
  return (
    <a
      className={styles.link}
      href={env.forumChatUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageSquare size={14} />
      <span>{TEXTS.forumLink}</span>
    </a>
  );
};
