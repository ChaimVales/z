// עטיפת Radix Tooltip - מציג טיפ קצר על ריחוף
import { ReactNode } from 'react';
import * as RT from '@radix-ui/react-tooltip';
import styles from './Tooltip.module.css';

// תכונות ה-Tooltip
interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  side?: 'top' | 'right' | 'bottom' | 'left';
}

// טולטיפ פשוט מעל אלמנט כלשהו
export const Tooltip = ({ content, children, side = 'top' }: TooltipProps) => (
  <RT.Provider delayDuration={200}>
    <RT.Root>
      <RT.Trigger asChild>{children}</RT.Trigger>
      <RT.Portal>
        <RT.Content className={styles.content} side={side} sideOffset={6}>
          {content}
          <RT.Arrow className={styles.arrow} />
        </RT.Content>
      </RT.Portal>
    </RT.Root>
  </RT.Provider>
);
