// פריסת האפליקציה - תופסת 30% מהמסך מצד שמאל (RTL) ועוטפת את ChatPanel
// 70% הנותרים שייכים למפת האקוסיסטם החיצונית
import { ReactNode } from 'react';
import styles from './AppLayout.module.css';

// תכונות הפריסה
interface AppLayoutProps {
  children: ReactNode;
}

// פריסה ראשית של Zchat בתוך האקוסיסטם
export const AppLayout = ({ children }: AppLayoutProps) => (
  <div className={styles.root}>{children}</div>
);
