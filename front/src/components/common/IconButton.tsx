// כפתור אייקון - יורש מ-Button עם וריאנט ghost וגודל קבוע לאייקון
import { forwardRef } from 'react';
import { Button, type ButtonProps } from './Button';
import { cn } from '@/utils/classNames';
import styles from './IconButton.module.css';

// תכונות נוספות לכפתור אייקון - aria-label חובה לנגישות
export interface IconButtonProps extends Omit<ButtonProps, 'children'> {
  icon: React.ReactNode;
  'aria-label': string;
}

// כפתור עגול קומפקטי הנושא אייקון בלבד
export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ icon, className, variant = 'ghost', ...rest }, ref) => (
    <Button
      ref={ref}
      variant={variant}
      className={cn(styles.iconBtn, className)}
      {...rest}
    >
      {icon}
    </Button>
  ),
);
IconButton.displayName = 'IconButton';
