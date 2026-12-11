import { useState, forwardRef, useEffect, useId, useImperativeHandle, useRef } from 'react';
import type { InputHTMLAttributes } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotionPreference } from '../../../utils/motion';
import {
  EyeIcon,
  EyeSlashIcon,
  ExclamationCircleIcon,
  CheckCircleIcon,
  MagnifyingGlassIcon,
  UserIcon,
  EnvelopeIcon,
  PhoneIcon,
  LockClosedIcon,
} from '@heroicons/react/24/outline';
import './Input.scss';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'> {
  label?: string;
  error?: string;
  success?: string;
  hint?: string;
  variant?: 'default' | 'outlined' | 'filled';
  labelVariant?: 'floating' | 'fixed';
  size?: 'sm' | 'md' | 'lg';
  icon?: 'user' | 'email' | 'phone' | 'search' | 'password' | React.ReactNode;
  loading?: boolean;
  clearable?: boolean;
  onClear?: () => void;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      success,
      hint,
      variant = 'default',
      labelVariant = 'floating',
      size = 'md',
      icon,
      loading = false,
      clearable = false,
      onClear,
      type = 'text',
      className = '',
      disabled = false,
      id,
      onFocus,
      onBlur,
      onChange,
      'aria-describedby': ariaDescribedBy,
      'aria-invalid': ariaInvalid,
      ...props
    },
    ref
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const [isFocused, setIsFocused] = useState(false);
    const [hasValue, setHasValue] = useState(!!props.value || !!props.defaultValue);
    const shouldReduceMotion = useReducedMotionPreference();
    const generatedId = useId();
    const inputId = id || `input-${generatedId}`;
    const messageId = `${inputId}-message`;
    const errorId = `${inputId}-error`;
    const successId = `${inputId}-success`;
    const hintId = `${inputId}-hint`;
    const describedBy =
      [
        ariaDescribedBy,
        error ? errorId : success ? successId : hint ? hintId : undefined,
      ]
        .filter(Boolean)
        .join(' ') || undefined;
    useImperativeHandle(ref, () => inputRef.current as HTMLInputElement);

    // Update hasValue when props.value changes (for controlled components)
    useEffect(() => {
      if (props.value !== undefined) {
        setHasValue(!!props.value);
      }
    }, [props.value]);

    const isPassword = type === 'password';
    const inputType = isPassword && showPassword ? 'text' : type;

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setHasValue(e.target.value.length > 0);
      onChange?.(e);
    };

    const handleClear = () => {
      setHasValue(false);
      if (props.value === undefined && inputRef.current) {
        inputRef.current.value = '';
      }
      onClear?.();
    };

    const getIcon = () => {
      if (typeof icon === 'string') {
        switch (icon) {
          case 'user':
            return <UserIcon className="input__icon" />;
          case 'email':
            return <EnvelopeIcon className="input__icon" />;
          case 'phone':
            return <PhoneIcon className="input__icon" />;
          case 'search':
            return <MagnifyingGlassIcon className="input__icon" />;
          case 'password':
            return <LockClosedIcon className="input__icon" />;
          default:
            return null;
        }
      }
      return icon;
    };

    const hasError = !!error;
    const hasSuccess = !!success && !hasError;

    // Determine if we should show the floating label as placeholder or not
    const shouldShowFloatingLabel = labelVariant === 'floating' && label;
    const shouldShowFixedLabel = labelVariant === 'fixed' && label;

    // Calculate proper centering offset based on input size
    const getCenterOffset = () => {
      switch (size) {
        case 'sm':
          return -12; // 36px height - fine-tune for perfect centering
        case 'lg':
          return -14; // 52px height - fine-tune for perfect centering
        default:
          return -12; // 44px height (md) - fine-tune for perfect centering
      }
    };

    return (
      <div
        className={`input-group input-group--${variant} input-group--${size} input-group--${labelVariant} ${className}`}
      >
        {shouldShowFixedLabel && (
          <label className="input__label input__label--fixed" htmlFor={inputId}>
            {label}
          </label>
        )}

        <div
          className={`input__wrapper ${hasError ? 'input__wrapper--error' : ''} ${hasSuccess ? 'input__wrapper--success' : ''} ${isPassword ? 'input__wrapper--password' : ''}`}
        >
          {getIcon() && (
            <div className="input__icon-wrapper input__icon-wrapper--left" aria-hidden="true">
              {getIcon()}
            </div>
          )}

          {shouldShowFloatingLabel && (
            <motion.label
              className={`input__label input__label--floating ${isFocused || hasValue ? 'input__label--focused' : ''} ${hasError ? 'input__label--error' : ''}`}
              htmlFor={inputId}
              animate={{
                y: isFocused || hasValue ? (variant === 'outlined' ? -34 : -30) : getCenterOffset(),
                scale: isFocused || hasValue ? 0.85 : 1,
              }}
              transition={{ duration: 0.2, ease: 'easeOut' }}
            >
              {label}
            </motion.label>
          )}

          <input
            ref={inputRef}
            id={inputId}
            type={inputType}
            className={`input ${icon ? 'input--with-icon' : ''} ${isPassword ? 'input--with-password' : ''} ${clearable && hasValue ? 'input--with-clear' : ''}`}
            disabled={disabled || loading}
            onFocus={(event) => {
              setIsFocused(true);
              onFocus?.(event);
            }}
            onBlur={(event) => {
              setIsFocused(false);
              onBlur?.(event);
            }}
            onChange={handleInputChange}
            aria-describedby={describedBy}
            aria-invalid={ariaInvalid ?? (error ? true : undefined)}
            aria-busy={loading || undefined}
            placeholder={shouldShowFloatingLabel ? undefined : props.placeholder}
            {...props}
          />

          {loading && (
            <div className="input__icon-wrapper input__icon-wrapper--right">
              <motion.div
                className="input__spinner"
                role="status"
                aria-label="Loading"
                animate={{ rotate: shouldReduceMotion ? 0 : 360 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 1,
                  repeat: shouldReduceMotion ? 0 : Infinity,
                  ease: 'linear',
                }}
              />
            </div>
          )}

          {clearable && hasValue && !loading && (
            <motion.button
              className="input__clear"
              onClick={handleClear}
              aria-label={`Clear ${label || 'input'}`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.1 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
              disabled={disabled || loading}
              type="button"
            >
              ×
            </motion.button>
          )}

          {isPassword && (
            <motion.button
              className="input__password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              aria-pressed={showPassword}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.1 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
              disabled={disabled || loading}
              type="button"
            >
              {showPassword ? (
                <EyeSlashIcon className="input__icon" />
              ) : (
                <EyeIcon className="input__icon" />
              )}
            </motion.button>
          )}

          {hasError && (
            <div className="input__icon-wrapper input__icon-wrapper--right" aria-hidden="true">
              <ExclamationCircleIcon className="input__icon input__icon--error" />
            </div>
          )}

          {hasSuccess && (
            <div className="input__icon-wrapper input__icon-wrapper--right" aria-hidden="true">
              <CheckCircleIcon className="input__icon input__icon--success" />
            </div>
          )}
        </div>

        <AnimatePresence>
          {(error || success || hint) && (
            <motion.div
              className="input__message"
              id={messageId}
              initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? { opacity: 0, y: 0 } : { opacity: 0, y: -10 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
            >
              {error && (
                <span className="input__error" id={errorId} role="alert">
                  {error}
                </span>
              )}
              {success && !error && (
                <span className="input__success" id={successId} role="status">
                  {success}
                </span>
              )}
              {hint && !error && !success && (
                <span className="input__hint" id={hintId}>
                  {hint}
                </span>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
