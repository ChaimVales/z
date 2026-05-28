// טיפוסי אירועי אנליטיקה לניטור שימוש

// סוגי האירועים הנאספים
export type AnalyticsEventKind =
  | 'question_sent'
  | 'message_liked'
  | 'message_disliked'
  | 'feedback_submitted'
  | 'entity_clicked'
  | 'coords_copied'
  | 'message_expanded'
  | 'message_collapsed'
  | 'generation_stopped'
  | 'error_shown'
  | 'history_opened'
  | 'conversation_exported'
  | 'new_chat_started';

// פרטי המשתמש המצורפים לאירוע (חלק זה ימולא ע"י השרת/הקסוסיסטם בהמשך)
export interface AnalyticsUserContext {
  personalId?: string; // 🔧 מס' אישי
  role?: string;       // 🔧 תפקיד
  areaOfInterest?: string; // 🔧 איזור עניין
}

// מבנה אירוע אנליטיקה כללי
export interface AnalyticsEvent {
  kind: AnalyticsEventKind;
  timestamp: number;
  user?: AnalyticsUserContext;
  payload?: Record<string, unknown>;
}
