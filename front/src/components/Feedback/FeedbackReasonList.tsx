// רשימת רדיו של סיבות לדיסלייק
import * as RadioGroup from '@radix-ui/react-radio-group';
import { FEEDBACK_REASONS_DISPLAY } from '@/config/constants';
import type { FeedbackReason } from '@/types/feedback.types';
import styles from './FeedbackReasonList.module.css';

// תכונות - ערך נבחר ופונקציית עדכון
interface FeedbackReasonListProps {
  value?: FeedbackReason;
  onChange: (reason: FeedbackReason) => void;
}

// רשימת רדיו בעברית
export const FeedbackReasonList = ({ value, onChange }: FeedbackReasonListProps) => (
  <RadioGroup.Root
    className={styles.group}
    value={value}
    onValueChange={(v) => onChange(v as FeedbackReason)}
  >
    {Object.entries(FEEDBACK_REASONS_DISPLAY).map(([key, label]) => (
      <label key={key} className={styles.item}>
        <RadioGroup.Item className={styles.radio} value={key}>
          <RadioGroup.Indicator className={styles.indicator} />
        </RadioGroup.Item>
        <span>{label}</span>
      </label>
    ))}
  </RadioGroup.Root>
);
