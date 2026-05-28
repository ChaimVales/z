// מסך פתיחה המוצג עד שליחת השאלה הראשונה
import { TEXTS } from '@/config/constants';
import { InfoTooltip } from './InfoTooltip';
import { RoadmapSection } from './RoadmapSection';
import styles from './WelcomeScreen.module.css';

// תכונות מסך הפתיחה - שם משתמש להצגה
interface WelcomeScreenProps {
  userName?: string;
}

// מסך פתיחה עם ברכה, הסבר Beta ושאלות לדוגמה
export const WelcomeScreen = ({ userName = '' }: WelcomeScreenProps) => (
  <div className={styles.wrap}>
    <div className={styles.header}>
      <h2 className={styles.greeting}>{TEXTS.welcomeGreeting(userName)}</h2>
      <InfoTooltip />
    </div>
    <p className={styles.sub}>{TEXTS.welcomeSub}</p>
    <RoadmapSection />
  </div>
);
