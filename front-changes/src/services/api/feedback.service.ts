// שירות שליחת משוב (Like / Dislike + סיבה / טקסט חופשי)
import { apiClient } from './client';
import { env } from '@/config/env';
import type { FeedbackPayload } from '@/types/feedback.types';
import { adaptFeedbackPayload } from './adapters/feedback.adapter'; // ➕ חדש: ייבוא ה-adapter

// שולח אובייקט משוב לבקאנד
export const submitFeedback = async (
  payload: FeedbackPayload,
): Promise<void> => {
  const body = adaptFeedbackPayload(payload); // ➕ חדש: ממיר את הפיילוד לפורמט הבקאנד (snake_case + sentiment)
  await apiClient.post(env.endpoints.feedback, body); // ✏️ שינוי: היה payload - עכשיו body המומר
};
