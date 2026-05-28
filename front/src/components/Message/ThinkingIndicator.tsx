// אינדיקטור חשיבה - בשלב הראשון מציג Loader פשוט
// בעתיד יציג סוכן פעיל ופעולות (לפי האפיון)
import { Loader } from '@/components/common/Loader';
import type { ThinkingStep } from '@/types/chat.types';
import styles from './ThinkingIndicator.module.css';

// תכונות האינדיקטור - שלבים אופציונליים
interface ThinkingIndicatorProps {
  steps?: ThinkingStep[];
}

// תצוגת חשיבה דינמית או Loader דיפולטי
export const ThinkingIndicator = ({ steps }: ThinkingIndicatorProps) => {
  if (!steps?.length) {
    return (
      <div className={styles.row}>
        <Loader size="sm" />
        <span className={styles.text}>חושב...</span>
      </div>
    );
  }
  const last = steps[steps.length - 1];
  return (
    <div className={styles.row}>
      <Loader size="sm" />
      <span className={styles.text}>
        {last.agent && <strong>{last.agent}: </strong>}
        {last.text}
      </span>
    </div>
  );
};
