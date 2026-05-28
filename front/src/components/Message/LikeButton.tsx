// כפתור Like על תשובה
import { ThumbsUp } from 'lucide-react';
import { IconButton } from '@/components/common/IconButton';
import { useFeedback } from '@/hooks/useFeedback';
import { TEXTS } from '@/config/constants';
import { cn } from '@/utils/classNames';
import styles from './FeedbackButtons.module.css';

// תכונות - מזהה הודעה ומצב פעיל
interface LikeButtonProps {
  messageId: string;
  active?: boolean;
}

// כפתור לייק שמדווח משוב
export const LikeButton = ({ messageId, active }: LikeButtonProps) => {
  const { like } = useFeedback();
  return (
    <IconButton
      aria-label={TEXTS.like}
      icon={<ThumbsUp />}
      onClick={() => like(messageId)}
      className={cn(active && styles.active)}
    />
  );
};
