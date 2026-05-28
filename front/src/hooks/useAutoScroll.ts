// הוק שגורם לאלמנט להגליל לתחתית בכל שינוי תלות
import { useEffect, useRef, RefObject } from 'react';

// מחזיר ref לאלמנט שצריך לגלול לתחתית בכל שינוי של deps
export const useAutoScroll = <T extends HTMLElement>(deps: unknown[]): RefObject<T> => {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (el) el.scrollTop = el.scrollHeight;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return ref;
};
