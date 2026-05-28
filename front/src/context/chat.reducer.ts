// reducer לניהול state של השיחה הפעילה
import type { ChatMessage, Conversation } from '@/types/chat.types';

// state של השיחה הפעילה
export interface ChatState {
  conversation: Conversation | null;
  isGenerating: boolean;
  errorCount: number;
}

// פעולות אפשריות על ה-state
export type ChatAction =
  | { type: 'START_CONVERSATION'; conversation: Conversation }
  | { type: 'ADD_MESSAGE'; message: ChatMessage }
  | { type: 'UPDATE_MESSAGE'; id: string; patch: Partial<ChatMessage> }
  | { type: 'REMOVE_MESSAGE'; id: string }
  | { type: 'SET_GENERATING'; value: boolean }
  | { type: 'INCREMENT_ERROR' }
  | { type: 'RESET_ERROR' }
  | { type: 'RESET' };

// state ראשוני - אין שיחה פעילה
export const initialChatState: ChatState = {
  conversation: null,
  isGenerating: false,
  errorCount: 0,
};

// מבצע עדכון state בהתאם לפעולה
export const chatReducer = (state: ChatState, action: ChatAction): ChatState => {
  switch (action.type) {
    case 'START_CONVERSATION':
      return { ...state, conversation: action.conversation, errorCount: 0 };

    case 'ADD_MESSAGE':
      if (!state.conversation) return state;
      return {
        ...state,
        conversation: {
          ...state.conversation,
          messages: [...state.conversation.messages, action.message],
          updatedAt: Date.now(),
        },
      };

    case 'UPDATE_MESSAGE':
      if (!state.conversation) return state;
      return {
        ...state,
        conversation: {
          ...state.conversation,
          messages: state.conversation.messages.map((m) =>
            m.id === action.id ? { ...m, ...action.patch } : m,
          ),
        },
      };

    case 'REMOVE_MESSAGE':
      if (!state.conversation) return state;
      return {
        ...state,
        conversation: {
          ...state.conversation,
          messages: state.conversation.messages.filter((m) => m.id !== action.id),
        },
      };

    case 'SET_GENERATING':
      return { ...state, isGenerating: action.value };

    case 'INCREMENT_ERROR':
      return { ...state, errorCount: state.errorCount + 1 };

    case 'RESET_ERROR':
      return { ...state, errorCount: 0 };

    case 'RESET':
      return initialChatState;

    default:
      return state;
  }
};
