// כפתור בסיסי - ניתן להרחבה ע"י Button-ים מתמחים
import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/utils/classNames';
import styles from './Button.module.css';

// תכונות הכפתור - וריאנט וגודל
export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

// כפתור עם וריאנטים סטנדרטיים
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'secondary', size = 'md', className, ...rest }, ref) => (
    <button
      ref={ref}
      className={cn(styles.btn, styles[variant], styles[size], className)}
      {...rest}
    />
  ),
);
Button.displayName = 'Button';
