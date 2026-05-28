// כפתור לפתיחת שיחה חדשה
import { Plus } from 'lucide-react';
import { IconButton } from '@/components/common/IconButton';
import { Tooltip } from '@/components/common/Tooltip';
import { useChat } from '@/hooks/useChat';
import { TEXTS } from '@/config/constants';

// פותח שיחה חדשה דרך useChat
export const NewChatButton = () => {
  const { newChat } = useChat();
  return (
    <Tooltip content={TEXTS.newChat}>
      <IconButton aria-label={TEXTS.newChat} icon={<Plus />} onClick={newChat} />
    </Tooltip>
  );
};
