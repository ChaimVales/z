// טיפוסי שיחה, הודעות ומצבי יצירת תשובה
import type { Entity } from './entity.types';
import type { MapAction } from './map.types';

// תפקיד שולח ההודעה
export type MessageRole = 'user' | 'assistant' | 'system';

// סטטוס הודעת מערכת/תשובה
export type MessageStatus =
  | 'pending'
  | 'thinking'
  | 'streaming'
  | 'completed'
  | 'stopped'
  | 'error'
  | 'restricted';

// שלב חשיבה של המודל המוצג למשתמש
export interface ThinkingStep {
  agent?: string;
  action?: string;
  text: string;
  timestamp: number;
}

// הודעה בשיחה
export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  createdAt: number;
  status?: MessageStatus;
  entities?: Entity[];
  mapActions?: MapAction[];
  thinking?: ThinkingStep[];
  errorMessage?: string;
  liked?: boolean;
  disliked?: boolean;
  expanded?: boolean;
}

// שיחה (ב-Zchat מנוהלת שיחה אחת פעילה בכל רגע)
export interface Conversation {
  id: string;
  title?: string;
  createdAt: number;
  updatedAt: number;
  messages: ChatMessage[];
}

// תמצית שיחה ברשימת ההיסטוריה
export interface ConversationSummary {
  id: string;
  title: string;
  createdAt: number;
  updatedAt: number;
  lastMessagePreview?: string;
}
