// React Context לשיתוף state ופעולות שיחה
import { createContext, Dispatch } from 'react';
import type { ChatAction, ChatState } from './chat.reducer';

// ערך ה-Context הכולל state ו-dispatch
export interface ChatContextValue {
  state: ChatState;
  dispatch: Dispatch<ChatAction>;
}

export const ChatContext = createContext<ChatContextValue | null>(null);
