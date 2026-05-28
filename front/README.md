# Zchat

מערכת צ'אט מבוססת שפה טבעית המוטמעת באקוסיסטם חיצוני לצד מפה.
המערכת תופסת 30% משטח התצוגה ושולחת פעולות מפה ל-70% הנותרים.

## דרישות גרסה

- **Node**: 18.15.0
- **npm**: 9.5.0
- **React**: 18.2.0
- **TypeScript**: 5.x
- **Vite**: 4.5.9

## התקנה והרצה

```bash
npm install
# העתק את .env.example ל-.env ומלא את הערכים המסומנים ב-🔧
npm run dev
```

## סקריפטים

| פקודה | תיאור |
|-------|-------|
| `npm run dev` | הרצה בסביבת פיתוח |
| `npm run build` | בניית production |
| `npm run preview` | תצוגה מקדימה של ה-build |
| `npm run type-check` | בדיקת טיפוסים בלבד |

## מבנה תיקיות

```
src/
├── assets/         # אייקונים ותמונות סטטיות
├── components/     # קומפוננטות UI (כל אחת בתיקייה משלה)
│   ├── Chat/       # פאנל השיחה, כותרת, קלט
│   ├── Message/    # כרטיסי הודעות ופעולות
│   ├── Feedback/   # דיאלוג משוב
│   ├── History/    # דיאלוג היסטוריית שיחות
│   ├── Error/      # תצוגות שגיאה
│   ├── Layout/     # פריסת אפליקציה
│   └── common/     # Button, IconButton, Loader, Tooltip
├── config/         # ENV וקבועים
├── context/        # ChatProvider + reducer
├── hooks/          # useChat, useFeedback, useHistory, useMapInteraction...
├── services/       # axios clients, map bridge, ייצוא docx
│   ├── api/
│   ├── map/
│   └── export/
├── styles/         # variables, reset, globals (CSS)
├── types/          # טיפוסי TypeScript
├── utils/          # פונקציות עזר טהורות
├── App.tsx
└── main.tsx
```

## פילוסופיית הקוד

- כל קובץ קצר ופונקציה טהורה ככל הניתן
- לכל קומפוננטה תיקייה משלה (`.tsx` + `.module.css`)
- ירושה והרכבה: כפתורים מתמחים יורשים מ-`Button`, דיאלוגים מ-Radix UI primitives
- ENV ריכוזי תחת `src/config/env.ts`
- מקומות שדורשים מילוי מסומנים בסימן 🔧

## מקומות למילוי (🔧)

1. `.env` - כל הכתובות לבקאנד
2. `src/types/entity.types.ts` - `iconKey` לפי שפת mapit
3. `src/services/map/mapBridge.ts` - target ב-postMessage לפי האקוסיסטם
4. `src/hooks/useAnalytics.ts` - הזרקת user context (מס' אישי, תפקיד)
5. `src/types/api.types.ts` - שדות נוספים בחוזה הבקאנד
6. `src/components/Chat/RoadmapSection.tsx` - תוכן roadmap

## מסמך מפורט

ראה [DOCS.md](./DOCS.md) להסבר על ספריות וארכיטקטורה.
