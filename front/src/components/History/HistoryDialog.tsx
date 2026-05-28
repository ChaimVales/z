// דיאלוג היסטוריית שיחות - מציג 30 אחרונות + הודעה על המגבלה
import { useEffect } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { IconButton } from '@/components/common/IconButton';
import { Loader } from '@/components/common/Loader';
import { HistoryList } from './HistoryList';
import { useHistory } from '@/hooks/useHistory';
import { useChatContext } from '@/hooks/useChatContext';
import { TEXTS } from '@/config/constants';
import { env } from '@/config/env';
import styles from './HistoryDialog.module.css';

// תכונות הדיאלוג
interface HistoryDialogProps {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}

// דיאלוג בחירת שיחה מתוך היסטוריה
export const HistoryDialog = ({ open, onOpenChange }: HistoryDialogProps) => {
  const { list, loading, load, loadConversation, exportConversation } = useHistory();
  const { dispatch } = useChatContext();

  // טוען רשימה כל פעם שהדיאלוג נפתח
  useEffect(() => {
    if (open) void load();
  }, [open, load]);

  // פתיחת שיחה - טעינה מלאה ומעבר אליה
  const handleOpen = async (id: string) => {
    const conv = await loadConversation(id);
    if (conv) {
      dispatch({ type: 'START_CONVERSATION', conversation: conv });
      onOpenChange(false);
    }
  };

  // ייצוא שיחה לקובץ docx
  const handleExport = async (id: string) => {
    const conv = await loadConversation(id);
    if (conv) await exportConversation(conv);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content className={styles.content}>
          <header className={styles.header}>
            <Dialog.Title className={styles.title}>היסטוריית שיחות</Dialog.Title>
            <IconButton aria-label="סגור" icon={<X />} onClick={() => onOpenChange(false)} />
          </header>
          <p className={styles.notice}>
            {TEXTS.historyTooltip} ({env.historyMaxItems})
          </p>
          {loading ? <Loader /> : <HistoryList items={list} onOpen={handleOpen} onExport={handleExport} />}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
