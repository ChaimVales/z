// כפתור Dislike - פותח דיאלוג משוב
import { useState } from 'react';
import { ThumbsDown } from 'lucide-react';
import { IconButton } from '@/components/common/IconButton';
import { FeedbackDialog } from '@/components/Feedback/FeedbackDialog';
import { TEXTS } from '@/config/constants';
import { cn } from '@/utils/classNames';
import styles from './FeedbackButtons.module.css';

// תכונות - מזהה הודעה ומצב פעיל
interface DislikeButtonProps {
  messageId: string;
  active?: boolean;
}

// כפתור דיסלייק שפותח דיאלוג לבחירת סיבה
export const DislikeButton = ({ messageId, active }: DislikeButtonProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <IconButton
        aria-label={TEXTS.dislike}
        icon={<ThumbsDown />}
        onClick={() => setOpen(true)}
        className={cn(active && styles.activeDislike)}
      />
      <FeedbackDialog open={open} onOpenChange={setOpen} messageId={messageId} />
    </>
  );
};
