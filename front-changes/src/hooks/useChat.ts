// הוק מרכזי לשליחת שאלות, עצירה ויצירת שיחה חדשה
import { useCallback, useRef } from 'react';
import { useChatContext } from './useChatContext';
import { useMapInteraction } from './useMapInteraction';
import { useAnalytics } from './useAnalytics';
import { sendQuestion } from '@/services/api/chat.service'; // ✏️ שינוי: הוסר ייבוא stopGeneration - לא קיים יותר
import { createConversationId, createMessageId } from '@/utils/id';
import type { ChatMessage } from '@/types/chat.types';
import type { ApiError } from '@/types/api.types';

// מחזיר ממשק שולח שאלה / עוצר / מאתחל שיחה
export const useChat = () => {
  const { state, dispatch } = useChatContext();
  const { runActions } = useMapInteraction();
  const { log } = useAnalytics();
  const abortRef = useRef<AbortController | null>(null);

  // יוצר שיחה חדשה אם אין כזו פעילה
  const ensureConversation = useCallback(() => {
    if (state.conversation) return state.conversation;
    const conv = {
      id: createConversationId(),
      createdAt: Date.now(),
      updatedAt: Date.now(),
      messages: [],
    };
    dispatch({ type: 'START_CONVERSATION', conversation: conv });
    return conv;
  }, [state.conversation, dispatch]);

  // שולח שאלה ומטפל בתשובה / שגיאה / עצירה
  const send = useCallback(
    async (question: string) => {
      if (!question.trim() || state.isGenerating) return;
      const conv = ensureConversation();
      log('question_sent', { length: question.length });

      const userMsg: ChatMessage = {
        id: createMessageId(),
        role: 'user',
        content: question,
        createdAt: Date.now(),
        status: 'completed',
      };
      dispatch({ type: 'ADD_MESSAGE', message: userMsg });

      const pendingId = createMessageId();
      const pending: ChatMessage = {
        id: pendingId,
        role: 'assistant',
        content: '',
        createdAt: Date.now(),
        status: 'thinking',
      };
      dispatch({ type: 'ADD_MESSAGE', message: pending });
      dispatch({ type: 'SET_GENERATING', value: true });

      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const res = await sendQuestion(
          { conversationId: conv.id, question },
          controller.signal,
        );

        dispatch({
          type: 'UPDATE_MESSAGE',
          id: pendingId,
          patch: {
            content: res.message.content,
            entities: res.entities,
            mapActions: res.mapActions,
            status: res.restrictedByPermissions ? 'restricted' : 'completed',
          },
        });

        if (res.mapActions?.length) runActions(res.mapActions);
        dispatch({ type: 'RESET_ERROR' });
      } catch (e) {
        const err = e as ApiError;
        const aborted = controller.signal.aborted;
        dispatch({
          type: 'UPDATE_MESSAGE',
          id: pendingId,
          patch: {
            status: aborted ? 'stopped' : 'error',
            errorMessage: aborted ? undefined : err.message,
          },
        });
        if (!aborted) {
          dispatch({ type: 'INCREMENT_ERROR' });
          log('error_shown', { message: err.message });
        }
      } finally {
        dispatch({ type: 'SET_GENERATING', value: false });
        abortRef.current = null;
      }
    },
    [state.isGenerating, ensureConversation, dispatch, runActions, log],
  );

  // עוצר יצירת תשובה פעילה
  // ✏️ שינוי: הפונקציה הופכת לסינכרונית (לא async) כי אין יותר קריאה לרשת
  const stop = useCallback(() => {
    if (!abortRef.current) return; // ✏️ שינוי: היה "!abortRef.current || !state.conversation" - אין צורך ב-state.conversation
    abortRef.current.abort();
    log('generation_stopped');
    // ❌ נמחק: כל הבלוק שקרא ל-stopGeneration על השרת
    // אין endpoint כזה בבקאנד. ה-abort() למעלה מסיים את הבקשה מצד הלקוח -
    // axios יזרוק AbortError, ה-catch ב-send יזהה aborted ויעדכן status:'stopped'
    //
    // היה:
    //   const last = state.conversation.messages.at(-1);
    //   if (last && last.status === 'thinking') {
    //     try {
    //       await stopGeneration({
    //         conversationId: state.conversation.id,
    //         messageId: last.id,
    //       });
    //     } catch {
    //       /* התעלמות - העצירה כבר התבצעה בצד הלקוח */
    //     }
    //   }
  }, [log]); // ✏️ שינוי: הוסר state.conversation מ-deps - לא משמש יותר

  // פותח שיחה חדשה לחלוטין
  const newChat = useCallback(() => {
    log('new_chat_started');
    dispatch({ type: 'RESET' });
  }, [dispatch, log]);

  return { send, stop, newChat, isGenerating: state.isGenerating };
};
