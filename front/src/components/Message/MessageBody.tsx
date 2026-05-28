// גוף ההודעה - טקסט עם אפשרות לקיצור והרחבה לתשובות ארוכות
import * as Collapsible from '@radix-ui/react-collapsible';
import { isLongMessage, truncateLines } from '@/utils/text';
import { LONG_MESSAGE_LINE_THRESHOLD, TEXTS } from '@/config/constants';
import { useExpandable } from '@/hooks/useExpandable';
import { EntityChip } from './EntityChip';
import type { ChatMessage } from '@/types/chat.types';
import styles from './MessageBody.module.css';

// תכונות הגוף - הודעה לתצוגה
interface MessageBodyProps {
  message: ChatMessage;
}

// טקסט ההודעה + ישויות אינטראקטיביות
export const MessageBody = ({ message }: MessageBodyProps) => {
  const long = isLongMessage(message.content, LONG_MESSAGE_LINE_THRESHOLD);
  const { expanded, toggle } = useExpandable(false, message.id);
  const text = !long || expanded ? message.content : truncateLines(message.content, LONG_MESSAGE_LINE_THRESHOLD);

  return (
    <div className={styles.body}>
      <Collapsible.Root open={expanded || !long} onOpenChange={() => long && toggle()}>
        <div className={styles.text}>{text}</div>
        {long && (
          <button className={styles.toggle} onClick={toggle} type="button">
            {expanded ? TEXTS.showLess : TEXTS.showMore}
          </button>
        )}
      </Collapsible.Root>

      {message.entities && message.entities.length > 0 && (
        <div className={styles.entities}>
          {message.entities.map((e) => (
            <EntityChip key={e.id} entity={e} />
          ))}
        </div>
      )}
    </div>
  );
};
