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
  // 🔧 שדות נוספים בהתאם לחוזה
}

// בקשת עצירת יצירת תשובה
export interface StopGenerationRequest {
  conversationId: string;
  messageId: string;
}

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
