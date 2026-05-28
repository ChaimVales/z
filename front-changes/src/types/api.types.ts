// טיפוסי בקשות ותגובות מול הבקאנד (FastAPI)
import type { ChatMessage, ConversationSummary, Conversation } from './chat.types';
import type { Entity } from './entity.types';
import type { MapAction } from './map.types';

// בקשת שליחת שאלה לצ'אט
export interface SendQuestionRequest {
  conversationId?: string;
  question: string;
  // 🔧 שדות נוספים שייתכן ויידרשו מהבקאנד
}

// תגובת שליחת שאלה מהבקאנד
export interface SendQuestionResponse {
  conversationId: string;
  message: ChatMessage;
  entities?: Entity[];
  mapActions?: MapAction[];
  restrictedByPermissions?: boolean;
  needsClarification?: boolean;   // ➕ חדש: דגל מהבקאנד - האם המודל דורש הבהרה לפני שיוכל לענות
  clarifyFor?: string;             // ➕ חדש: אם נדרשת הבהרה - איזה נושא/שדה דורש הבהרה
  reasoningContent?: string;       // ➕ חדש: chain-of-thought של המודל (לדיבוג/הצגה)
  // 🔧 שדות נוספים בהתאם לחוזה
}

// ❌ נמחק: כל ה-interface StopGenerationRequest
// אין יותר endpoint לעצירה - העצירה מתבצעת ע"י AbortController בהוק שמטפל בקריאה
//
// היה:
//   export interface StopGenerationRequest {
//     conversationId: string;
//     messageId: string;
//   }

// תגובת היסטוריית שיחות
export interface HistoryListResponse {
  conversations: ConversationSummary[];
}

// תגובת שיחה בודדת
export interface ConversationResponse {
  conversation: Conversation;
}

// מבנה שגיאה אחיד
export interface ApiError {
  status?: number;
  message: string;
  code?: string;
  retryable?: boolean;
}
