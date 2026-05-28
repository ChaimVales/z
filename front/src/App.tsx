// קומפוננטת השורש - עוטפת ב-Provider את כל אזור השיחה
import { ChatProvider } from '@/context/ChatProvider';
import { AppLayout } from '@/components/Layout/AppLayout';
import { ChatPanel } from '@/components/Chat/ChatPanel';

// יישום ראשי - Zchat בלבד (המפה היא באקוסיסטם החיצוני)
export default function App() {
  return (
    <ChatProvider>
      <AppLayout>
        <ChatPanel />
      </AppLayout>
    </ChatProvider>
  );
}
