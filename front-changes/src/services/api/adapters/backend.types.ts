// ➕ חדש: כל הקובץ - טיפוסי wire של הבקאנד (snake_case)
// הקבצים האלה לא נצרכים בקומפוננטות של הפרונט - רק ב-services וב-adapters
// משקפים 1:1 את הסכמות ב-zchat-mockapi/app/models/schemas.py

// בקשת איתחול /init
export interface BackendInitRequest {
  unit?: string | null;
  reality?: string | null;
  module?: string | null;
  role?: string | null;
  plan?: string | null;
  case?: string | null;
}

// בקשת /chat
export interface BackendChatRequest {
  message: string;
  session_id?: string | null;
  timestamp?: string | null;
  unit?: string | null;
  reality?: string | null;
  module?: string | null;
  role?: string | null;
  plan?: string | null;
  case?: string | null;
}

// ישות גיאוגרפית כפי שמגיעה מהבקאנד
export interface BackendEntity {
  layer?: string | null;
  entity_id?: string | null;
  name?: string | null;
  geometry?: string | null; // מחרוזת WKT - לדוגמה: "POINT (32.0853 34.7818)"
}

// תגובת /chat
export interface BackendChatResponse {
  response: string;
  session_id: string;
  needs_clarification: boolean;
  clarify_for?: string | null;
  reasoning_content?: string | null;
  entities: BackendEntity[];
}

// בקשת /feedback
export interface BackendFeedbackRequest {
  session_id: string;
  message_id?: string | null;
  sentiment: 'positive' | 'negative';
  reason?: string | null;
  free_text?: string | null;
  timestamp?: string | null;
}

// תקציר שיחה ברשימת /history
export interface BackendConversationSummary {
  session_id: string;
  summary: string;
}

// תגובת /history
export interface BackendHistoryResponse {
  user_personal_number: string;
  conversations: BackendConversationSummary[];
}

// הודעה בודדת בשיחה מלאה
export interface BackendConversationMessage {
  message_id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: string; // ISO 8601
}

// תגובת /history/conversation
export interface BackendConversationDetail {
  session_id: string;
  summary: string;
  messages: BackendConversationMessage[];
}
