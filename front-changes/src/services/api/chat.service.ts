// שירות צ'אט - שליחת שאלה לבקאנד
// ✏️ שינוי כותרת: היה "שירות צ'אט - שליחת שאלה ועצירת יצירת תשובה" - הוסר חלק העצירה כי אין endpoint
import { apiClient } from './client';
import { env } from '@/config/env';
import type {
  SendQuestionRequest,
  SendQuestionResponse,
  // ❌ נמחק: StopGenerationRequest, - אין שימוש יותר
} from '@/types/api.types';
import type { BackendChatResponse } from './adapters/backend.types'; // ➕ חדש: ייבוא טיפוס wire של הבקאנד
import { adaptSendQuestionRequest, adaptChatResponse } from './adapters/chat.adapter'; // ➕ חדש: ייבוא ה-adapter

// שולח שאלה לבקאנד ומחזיר תשובה + פעולות מפה
export const sendQuestion = async (
  payload: SendQuestionRequest,
  signal?: AbortSignal,
): Promise<SendQuestionResponse> => {
  const body = adaptSendQuestionRequest(payload); // ➕ חדש: ממיר את הבקשה לפורמט הבקאנד (snake_case)
  // ✏️ שינוי: הסרת generic <SendQuestionResponse> מהקריאה ושימוש ב-BackendChatResponse ואז adapter
  const { data } = await apiClient.post<BackendChatResponse>(
    env.endpoints.chat,
    body, // ✏️ שינוי: היה payload - עכשיו ה-body המומר
    { signal },
  );
  return adaptChatResponse(data); // ✏️ שינוי: היה "return data" - עכשיו ממיר את התגובה
};

// ❌ נמחק: כל הפונקציה stopGeneration - אין endpoint /stop בבקאנד
// העצירה צריכה להתבצע ע"י AbortController בהוק שמטפל בשליחת שאלה
// (קריאה ל-abort() תיצור AbortError ב-axios שמסיים את הבקשה)
//
// היה:
//   export const stopGeneration = async (
//     payload: StopGenerationRequest,
//   ): Promise<void> => {
//     await apiClient.post(env.endpoints.stop, payload);
//   };
