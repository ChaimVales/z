// פונקציות עזר לפורמט תאריך ושעה — מבוסס Intl.DateTimeFormat המובנה, ללא ספריות חיצוניות

const timeFormatter = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

// מחזיר שעה בלבד HH:mm
export const formatTime = (ts: number): string => timeFormatter.format(new Date(ts));

// מחזיר תאריך בפורמט קריא dd/MM/yyyy
export const formatDate = (ts: number): string => dateFormatter.format(new Date(ts));

// מחזיר תאריך + שעה מלאים dd/MM/yyyy HH:mm
export const formatDateTime = (ts: number): string =>
  `${formatDate(ts)} ${formatTime(ts)}`;
