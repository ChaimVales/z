// לוגו Zchat בכותרת הצ'אט
import styles from './ChatLogo.module.css';

// מציג את שם המערכת בראש החלון
export const ChatLogo = () => (
  <div className={styles.logo} aria-label="Zchat">
    Zchat
  </div>
);
