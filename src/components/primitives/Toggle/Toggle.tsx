import { forwardRef, useId, useState } from 'react';
import type { MouseEvent } from 'react';
import {
  CheckIcon,
  XMarkIcon,
  SunIcon,
  MoonIcon,
  BellIcon,
  BellSlashIcon,
  EyeIcon,
  EyeSlashIcon,
  WifiIcon,
  SignalSlashIcon,
} from '@heroicons/react/24/outline';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import type { HTMLMotionProps } from 'framer-motion';
import './Toggle.scss';

export interface ToggleProps
  extends Omit<
    HTMLMotionProps<'button'>,
    'children' | 'onChange' | 'onToggle' | 'ref' | 'size'
  > {
  initialState?: boolean;
  checked?: boolean;
  defaultChecked?: boolean;
  onChange?: (state: boolean) => void;
  onToggle?: (state: boolean) => void;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'pill' | 'square';
  iconType?: 'check' | 'theme' | 'notification' | 'visibility' | 'wifi';
  disabled?: boolean;
  loading?: boolean;
  label?: string;
  description?: string;
}

const Toggle = forwardRef<HTMLButtonElement, ToggleProps>(
  (
    {
      initialState = false,
      checked,
      defaultChecked,
      onChange,
      onToggle,
      size = 'md',
      variant = 'default',
      iconType = 'check',
      disabled = false,
      loading = false,
      label,
      description,
      id,
      className = '',
      onClick,
      type = 'button',
      'aria-labelledby': ariaLabelledBy,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref
  ) => {
    const generatedId = useId();
    const toggleId = id || `toggle-${generatedId}`;
    const labelId = `${toggleId}-label`;
    const descriptionId = `${toggleId}-description`;
    const [uncontrolledChecked, setUncontrolledChecked] = useState(
      defaultChecked ?? initialState
    );
    const isControlled = checked !== undefined;
    const isOn = checked ?? uncontrolledChecked;
    const shouldReduceMotion = useReducedMotion() ?? false;
    const labelledBy =
      [ariaLabelledBy, label ? labelId : undefined].filter(Boolean).join(' ') || undefined;
    const describedBy =
      [ariaDescribedBy, description ? descriptionId : undefined].filter(Boolean).join(' ') ||
      undefined;

    const handleToggle = (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);

      if (disabled || loading || event.defaultPrevented) return;

      const newState = !isOn;
      if (!isControlled) {
        setUncontrolledChecked(newState);
      }

      onChange?.(newState);
      onToggle?.(newState);
    };

    const getIcons = () => {
      switch (iconType) {
        case 'theme':
          return {
            on: <SunIcon className="toggle-icon" />,
            off: <MoonIcon className="toggle-icon" />,
          };
        case 'notification':
          return {
            on: <BellIcon className="toggle-icon" />,
            off: <BellSlashIcon className="toggle-icon" />,
          };
        case 'visibility':
          return {
            on: <EyeIcon className="toggle-icon" />,
            off: <EyeSlashIcon className="toggle-icon" />,
          };
        case 'wifi':
          return {
            on: <WifiIcon className="toggle-icon" />,
            off: <SignalSlashIcon className="toggle-icon" />,
          };
        default:
          return {
            on: <CheckIcon className="toggle-icon" />,
            off: <XMarkIcon className="toggle-icon" />,
          };
      }
    };

    const icons = getIcons();

    const toggleContent = (
      <motion.button
        {...props}
        ref={ref}
        id={toggleId}
        type={type}
        role="switch"
        aria-checked={isOn}
        aria-labelledby={labelledBy}
        aria-describedby={describedBy}
        aria-busy={loading || undefined}
        className={`toggle toggle--${size} toggle--${variant} ${isOn ? 'toggle--on' : 'toggle--off'} ${disabled ? 'toggle--disabled' : ''} ${loading ? 'toggle--loading' : ''} ${className}`}
        onClick={handleToggle}
        whileTap={!disabled && !loading && !shouldReduceMotion ? { scale: 0.95 } : {}}
        transition={{ duration: shouldReduceMotion ? 0 : 0.1 }}
        disabled={disabled || loading}
      >
        <motion.div
          className="toggle__track"
          animate={{
            backgroundColor: isOn ? 'var(--primary)' : 'var(--background-tertiary)',
          }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.3, ease: 'easeInOut' }}
        >
          <motion.div
            className="toggle__thumb"
            animate={{
              x: isOn ? 'var(--thumb-translate)' : 0,
            }}
            transition={
              shouldReduceMotion
                ? { duration: 0 }
                : {
                    type: 'spring',
                    stiffness: 400,
                    damping: 25,
                    mass: 0.8,
                  }
            }
          >
            {loading ? (
              <motion.div
                className="toggle__spinner"
                animate={{ rotate: shouldReduceMotion ? 0 : 360 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 1,
                  repeat: shouldReduceMotion ? 0 : Infinity,
                  ease: 'linear',
                }}
              />
            ) : (
              <AnimatePresence mode="wait">
                <motion.div
                  key={isOn ? 'on' : 'off'}
                  initial={shouldReduceMotion ? false : { scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={shouldReduceMotion ? undefined : { scale: 0, rotate: 90 }}
                  transition={{ duration: shouldReduceMotion ? 0 : 0.2, ease: 'easeInOut' }}
                  className="toggle__icon-container"
                >
                  {isOn ? icons.on : icons.off}
                </motion.div>
              </AnimatePresence>
            )}
          </motion.div>
        </motion.div>
      </motion.button>
    );

    if (label || description) {
      return (
        <div className="toggle-group">
          <div className="toggle-group__content">
            {label && (
              <label className="toggle-group__label" id={labelId} htmlFor={toggleId}>
                {label}
              </label>
            )}
            {description && (
              <span className="toggle-group__description" id={descriptionId}>
                {description}
              </span>
            )}
          </div>
          {toggleContent}
        </div>
      );
    }

    return toggleContent;
  }
);

Toggle.displayName = 'Toggle';

export default Toggle;
