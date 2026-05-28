// מאחד שמות מחלקות תוך סינון ערכים falsy - עטיפה דקה של clsx
import clsx, { type ClassValue } from 'clsx';

// יוצר string של className מרשימת ערכים
export const cn = (...inputs: ClassValue[]): string => clsx(inputs);
