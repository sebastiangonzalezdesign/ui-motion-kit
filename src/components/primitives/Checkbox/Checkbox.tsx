import { forwardRef, useEffect, useId, useImperativeHandle, useRef, useState } from 'react';
import type { InputHTMLAttributes } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckIcon } from '@heroicons/react/24/outline';
import { useReducedMotionPreference } from '../../../utils/motion';
import './Checkbox.scss';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  description?: string;
  error?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'solid' | 'minimal';
  indeterminate?: boolean;
}

const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  (
    {
      label,
      description,
      error,
      size = 'md',
      variant = 'default',
      indeterminate = false,
      className = '',
      disabled = false,
      checked,
      defaultChecked,
      onChange,
      id,
      'aria-labelledby': ariaLabelledBy,
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
      ...props
    },
    forwardedRef
  ) => {
    const hasError = !!error;
    const generatedId = useId();
    const inputId = id || `checkbox-${generatedId}`;
    const labelId = `${inputId}-label`;
    const descriptionId = `${inputId}-description`;
    const errorId = `${inputId}-error`;
    const inputRef = useRef<HTMLInputElement>(null);
    const [uncontrolledChecked, setUncontrolledChecked] = useState(defaultChecked ?? false);
    const isChecked = checked ?? uncontrolledChecked;
    const shouldReduceMotion = useReducedMotionPreference();
    const describedBy =
      [ariaDescribedBy, description ? descriptionId : undefined, error ? errorId : undefined]
        .filter(Boolean)
        .join(' ') || undefined;

    useImperativeHandle(forwardedRef, () => inputRef.current as HTMLInputElement);

    useEffect(() => {
      if (inputRef.current) {
        inputRef.current.indeterminate = indeterminate;
      }
    }, [indeterminate]);

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
      if (checked === undefined) {
        setUncontrolledChecked(event.target.checked);
      }

      onChange?.(event);
    };

    return (
      <div
        className={`checkbox-group checkbox-group--${variant} checkbox-group--${size} ${className} ${hasError ? 'checkbox-group--error' : ''} ${disabled ? 'checkbox-group--disabled' : ''}`}
      >
        <label className="checkbox__wrapper" htmlFor={inputId}>
          <input
            ref={inputRef}
            type="checkbox"
            className="checkbox__input"
            id={inputId}
            disabled={disabled}
            checked={checked}
            defaultChecked={defaultChecked}
            onChange={handleChange}
            aria-checked={indeterminate ? 'mixed' : undefined}
            aria-labelledby={
              [ariaLabelledBy, label ? labelId : undefined].filter(Boolean).join(' ') || undefined
            }
            aria-describedby={describedBy}
            aria-invalid={ariaInvalid ?? (error ? true : undefined)}
            {...props}
          />

          <motion.div
            className={`checkbox__box ${isChecked || indeterminate ? 'checkbox__box--checked' : ''}`}
            whileTap={!disabled && !shouldReduceMotion ? { scale: 0.95 } : {}}
            transition={{ duration: shouldReduceMotion ? 0 : 0.1 }}
          >
            <AnimatePresence>
              {(isChecked || indeterminate) && (
                <motion.div
                  className="checkbox__icon"
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.5 }}
                  transition={{
                    duration: shouldReduceMotion ? 0 : 0.15,
                    ease: 'easeOut',
                  }}
                >
                  {indeterminate ? (
                    <div className="checkbox__indeterminate" />
                  ) : (
                    <CheckIcon className="checkbox__check" />
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {(label || description) && (
            <div className="checkbox__content">
              {label && (
                <span className="checkbox__label" id={labelId}>
                  {label}
                </span>
              )}
              {description && (
                <span className="checkbox__description" id={descriptionId}>
                  {description}
                </span>
              )}
            </div>
          )}
        </label>

        <AnimatePresence>
          {error && (
            <motion.div
              className="checkbox__error"
              id={errorId}
              role="alert"
              initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

Checkbox.displayName = 'Checkbox';

export default Checkbox;
