import { forwardRef, useId, useState } from 'react';
import type { SelectHTMLAttributes } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDownIcon } from '@heroicons/react/24/outline';
import { useReducedMotionPreference } from '../../../utils/motion';
import './Select.scss';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string;
  error?: string;
  success?: string;
  hint?: string;
  variant?: 'default' | 'outlined' | 'filled';
  labelVariant?: 'floating' | 'fixed';
  size?: 'sm' | 'md' | 'lg';
  options: SelectOption[];
  placeholder?: string;
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      error,
      success,
      hint,
      variant = 'default',
      labelVariant = 'fixed',
      size = 'md',
      options,
      placeholder = 'Select an option...',
      className = '',
      disabled = false,
      id,
      value,
      defaultValue,
      onChange,
      onFocus,
      onBlur,
      'aria-labelledby': ariaLabelledBy,
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const selectId = id || `select-${generatedId}`;
    const labelId = `${selectId}-label`;
    const messageId = `${selectId}-message`;
    const [isFocused, setIsFocused] = useState(false);
    const [uncontrolledHasValue, setUncontrolledHasValue] = useState(
      defaultValue !== undefined && String(defaultValue).length > 0
    );
    const shouldReduceMotion = useReducedMotionPreference();
    const isControlled = value !== undefined;
    const hasValue = isControlled
      ? String(value).length > 0
      : uncontrolledHasValue;
    const labelledBy =
      [ariaLabelledBy, label ? labelId : undefined].filter(Boolean).join(' ') || undefined;
    const describedBy =
      [ariaDescribedBy, error || success || hint ? messageId : undefined]
        .filter(Boolean)
        .join(' ') || undefined;

    const handleSelectChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
      if (!isControlled) {
        setUncontrolledHasValue(event.target.value.length > 0);
      }

      onChange?.(event);
    };

    const hasError = !!error;
    const hasSuccess = !!success && !hasError;

    // Determine if we should show the floating label as placeholder or not
    const shouldShowFloatingLabel = labelVariant === 'floating' && label;
    const shouldShowFixedLabel = labelVariant === 'fixed' && label;

    return (
      <div
        className={`select-group select-group--${variant} select-group--${size} select-group--${labelVariant} ${className}`}
      >
        {shouldShowFixedLabel && (
          <label
            className="select__label select__label--fixed"
            id={labelId}
            htmlFor={selectId}
          >
            {label}
          </label>
        )}

        <div
          className={`select__wrapper ${hasError ? 'select__wrapper--error' : ''} ${hasSuccess ? 'select__wrapper--success' : ''}`}
        >
          {shouldShowFloatingLabel && (
            <label
              className={`select__label select__label--floating ${isFocused || hasValue ? 'select__label--focused' : ''} ${hasError ? 'select__label--error' : ''}`}
              id={labelId}
              htmlFor={selectId}
            >
              {label}
            </label>
          )}

          <select
            ref={ref}
            id={selectId}
            className="select"
            disabled={disabled}
            value={value}
            defaultValue={
              isControlled ? undefined : (defaultValue ?? (placeholder ? '' : undefined))
            }
            onFocus={(event) => {
              setIsFocused(true);
              onFocus?.(event);
            }}
            onBlur={(event) => {
              setIsFocused(false);
              onBlur?.(event);
            }}
            onChange={handleSelectChange}
            aria-labelledby={labelledBy}
            aria-describedby={describedBy}
            aria-invalid={ariaInvalid ?? (error ? true : undefined)}
            {...props}
          >
            {placeholder && !hasValue && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <div className="select__icon">
            <ChevronDownIcon className="select__chevron" />
          </div>
        </div>

        <AnimatePresence>
          {(error || success || hint) && (
            <motion.div
              className="select__message"
              id={messageId}
              initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            >
              {error && (
                <span className="select__error" role="alert">
                  {error}
                </span>
              )}
              {success && !error && <span className="select__success">{success}</span>}
              {hint && !error && !success && <span className="select__hint">{hint}</span>}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

Select.displayName = 'Select';

export default Select;
