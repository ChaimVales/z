// קבועים כלליים של האפליקציה - טקסטים, ספים ומגבלות

// טקסטים קבועים המוצגים למשתמש
export const TEXTS = {
  welcomeGreeting: (name: string) =>
    `שלום ${name}, ברוכים הבאים ל־Zchat`,
  welcomeSub:
    'מערכת מבוססת בינה מלאכותית לקבלת מידע מבצעי בזמן אמת.\nהמערכת נמצאת בגרסת Beta וייתכנו אי־דיוקים במידע המוצג.',
  inputPlaceholder: 'כתוב שאלה לקבלת תמונת מצב עדכנית',
  errorGeneric: 'אירעה שגיאה בעיבוד הבקשה, יש לנסות שוב',
  errorRepeated: 'אירעה שגיאה בעיבוד הבקשה, יש לנסות שוב - נסח מחדש את הבקשה',
  restricted: 'ייתכן שהמידע לא מוצג בהתאם להרשאות הגישה שלך',
  historyTooltip: 'בשלב זה ניתן לצפות ב־30 השיחות האחרונות בלבד',
  forumLink: 'מעבר לפורום המשתמשים',
  newChat: 'שיחה חדשה',
  send: 'שליחה',
  stop: 'עצירה',
  showMore: 'הצג עוד',
  showLess: 'הצג פחות',
  copy: 'העתק',
  copyCoords: 'העתק נ.צ',
  share: 'שתף',
  like: 'אהבתי',
  dislike: 'לא אהבתי',
  retry: 'נסה שוב',
  export: 'ייצא ל-docx',
} as const;

// סיבות סגורות לדיסלייק - תצוגה למשתמש
export const FEEDBACK_REASONS_DISPLAY: Record<string, string> = {
  inaccurate: 'תשובה לא מדויקת',
  missing_info: 'מידע חסר',
  irrelevant: 'תשובה לא רלוונטית',
  wrong_on_map: 'מידע שגוי במפה',
  question_misunderstood: 'חוסר הבנה של השאלה',
  partial: 'תשובה חלקית',
  other: 'אחר',
};

// שאלות לדוגמה במסך הפתיחה
export const SAMPLE_QUESTIONS: string[] = [
  'איזה כוחות נמצאים בגזרה של חטיבה 7?',
  'איפה מגד 890?',
  'מה איתורי אויב קיימים באזור של חפ״ק סמג״ד 202?',
  'איזה מנחתים קרובים לחפ״ק מג״ד 12?',
  'מה נמצא ברדיוס 500 מטר מנקודה מסוימת?',
];

// נושאים נתמכים להצגה במסך המידע
export const SUPPORTED_TOPICS: string[] = [
  'מטרות',
  'מטסונים',
  'איתורי אויב',
  'איתורי אירוע',
  'תמ״כ',
  'קווי תיאום',
  'מנחתים',
];

// סף שורות לפיצול תשובה ארוכה
export const LONG_MESSAGE_LINE_THRESHOLD = 5;

// מספר ניסיונות חוזרים לפני הצגת הודעת השגיאה המורחבת
export const REPEATED_ERROR_THRESHOLD = 2;

// משך debounce לקלט (ms)
export const INPUT_DEBOUNCE_MS = 150;
