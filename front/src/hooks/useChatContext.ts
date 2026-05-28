// הוק עזר לקבלת context השיחה (זורק אם משתמשים מחוץ ל-Provider)
import { useContext } from 'react';
import { ChatContext } from '@/context/ChatContext';

// מחזיר את ה-state ופונקציית ה-dispatch של השיחה
export const useChatContext = () => {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChatContext must be used inside ChatProvider');
  return ctx;
};
