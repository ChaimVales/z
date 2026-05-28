// אזור Roadmap במסך הפתיחה - 🔧 התוכן ימולא בעתיד
import styles from './RoadmapSection.module.css';

// בלוק ייעודי לתקשר roadmap למשתמש
export const RoadmapSection = () => (
  <section className={styles.section}>
    <h3 className={styles.title}>מה חדש / בקרוב</h3>
    <p className={styles.body}>
      {/* 🔧 כאן ימולא תוכן ה-roadmap כאשר יוגדר */}
      בקרוב נשתף עדכונים על יכולות ושיפורים חדשים במערכת.
    </p>
  </section>
);
