// הוק להעתקת טקסט ללוח עם indication קצר על הצלחה
import { useCallback, useState } from 'react';
import { copyToClipboard } from '@/utils/clipboard';

// מחזיר פונקציית העתקה ודגל copied זמני
export const useClipboard = (resetMs = 1500) => {
  const [copied, setCopied] = useState(false);

  // מעתיק טקסט ומסמן הצלחה למשך זמן קצוב
  const copy = useCallback(
    async (text: string) => {
      const ok = await copyToClipboard(text);
      if (ok) {
        setCopied(true);
        setTimeout(() => setCopied(false), resetMs);
      }
      return ok;
    },
    [resetMs],
  );

  return { copy, copied };
};
