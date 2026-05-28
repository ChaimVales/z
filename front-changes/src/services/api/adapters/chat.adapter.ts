// ➕ חדש: כל הקובץ - מיפוי בין ChatRequest/ChatResponse של הפרונט לבקאנד

import type { ChatMessage } from '@/types/chat.types';
import type {
  SendQuestionRequest,
  SendQuestionResponse,
} from '@/types/api.types';
import type {
  BackendChatRequest,
  BackendChatResponse,
} from './backend.types';
import { adaptBackendEntities } from './entity.adapter';

// יוצר מזהה ייחודי להודעה. שימוש ב-Web Crypto API המובנה בדפדפן
const generateId = (): string => crypto.randomUUID();

// ממיר ISO 8601 לתאריך epoch (מילישניות). אם הקלט לא תקין - מחזיר Date.now()
const isoToEpoch = (iso: string | null | undefined): number => {
  if (!iso) return Date.now();
  const t = Date.parse(iso);
  return Number.isFinite(t) ? t : Date.now();
};

// ממיר בקשת שליחת שאלה של הפרונט לפורמט הבקאנד
export const adaptSendQuestionRequest = (
  payload: SendQuestionRequest,
): BackendChatRequest => ({
  message: payload.question,
  session_id: payload.conversationId ?? null,
  timestamp: new Date().toISOString(),
});

// ממיר את תגובת /chat של הבקאנד למבנה שהפרונט עובד איתו
export const adaptChatResponse = (
  bc: BackendChatResponse,
): SendQuestionResponse => {
  // בקאנד מחזיר רק response: str - בונים אובייקט ChatMessage שלם
  const message: ChatMessage = {
    id: generateId(),
    role: 'assistant',
    content: bc.response,
    createdAt: Date.now(),
    status: 'completed',
    entities: adaptBackendEntities(bc.entities),
  };

  return {
    conversationId: bc.session_id,
    message,
    entities: message.entities,
    needsClarification: bc.needs_clarification,
    clarifyFor: bc.clarify_for ?? undefined,
    reasoningContent: bc.reasoning_content ?? undefined,
  };
};

// מייצא את isoToEpoch לשימוש ב-adapter-ים אחרים (history)
export { isoToEpoch };
