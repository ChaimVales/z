// הוק לזיהוי גודל מסך/רוחב קונטיינר עבור התנהגות רספונסיבית
import { useEffect, useState } from 'react';

// breakpoints מרכזיים בפיקסלים
const BREAKPOINTS = { sm: 480, md: 768, lg: 1024 } as const;

// מצב נגזר לפי רוחב
export interface ResponsiveState {
  width: number;
  isCompact: boolean;
  isNarrow: boolean;
}

// עוקב אחרי resize ומחזיר flags נוחים
export const useResponsive = (): ResponsiveState => {
  const [width, setWidth] = useState<number>(() =>
    typeof window === 'undefined' ? 0 : window.innerWidth,
  );

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return {
    width,
    isCompact: width < BREAKPOINTS.md,
    isNarrow: width < BREAKPOINTS.sm,
  };
};
