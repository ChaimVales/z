// Provider שעוטף את העץ במצב שיחה גלובלי
import { ReactNode, useReducer, useMemo, useEffect } from 'react'; // ✏️ שינוי: הוספת useEffect
import { ChatContext, ChatContextValue } from './ChatContext';
import { chatReducer, initialChatState } from './chat.reducer';
import { initUserContext } from '@/services/api/init.service'; // ➕ חדש: ייבוא שירות איתחול

// תכונות ה-Provider
interface ChatProviderProps {
  children: ReactNode;
}

// מספק state ו-dispatch לכל הצאצאים
export const ChatProvider = ({ children }: ChatProviderProps) => {
  const [state, dispatch] = useReducer(chatReducer, initialChatState);

  // ➕ חדש: קריאה ל-/init בעלייה של האפליקציה - שולח context משתמש לבקאנד
  // ב-React 18 StrictMode זה ירוץ פעמיים בפיתוח - הבקאנד מטפל ב-upsert לפי user_personal_number
  // בפרודקשן: ה-context (unit/reality/role/...) יגיע מהאקוסיסטם דרך postMessage
  useEffect(() => {
    void initUserContext().catch(() => {
      /* התעלמות - איתחול נכשל לא צריך לחסום את ה-UI. השגיאה תיראה בבקשה הראשונה */
    });
  }, []);

  const value = useMemo<ChatContextValue>(
    () => ({ state, dispatch }),
    [state],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};
