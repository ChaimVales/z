// שירות היסטוריית שיחות - שליפת רשימה ושליפת שיחה מלאה
import { apiClient } from './client';
import { env } from '@/config/env';
import type {
  HistoryListResponse,
  ConversationResponse,
} from '@/types/api.types';

// שולף את רשימת השיחות האחרונות (מוגבל ע"י השרת)
export const fetchHistoryList = async (): Promise<HistoryListResponse> => {
  const { data } = await apiClient.get<HistoryListResponse>(
    env.endpoints.history,
    { params: { limit: env.historyMaxItems } },
  );
  return data;
};

// שולף שיחה ספציפית ע"י מזהה
export const fetchConversation = async (
  conversationId: string,
): Promise<ConversationResponse> => {
  const { data } = await apiClient.get<ConversationResponse>(
    `${env.endpoints.conversation}/${conversationId}`,
  );
  return data;
};
