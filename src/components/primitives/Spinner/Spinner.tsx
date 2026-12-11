import { motion, useReducedMotion } from 'framer-motion';
import './Spinner.scss';

export interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
}

const Spinner: React.FC<SpinnerProps> = ({ size = 'md' }) => {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      className={`spinner spinner-${size}`}
      role="status"
      aria-label="Loading"
      animate={{ rotate: shouldReduceMotion ? 0 : 360 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 1,
        repeat: shouldReduceMotion ? 0 : Infinity,
        ease: 'linear',
      }}
    >
      <div className="spinner-circle" />
    </motion.div>
  );
};

export default Spinner;
