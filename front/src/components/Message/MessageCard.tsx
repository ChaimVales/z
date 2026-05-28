// כרטיס הודעה - מארגן כותרת, גוף, פעולות וסטטוסים מיוחדים
import { MessageHeader } from './MessageHeader';
import { MessageBody } from './MessageBody';
import { MessageActions } from './MessageActions';
import { ThinkingIndicator } from './ThinkingIndicator';
import { ErrorMessage } from '@/components/Error/ErrorMessage';
import { TEXTS } from '@/config/constants';
import { cn } from '@/utils/classNames';
import type { ChatMessage } from '@/types/chat.types';
import styles from './MessageCard.module.css';

// תכונות הכרטיס - ההודעה להצגה
interface MessageCardProps {
  message: ChatMessage;
}

// כרטיס יחיד הניתן ל-reuse לכל סוגי ההודעות
export const MessageCard = ({ message }: MessageCardProps) => {
  const isUser = message.role === 'user';
  const isAssistant = message.role === 'assistant';

  return (
    <article className={cn(styles.card, isUser ? styles.user : styles.assistant)}>
      <MessageHeader role={message.role} createdAt={message.createdAt} />

      {message.status === 'thinking' ? (
        <ThinkingIndicator steps={message.thinking} />
      ) : message.status === 'error' ? (
        <ErrorMessage message={message.errorMessage} messageId={message.id} />
      ) : (
        <MessageBody message={message} />
      )}

      {message.status === 'restricted' && (
        <div className={styles.restricted}>{TEXTS.restricted}</div>
      )}

      {isAssistant && message.status === 'completed' && <MessageActions message={message} />}
    </article>
  );
};
