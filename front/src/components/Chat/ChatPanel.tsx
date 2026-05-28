// פאנל השיחה הראשי - כותרת, גוף ואזור קלט
import { ChatHeader } from './ChatHeader';
import { ChatBody } from './ChatBody';
import { ChatInput } from './ChatInput';
import styles from './ChatPanel.module.css';

// קונטיינר מסך אנכי של אזור השיחה
export const ChatPanel = () => (
  <div className={styles.panel}>
    <ChatHeader />
    <div className={styles.body}>
      <ChatBody />
    </div>
    <ChatInput />
  </div>
);
