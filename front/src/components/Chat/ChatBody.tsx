// גוף השיחה - מציג מסך פתיחה או רשימת הודעות בהתאם למצב
import { useChatContext } from '@/hooks/useChatContext';
import { WelcomeScreen } from './WelcomeScreen';
import { MessageList } from '@/components/Message/MessageList';

// בוחר את התצוגה לפי קיום הודעות בשיחה
export const ChatBody = () => {
  const { state } = useChatContext();
  const hasMessages = !!state.conversation?.messages.length;

  if (!hasMessages) return <WelcomeScreen />;
  return <MessageList messages={state.conversation!.messages} />;
};
