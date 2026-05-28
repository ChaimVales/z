// יצירת מזהים ייחודיים קצרים להודעות ושיחות
import { nanoid } from 'nanoid';

// מזהה קצר לשיחה
export const createConversationId = (): string => `conv_${nanoid(10)}`;

// מזהה קצר להודעה
export const createMessageId = (): string => `msg_${nanoid(10)}`;
