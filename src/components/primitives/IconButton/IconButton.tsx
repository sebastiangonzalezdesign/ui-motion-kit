import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotionPreference } from '../../../utils/motion';
import './IconButton.scss';

interface IconButtonBaseProps {
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'default' | 'ghost' | 'outline';
  disabled?: boolean;
  className?: string;
  style?: React.CSSProperties;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-describedby'?: string;
}

export type IconButtonProps = IconButtonBaseProps &
  (
    | { 'aria-label': string; 'aria-labelledby'?: never }
    | { 'aria-label'?: never; 'aria-labelledby': string }
  );

const IconButton: React.FC<IconButtonProps> = ({
  icon: Icon,
  onClick,
  size = 'md',
  variant = 'default',
  disabled = false,
  className = '',
  style,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
}) => {
  const shouldReduceMotion = useReducedMotionPreference();
  const iconSize = {
    sm: '1rem',
    md: '1.25rem',
    lg: '1.5rem',
  };

  return (
    <motion.button
      type="button"
      className={`icon-button icon-button--${variant} icon-button--${size} ${className}`}
      onClick={onClick}
      disabled={disabled}
      style={style}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabelledBy}
      aria-describedby={ariaDescribedBy}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.1 }}
    >
      <span aria-hidden="true">
        <Icon
          className="icon-button__icon"
          style={{ width: iconSize[size], height: iconSize[size] }}
        />
      </span>
    </motion.button>
  );
};

export default IconButton;
