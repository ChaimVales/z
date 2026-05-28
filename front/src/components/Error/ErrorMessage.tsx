// תצוגת שגיאה בתוך הודעת בוט - טקסט + כפתור ניסיון מחדש
import { AlertCircle, RefreshCw } from 'lucide-react';
import { IconButton } from '@/components/common/IconButton';
import { useChatContext } from '@/hooks/useChatContext';
import { useChat } from '@/hooks/useChat';
import { TEXTS, REPEATED_ERROR_THRESHOLD } from '@/config/constants';
import styles from './ErrorMessage.module.css';

// תכונות התצוגה - הודעה ומזהה ההודעה הפגומה
interface ErrorMessageProps {
  message?: string;
  messageId: string;
}

// אזור שגיאה עם רימייץ' לפי כמות הניסיונות
export const ErrorMessage = ({ message, messageId }: ErrorMessageProps) => {
  const { state, dispatch } = useChatContext();
  const { send } = useChat();
  const repeated = state.errorCount >= REPEATED_ERROR_THRESHOLD;

  // משחזר את השאלה שקדמה ושולח אותה שוב
  const retry = () => {
    if (!state.conversation) return;
    const msgs = state.conversation.messages;
    const idx = msgs.findIndex((m) => m.id === messageId);
    const prev = idx >= 0 ? [...msgs].slice(0, idx).reverse().find((m) => m.role === 'user') : null;
    if (!prev) return;
    dispatch({ type: 'REMOVE_MESSAGE', id: messageId });
    void send(prev.content);
  };

  return (
    <div className={styles.wrap}>
      <AlertCircle size={16} className={styles.icon} />
      <span className={styles.text}>
        {message || (repeated ? TEXTS.errorRepeated : TEXTS.errorGeneric)}
      </span>
      <IconButton aria-label={TEXTS.retry} icon={<RefreshCw />} onClick={retry} />
    </div>
  );
};
