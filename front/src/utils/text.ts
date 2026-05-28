// פונקציות עזר לטיפול בטקסטים של הודעות

// סופר שורות לפי תווי שורה חדשה
export const countLines = (text: string): number =>
  text ? text.split('\n').length : 0;

// בדיקת חריגה ממספר שורות
export const isLongMessage = (text: string, threshold: number): boolean =>
  countLines(text) > threshold;

// קיצור תצוגה לפי מספר שורות
export const truncateLines = (text: string, max: number): string => {
  const lines = text.split('\n');
  return lines.length <= max ? text : lines.slice(0, max).join('\n');
};
