// שורת פעולות תחת תשובה - Like / Dislike / העתקה / נ.צ / שיתוף
import { LikeButton } from './LikeButton';
import { DislikeButton } from './DislikeButton';
import { CopyButton } from './CopyButton';
import { CopyCoordsButton } from './CopyCoordsButton';
import { ShareButton } from './ShareButton';
import type { ChatMessage } from '@/types/chat.types';
import styles from './MessageActions.module.css';

// תכונות - ההודעה שעליה הפעולות
interface MessageActionsProps {
  message: ChatMessage;
}

// מציג רק כפתורי נ.צ אם יש ישות עם מיקום
export const MessageActions = ({ message }: MessageActionsProps) => {
  const firstWithLocation = message.entities?.find((e) => e.location);

  return (
    <div className={styles.actions}>
      <LikeButton messageId={message.id} active={message.liked} />
      <DislikeButton messageId={message.id} active={message.disliked} />
      <CopyButton text={message.content} />
      {firstWithLocation?.location && (
        <CopyCoordsButton point={firstWithLocation.location} entityId={firstWithLocation.id} />
      )}
      <ShareButton />
    </div>
  );
};
