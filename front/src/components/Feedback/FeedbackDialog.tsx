// דיאלוג משוב לדיסלייק - בחירת סיבה + טקסט חופשי
import { useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { IconButton } from '@/components/common/IconButton';
import { FeedbackReasonList } from './FeedbackReasonList';
import { useFeedback } from '@/hooks/useFeedback';
import type { FeedbackReason } from '@/types/feedback.types';
import styles from './FeedbackDialog.module.css';

// תכונות - פתיחה/סגירה ומזהה הודעה
interface FeedbackDialogProps {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  messageId: string;
}

// דיאלוג איסוף משוב על תשובה
export const FeedbackDialog = ({ open, onOpenChange, messageId }: FeedbackDialogProps) => {
  const { dislike } = useFeedback();
  const [reason, setReason] = useState<FeedbackReason | undefined>();
  const [text, setText] = useState('');

  // שולח את המשוב וסוגר
  const submit = () => {
    dislike(messageId, reason, text || undefined);
    setReason(undefined);
    setText('');
    onOpenChange(false);
  };

  // סוגר ללא סיבה - לפי האפיון נחשב כדיסלייק ריק
  const closeWithoutReason = () => {
    dislike(messageId);
    setReason(undefined);
    setText('');
    onOpenChange(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content className={styles.content}>
          <header className={styles.header}>
            <Dialog.Title className={styles.title}>מה לא היה טוב?</Dialog.Title>
            <IconButton aria-label="סגור" icon={<X />} onClick={closeWithoutReason} />
          </header>

          <FeedbackReasonList value={reason} onChange={setReason} />

          {reason === 'other' && (
            <textarea
              className={styles.textarea}
              placeholder="פרט במילים שלך..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              dir="rtl"
              rows={3}
            />
          )}

          <footer className={styles.footer}>
            <Button variant="ghost" onClick={closeWithoutReason}>
              סגור
            </Button>
            <Button variant="primary" onClick={submit} disabled={!reason}>
              שלח משוב
            </Button>
          </footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
