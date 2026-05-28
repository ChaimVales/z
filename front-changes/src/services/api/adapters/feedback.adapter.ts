// ➕ חדש: כל הקובץ - מיפוי FeedbackPayload של הפרונט ל-BackendFeedbackRequest

import type { FeedbackPayload } from '@/types/feedback.types';
import type { BackendFeedbackRequest } from './backend.types';

// ממיר 'like'/'dislike' של הפרונט ל-'positive'/'negative' של הבקאנד
const kindToSentiment = (kind: FeedbackPayload['kind']): BackendFeedbackRequest['sentiment'] =>
  kind === 'like' ? 'positive' : 'negative';

// ממיר אובייקט משוב מהפרונט לפורמט הבקאנד
export const adaptFeedbackPayload = (
  payload: FeedbackPayload,
): BackendFeedbackRequest => ({
  session_id: payload.conversationId,
  message_id: payload.messageId,
  sentiment: kindToSentiment(payload.kind),
  reason: payload.reason ?? null,
  free_text: payload.freeText ?? null,
  timestamp: new Date(payload.submittedAt).toISOString(),
});
