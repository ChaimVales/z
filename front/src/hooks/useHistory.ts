// הוק לטעינת היסטוריית שיחות וצפייה בשיחה ספציפית
import { useCallback, useEffect, useState } from 'react';
import { fetchHistoryList, fetchConversation } from '@/services/api/history.service';
import { exportConversationToDocx } from '@/services/export/docxExport';
import { useAnalytics } from './useAnalytics';
import type { ConversationSummary, Conversation } from '@/types/chat.types';

// מצב פנימי של ההוק
interface HistoryState {
  list: ConversationSummary[];
  loading: boolean;
  error?: string;
}

// מנהל טעינה והצגה של היסטוריית שיחות
export const useHistory = (autoLoad = false) => {
  const [state, setState] = useState<HistoryState>({ list: [], loading: false });
  const { log } = useAnalytics();

  // טוען את הרשימה הקצרה מהבקאנד
  const load = useCallback(async () => {
    setState((s) => ({ ...s, loading: true, error: undefined }));
    try {
      const res = await fetchHistoryList();
      setState({ list: res.conversations, loading: false });
      log('history_opened', { count: res.conversations.length });
    } catch (e) {
      setState({ list: [], loading: false, error: (e as Error).message });
    }
  }, [log]);

  // טוען שיחה מלאה לפי id
  const loadConversation = useCallback(async (id: string): Promise<Conversation | null> => {
    try {
      const res = await fetchConversation(id);
      return res.conversation;
    } catch {
      return null;
    }
  }, []);

  // ייצוא שיחה לקובץ docx
  const exportConversation = useCallback(
    async (conv: Conversation) => {
      await exportConversationToDocx(conv);
      log('conversation_exported', { id: conv.id });
    },
    [log],
  );

  useEffect(() => {
    if (autoLoad) void load();
  }, [autoLoad, load]);

  return { ...state, load, loadConversation, exportConversation };
};
