// שירות צ'אט - שליחת שאלה ועצירת יצירת תשובה
import { apiClient } from './client';
import { env } from '@/config/env';
import type {
  SendQuestionRequest,
  SendQuestionResponse,
  StopGenerationRequest,
} from '@/types/api.types';

// שולח שאלה לבקאנד ומחזיר תשובה + פעולות מפה
export const sendQuestion = async (
  payload: SendQuestionRequest,
  signal?: AbortSignal,
): Promise<SendQuestionResponse> => {
  const { data } = await apiClient.post<SendQuestionResponse>(
    env.endpoints.chat,
    payload,
    { signal },
  );
  return data;
};

// מבקש מהבקאנד לעצור יצירת תשובה פעילה
export const stopGeneration = async (
  payload: StopGenerationRequest,
): Promise<void> => {
  await apiClient.post(env.endpoints.stop, payload);
};
