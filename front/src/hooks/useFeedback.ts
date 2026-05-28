// הוק לשליחת משוב Like / Dislike ועדכון state בהתאם
import { useCallback } from 'react';
import { useChatContext } from './useChatContext';
import { useAnalytics } from './useAnalytics';
import { submitFeedback } from '@/services/api/feedback.service';
import type { FeedbackPayload, FeedbackReason } from '@/types/feedback.types';

// מחזיר פעולות סימון לייק / דיסלייק עם משוב מורחב
export const useFeedback = () => {
  const { state, dispatch } = useChatContext();
  const { log } = useAnalytics();

  // סימון לייק לתשובה
  const like = useCallback(
    (messageId: string) => {
      if (!state.conversation) return;
      dispatch({ type: 'UPDATE_MESSAGE', id: messageId, patch: { liked: true, disliked: false } });
      log('message_liked', { messageId });
      const payload: FeedbackPayload = {
        messageId,
        conversationId: state.conversation.id,
        kind: 'like',
        submittedAt: Date.now(),
      };
      void submitFeedback(payload);
    },
    [state.conversation, dispatch, log],
  );

  // סימון דיסלייק עם סיבה אופציונלית וטקסט חופשי
  const dislike = useCallback(
    (messageId: string, reason?: FeedbackReason, freeText?: string) => {
      if (!state.conversation) return;
      dispatch({ type: 'UPDATE_MESSAGE', id: messageId, patch: { liked: false, disliked: true } });
      log('message_disliked', { messageId, reason });
      const payload: FeedbackPayload = {
        messageId,
        conversationId: state.conversation.id,
        kind: 'dislike',
        reason,
        freeText,
        submittedAt: Date.now(),
      };
      void submitFeedback(payload);
      log('feedback_submitted', { reason, hasText: !!freeText });
    },
    [state.conversation, dispatch, log],
  );

  return { like, dislike };
};
