// טיפוסי משוב משתמש (Like / Dislike)

// סיבות סגורות לדיסלייק
export type FeedbackReason =
  | 'inaccurate'
  | 'missing_info'
  | 'irrelevant'
  | 'wrong_on_map'
  | 'question_misunderstood'
  | 'partial'
  | 'other';

// טופס משוב הנשלח לבקאנד
export interface FeedbackPayload {
  messageId: string;
  conversationId: string;
  kind: 'like' | 'dislike';
  reason?: FeedbackReason;
  freeText?: string;
  submittedAt: number;
}
