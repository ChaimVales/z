// Provider שעוטף את העץ במצב שיחה גלובלי
import { ReactNode, useReducer, useMemo } from 'react';
import { ChatContext, ChatContextValue } from './ChatContext';
import { chatReducer, initialChatState } from './chat.reducer';

// תכונות ה-Provider
interface ChatProviderProps {
  children: ReactNode;
}

// מספק state ו-dispatch לכל הצאצאים
export const ChatProvider = ({ children }: ChatProviderProps) => {
  const [state, dispatch] = useReducer(chatReducer, initialChatState);

  const value = useMemo<ChatContextValue>(
    () => ({ state, dispatch }),
    [state],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};
