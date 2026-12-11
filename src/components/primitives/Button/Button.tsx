import { forwardRef } from 'react';
import { motion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import { useReducedMotionPreference } from '../../../utils/motion';
import './Button.scss';

export interface ButtonProps extends Omit<HTMLMotionProps<'button'>, 'children' | 'size'> {
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  variant?: 'primary' | 'outline' | 'ghost' | 'danger';
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      children,
      size = 'md',
      icon,
      iconPosition = 'left',
      variant = 'primary',
      className,
      ...buttonProps
    },
    ref
  ) => {
    const defaultClassName = `button button-${size} button--${variant}`;
    const finalClassName = className ? `${defaultClassName} ${className}` : defaultClassName;
    const shouldReduceMotion = useReducedMotionPreference();

    return (
      <motion.button
        {...buttonProps}
        ref={ref}
        className={finalClassName}
        whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
      >
        {icon && iconPosition === 'left' && (
          <motion.span
            className="button__icon button__icon--left"
            whileTap={shouldReduceMotion ? undefined : { scale: 1.2, rotate: 10 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.15 }}
          >
            {icon}
          </motion.span>
        )}
        <span className="button__content">{children}</span>
        {icon && iconPosition === 'right' && (
          <motion.span
            className="button__icon button__icon--right"
            whileTap={shouldReduceMotion ? undefined : { scale: 1.2, rotate: -10 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.15 }}
          >
            {icon}
          </motion.span>
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
