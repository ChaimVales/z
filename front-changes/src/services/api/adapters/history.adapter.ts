// ➕ חדש: כל הקובץ - מיפוי History של הבקאנד למבני הפרונט

import type {
  Conversation,
  ConversationSummary,
  ChatMessage,
} from '@/types/chat.types';
import type {
  HistoryListResponse,
  ConversationResponse,
} from '@/types/api.types';
import type {
  BackendHistoryResponse,
  BackendConversationDetail,
  BackendConversationMessage,
} from './backend.types';
import { isoToEpoch } from './chat.adapter';

// מחלץ תאריך משם session_id בפורמט "userId:YYYY-MM-DD-HHMMSS"
// אם הפענוח נכשל מחזיר Date.now() כפול-back
const extractDateFromSessionId = (sessionId: string): number => {
  const colonIdx = sessionId.indexOf(':');
  if (colonIdx < 0) return Date.now();
  const stamp = sessionId.slice(colonIdx + 1); // "YYYY-MM-DD-HHMMSS"
  const m = stamp.match(/^(\d{4})-(\d{2})-(\d{2})-(\d{2})(\d{2})(\d{2})$/);
  if (!m) return Date.now();
  const [, y, mo, d, h, mi, s] = m;
  const date = new Date(Number(y), Number(mo) - 1, Number(d), Number(h), Number(mi), Number(s));
  return date.getTime();
};

// ממיר תקציר שיחה מהבקאנד למבנה של הפרונט
const adaptSummary = (raw: { session_id: string; summary: string }): ConversationSummary => {
  const ts = extractDateFromSessionId(raw.session_id);
  return {
    id: raw.session_id,
    title: raw.summary,
    createdAt: ts,
    updatedAt: ts, // הבקאנד לא מחזיר updatedAt - נשתמש בתאריך הסשן
    lastMessagePreview: raw.summary,
  };
};

// ממיר את תגובת /history של הבקאנד למבנה של הפרונט
export const adaptHistoryList = (bh: BackendHistoryResponse): HistoryListResponse => ({
  conversations: bh.conversations.map(adaptSummary),
});

// ממיר sender:'bot' של הבקאנד ל-role:'assistant' של הפרונט
const senderToRole = (sender: BackendConversationMessage['sender']): ChatMessage['role'] =>
  sender === 'bot' ? 'assistant' : 'user';

// ממיר הודעה בודדת בשיחה
const adaptMessage = (m: BackendConversationMessage): ChatMessage => ({
  id: m.message_id,
  role: senderToRole(m.sender),
  content: m.text,
  createdAt: isoToEpoch(m.timestamp),
  status: 'completed',
});

// ממיר שיחה מלאה מהבקאנד למבנה של הפרונט
export const adaptConversationDetail = (
  bd: BackendConversationDetail,
): ConversationResponse => {
  const ts = extractDateFromSessionId(bd.session_id);
  const conversation: Conversation = {
    id: bd.session_id,
    title: bd.summary,
    createdAt: ts,
    updatedAt: ts,
    messages: bd.messages.map(adaptMessage),
  };
  return { conversation };
};
