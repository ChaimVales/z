// אייקון מידע במסך הפתיחה - מציג נושאים נתמכים ושאלות לדוגמה
import { useState } from 'react';
import { Info } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { IconButton } from '@/components/common/IconButton';
import { SUPPORTED_TOPICS, SAMPLE_QUESTIONS } from '@/config/constants';
import styles from './InfoTooltip.module.css';

// מציג חלונית מידע על יכולות המערכת
export const InfoTooltip = () => {
  const [open, setOpen] = useState(false);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <IconButton aria-label="מידע" icon={<Info />} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content className={styles.content}>
          <Dialog.Title className={styles.title}>על מה ניתן לשאול</Dialog.Title>
          <ul className={styles.list}>
            {SUPPORTED_TOPICS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <Dialog.Title className={styles.title}>שאלות לדוגמה</Dialog.Title>
          <ul className={styles.list}>
            {SAMPLE_QUESTIONS.map((q) => (
              <li key={q}>{q}</li>
            ))}
          </ul>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
