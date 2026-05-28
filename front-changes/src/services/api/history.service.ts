// שירות היסטוריית שיחות - שליפת רשימה ושליפת שיחה מלאה
import { apiClient } from './client';
import { env } from '@/config/env';
import type {
  HistoryListResponse,
  ConversationResponse,
} from '@/types/api.types';
import type {
  BackendHistoryResponse,
  BackendConversationDetail,
} from './adapters/backend.types'; // ➕ חדש: ייבוא טיפוסי wire של הבקאנד
import { adaptHistoryList, adaptConversationDetail } from './adapters/history.adapter'; // ➕ חדש: ייבוא adapters

// שולף את רשימת השיחות האחרונות (מוגבל ע"י השרת)
export const fetchHistoryList = async (): Promise<HistoryListResponse> => {
  // ✏️ שינוי: היה generic <HistoryListResponse> - הוחלף ל-BackendHistoryResponse
  // ❌ נמחק: { params: { limit: env.historyMaxItems } } - הבקאנד לא מקבל limit ב-query, מגביל מצדו
  const { data } = await apiClient.get<BackendHistoryResponse>(
    env.endpoints.history,
  );
  return adaptHistoryList(data); // ✏️ שינוי: היה "return data" - עכשיו עובר adapter
};

// שולף שיחה ספציפית ע"י מזהה
export const fetchConversation = async (
  conversationId: string,
): Promise<ConversationResponse> => {
  // ✏️ שינוי קריטי: הבקאנד מצפה ל-session_id ב-query, לא בנתיב
  // היה: `${env.endpoints.conversation}/${conversationId}`
  // הסיבה: session_id מכיל ':' שדורש URL encoding מורכב - הבקאנד פתר זאת עם query param
  const { data } = await apiClient.get<BackendConversationDetail>(
    env.endpoints.conversation,
    { params: { session_id: conversationId } }, // ➕ חדש: query param במקום path param
  );
  return adaptConversationDetail(data); // ✏️ שינוי: היה "return data" - עכשיו עובר adapter
};
