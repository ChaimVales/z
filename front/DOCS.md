# Zchat - תיעוד ספריות וארכיטקטורה

מסמך זה מסביר אילו ספריות נבחרו ומדוע, ואיך הארכיטקטורה תומכת בעקרונות:
**מודולריות, פונקציות טהורות, קומפוננטות קצרות, מינימום תלויות.**

---

## רשימת ספריות ולמה

### Core
| ספרייה | גרסה | למה |
|--------|------|-----|
| `react` / `react-dom` | 18.2.0 | מסגרת התצוגה - גרסה נדרשת |
| `typescript` | ^5.3 | טיפוסיות מלאה לכל הקוד |
| `vite` | 4.5.9 | בילד מהיר ו-HMR - גרסה נדרשת |
| `@vitejs/plugin-react` | ^4.2 | תמיכה ב-JSX/TSX וב-Fast Refresh |

### UI (Radix UI - primitives נגישים, ללא סגנון כפוי)
| ספרייה | תפקיד |
|--------|--------|
| `@radix-ui/react-dialog` | דיאלוגים (מידע, משוב, היסטוריה) |
| `@radix-ui/react-tooltip` | טולטיפים (היסטוריה, פעולות) |
| `@radix-ui/react-dropdown-menu` | תפריטים נפתחים (להרחבה עתידית) |
| `@radix-ui/react-collapsible` | פתיחה/סגירה של תשובה ארוכה |
| `@radix-ui/react-radio-group` | בחירת סיבת דיסלייק |
| `@radix-ui/react-scroll-area` | אזורי גלילה (לשימוש עתידי) |
| `@radix-ui/react-toast` | הודעות זמניות (לשימוש עתידי) |
| `@radix-ui/react-slot` | תלות פנימית של Radix |

**למה Radix?** מספק נגישות ALA-מובנית, אנימציות, focus management - מבלי לכפות עיצוב.
מתאים לאקוסיסטם שבו ה-look-and-feel חייב להתאים לסביבה החיצונית.

### HTTP
| ספרייה | תפקיד |
|--------|--------|
| `axios` | קליינט HTTP מול הבקאנד (FastAPI). תמיכה ב-AbortController לעצירת תשובה. |

### Utility
| ספרייה | תפקיד |
|--------|--------|
| `clsx` | חיבור className-ים מותנים |
| `date-fns` | פורמט תאריך/שעה בעברית (locale `he`) |
| `lucide-react` | אייקונים SVG קלים (tree-shakeable) |
| `nanoid` | יצירת מזהים קצרים להודעות ושיחות |

### Export
| ספרייה | תפקיד |
|--------|--------|
| `docx` | יצירת קובץ docx (לפי האפיון - ייצוא שיחות) |
| `file-saver` | הורדת הקובץ מהדפדפן |

---

## עקרונות ארכיטקטורה

### 1. הפרדת שכבות
```
types  ──►  services  ──►  hooks  ──►  components
            (axios)     (state)      (UI)
```
- **types**: חוזים בלבד, אין לוגיקה.
- **services**: קריאה ל-API, postMessage למפה, ייצוא docx. ללא React.
- **hooks**: מגשרים בין services ל-React state.
- **components**: רינדור בלבד. לא קוראים ישירות לשירותים.

### 2. ניהול מצב - Context + useReducer
- אין Redux/Zustand.
- `ChatProvider` עם `useReducer` מספיק לכל אזור השיחה.
- Reducer טהור עם פעולות מוגדרות (`ADD_MESSAGE`, `UPDATE_MESSAGE` וכו').

### 3. אינטראקציה עם המפה
- המפה היא חלק מהאקוסיסטם החיצוני (70% מהמסך).
- Zchat שולח פעולות דרך `postMessage` (`services/map/mapBridge.ts`).
- כל פעולת מפה היא ב-`MapAction` discriminated union (focus, show, distance...).
- `useMapInteraction` הוא הממשק היחיד מהקומפוננטות.
- 🔧 אם בעתיד יסופק SDK ייעודי לאקוסיסטם - מחליפים רק את `mapBridge.ts`.

### 4. רספונסיביות
- האפליקציה תופסת 100% מהקונטיינר שמקצה האקוסיסטם.
- breakpoints פנימיים ב-`useResponsive` (sm/md) להחלטות UI ספציפיות.

### 5. ENV מרוכז
- כל הקריאות ל-`import.meta.env` נמצאות אך ורק ב-`src/config/env.ts`.
- שאר הקוד צורך את האובייקט `env` הטיפוסי.

### 6. סגנון - CSS Modules
- כל קומפוננטה עם `Foo.tsx` + `Foo.module.css`.
- משתני CSS גלובליים ב-`styles/variables.css` (צבעים, מרווחים).
- אין tailwind/styled-components כדי לשמור על תלויות מינימליות.

---

## מיפוי דרישות אפיון ל-קומפוננטות

| דרישה באפיון | מימוש |
|--------------|--------|
| 30% צ'אט / 70% מפה | `AppLayout` תופס את כל הקונטיינר; המפה חיצונית |
| מסך פתיחה עם ברכה + מידע + roadmap | `WelcomeScreen` + `InfoTooltip` + `RoadmapSection` |
| אזור הזנת שאלה + Send/Stop | `ChatInput` + `SendButton` / `StopButton` |
| Loader עד פיתוח פיצ'ר חשיבה | `ThinkingIndicator` (fallback ל-`Loader`) |
| כרטיסי תשובה עם שעה | `MessageCard` + `MessageHeader` |
| ישויות אינטראקטיביות | `EntityChip` → `useMapInteraction` |
| Like/Dislike/Copy/CopyCoords/Share | `LikeButton` / `DislikeButton` / `CopyButton` / `CopyCoordsButton` / `ShareButton` |
| משוב עם סיבות סגורות + טקסט חופשי | `FeedbackDialog` + `FeedbackReasonList` |
| תשובה ארוכה (>5 שורות) פתיחה/סגירה | `MessageBody` + `useExpandable` |
| היסטוריית 30 שיחות + ייצוא docx | `HistoryDialog` + `useHistory` + `docxExport` |
| מידע מוסתר עקב הרשאות | `status === 'restricted'` ב-`MessageCard` |
| שגיאה + ניסיון מחדש + הודעה מורחבת | `ErrorMessage` + `REPEATED_ERROR_THRESHOLD` |
| אנליטיקה (כל האירועים מהאפיון) | `useAnalytics.log(kind)` + `services/api/analytics.service.ts` |

---

## הוספת פיצ'ר חדש - מדריך מהיר

1. **מודל** - הוסף טיפוס תחת `src/types/`.
2. **שירות** - אם דורש בקאנד, הוסף תחת `src/services/api/`.
3. **הוק** - אם דורש state/הרכבה, הוסף תחת `src/hooks/`.
4. **קומפוננטה** - בתיקייה חדשה (`ComponentName/ComponentName.tsx` + `.module.css`).
5. **ENV** - אם דרוש משתנה חדש, הוסף ל-`.env.example`, ל-`.env` ול-`src/config/env.ts` + `src/vite-env.d.ts`.

---

## דברים שייתכן ויתווספו בעתיד

- streaming של תשובה (Server-Sent Events) במקום `Loader` סטטי
- תמיכה ב-Toast / Notifications (יש כבר `@radix-ui/react-toast`)
- shared state בין הצ'אט למפה דרך store חיצוני (אם נדרש)
- בדיקות (Vitest + React Testing Library) - לא נוסף בשלב זה
