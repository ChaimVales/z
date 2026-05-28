// כותרת אזור השיחה - לוגו, כפתור היסטוריה וכפתור שיחה חדשה
import { useState } from 'react';
import { ChatLogo } from './ChatLogo';
import { NewChatButton } from './NewChatButton';
import { HistoryButton } from './HistoryButton';
import { ForumLink } from './ForumLink';
import { HistoryDialog } from '@/components/History/HistoryDialog';
import styles from './ChatHeader.module.css';

// אזור עליון קבוע של החלון
export const ChatHeader = () => {
  const [historyOpen, setHistoryOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.row}>
        <ChatLogo />
        <div className={styles.actions}>
          <HistoryButton onOpen={() => setHistoryOpen(true)} />
          <NewChatButton />
        </div>
      </div>
      <ForumLink />
      <HistoryDialog open={historyOpen} onOpenChange={setHistoryOpen} />
    </header>
  );
};
