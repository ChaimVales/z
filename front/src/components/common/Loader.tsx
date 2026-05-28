// אינדיקטור טעינה קצר - ספינר במעגל
import styles from './Loader.module.css';
import { cn } from '@/utils/classNames';

// תכונות לטוען - גודל ותיאור נגישות
interface LoaderProps {
  size?: 'sm' | 'md';
  label?: string;
  className?: string;
}

// ספינר טעינה גנרי
export const Loader = ({ size = 'md', label = 'טוען...', className }: LoaderProps) => (
  <div className={cn(styles.wrap, styles[size], className)} role="status" aria-label={label}>
    <span className={styles.spinner} />
  </div>
);
