// שירות שליחת משוב (Like / Dislike + סיבה / טקסט חופשי)
import { apiClient } from './client';
import { env } from '@/config/env';
import type { FeedbackPayload } from '@/types/feedback.types';

// שולח אובייקט משוב לבקאנד
export const submitFeedback = async (
  payload: FeedbackPayload,
): Promise<void> => {
  await apiClient.post(env.endpoints.feedback, payload);
};
