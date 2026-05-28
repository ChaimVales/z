# front-changes — קבצים מתוקנים להחלפה בתיקיית `front/`

תיקייה זו לא חלק מהאפליקציה. היא ספריית עזר בלבד שמכילה את הקבצים שצריך לעדכן בתיקיית `front/` כדי שיתאימו לסכמות של `zchat-mockapi/`.

## איך לקרוא את הקבצים

ליד כל שורה בקבצים יש סימון:

- `// ✏️ שינוי: ...` — שורה שהייתה קיימת והשתנתה (עם הסבר מה השתנה)
- `// ➕ חדש: ...` — שורה שלא הייתה קיימת בקובץ המקורי
- `// ❌ נמחק: ...` — שורה שהייתה במקור והוסרה (משאיר את המקור כקומנט להשוואה)

שורות **בלי סימון** = נשארות כפי שהיו במקור. אם אין שורה תואמת במקור, סימנתי `// ➕ חדש`.

## רשימת הקבצים בתיקייה הזו

### קבצים שעודכנו

| נתיב | סיבת השינוי |
|------|--------------|
| `.env.example` | הוספת `VITE_API_INIT_ENDPOINT`, `VITE_API_KEY`, `VITE_USER_PERSONAL_NUMBER`. הסרת `VITE_API_STOP_ENDPOINT` ו-`VITE_API_ANALYTICS_ENDPOINT` (לא קיימים בבקאנד). |
| `src/config/env.ts` | תואם ל-`.env.example` החדש |
| `src/services/api/client.ts` | הוספת request interceptor שמזריק headers `api-key` ו-`user-personal-number` לכל בקשה |
| `src/services/api/chat.service.ts` | הסרת `stopGeneration` (אין endpoint בבקאנד). שימוש ב-adapter למיפוי שמות שדות. |
| `src/services/api/feedback.service.ts` | שימוש ב-adapter למיפוי `kind→sentiment`, `conversationId→session_id` וכו' |
| `src/services/api/history.service.ts` | תיקון URL ל-`/history/conversation?session_id=X` (query param). שימוש ב-adapter. |
| `src/services/api/index.ts` | הוספת ייצוא של `init.service` |
| `src/types/api.types.ts` | הוספת שדות `needsClarification`, `clarifyFor`, `reasoningContent` ל-`SendQuestionResponse` |
| `src/hooks/useChat.ts` | הסרת הקריאה ל-`stopGeneration` בפונקציית `stop` (העצירה ע"י `AbortController` בלבד). הפונקציה הפכה לסינכרונית |
| `src/context/ChatProvider.tsx` | הוספת `useEffect` שקורא ל-`initUserContext` בעלייה |

### קבצים חדשים (לא היו קיימים במקור)

| נתיב | תפקיד |
|------|--------|
| `src/services/api/init.service.ts` | קריאה ל-`POST /init` בעלייה של האפליקציה |
| `src/services/api/adapters/backend.types.ts` | טיפוסי wire של הבקאנד (snake_case) - שכבת מיפוי בלבד |
| `src/services/api/adapters/chat.adapter.ts` | ממיר `ChatRequest`/`ChatResponse` בין הבקאנד לפרונט |
| `src/services/api/adapters/entity.adapter.ts` | ממיר `Entity` של הבקאנד (WKT) לזה של הפרונט (`location`/`polygon`). מיפוי `layer→kind` |
| `src/services/api/adapters/feedback.adapter.ts` | ממיר `FeedbackPayload` של הפרונט ל-`FeedbackRequest` של הבקאנד |
| `src/services/api/adapters/history.adapter.ts` | ממיר `HistoryResponse`/`ConversationDetail` של הבקאנד למבני הפרונט. חולץ תאריך מ-`session_id` |
| `src/utils/wkt.ts` | parser טהור למחרוזות WKT (POINT/LINESTRING/POLYGON) |

### קבצים שלא צריכים שינוי (לידיעה)

- `src/services/api/analytics.service.ts` — הקובץ כבר מטפל באלגנטיות במצב של endpoint ריק (`if (!env.endpoints.analytics) return`). אין endpoint בבקאנד, אבל אפשר להשאיר כפי שהוא — לא יקרוס.

## איך להשתמש

1. עבור על כל קובץ ובדוק את ההערות בעברית
2. כשמרוצה — העתק את הקובץ לאותו נתיב יחסי בתיקיית `front/`
3. הסר את הקומנטים `// ❌ נמחק: ...` (הם רק להשוואה)
4. אופציונלי: הסר את הסימונים `// ✏️ שינוי:` ו-`// ➕ חדש:` (הם נשארים מתועדים בגיט)
5. עדכן את `.env` שלך עם הערכים החדשים
6. הרץ `npm run type-check` לאימות
