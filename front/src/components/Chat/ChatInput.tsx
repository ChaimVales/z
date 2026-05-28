// אזור הזנת שאלה - שדה טקסט + כפתור שליחה/עצירה
import { useState, KeyboardEvent } from 'react';
import { useChat } from '@/hooks/useChat';
import { TEXTS } from '@/config/constants';
import { SendButton } from './SendButton';
import { StopButton } from './StopButton';
import styles from './ChatInput.module.css';

// אזור הקלט בתחתית אזור השיחה
export const ChatInput = () => {
  const { send, stop, isGenerating } = useChat();
  const [value, setValue] = useState('');

  // שולח את הטקסט הנוכחי ומאפס את השדה
  const handleSend = () => {
    const text = value.trim();
    if (!text) return;
    void send(text);
    setValue('');
  };

  // שולח ב-Enter, שורה חדשה ב-Shift+Enter
  const handleKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={styles.wrap}>
      <textarea
        className={styles.input}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKey}
        placeholder={TEXTS.inputPlaceholder}
        rows={2}
        dir="rtl"
      />
      <div className={styles.actions}>
        {isGenerating ? (
          <StopButton onClick={stop} />
        ) : (
          <SendButton onClick={handleSend} disabled={!value.trim()} />
        )}
      </div>
    </div>
  );
};
