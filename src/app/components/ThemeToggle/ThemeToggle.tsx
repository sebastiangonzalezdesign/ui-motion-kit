import { useState, useEffect } from 'react';
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';
import { useReducedMotionPreference } from '../../../utils/motion';
import './ThemeToggle.scss';

const ThemeToggle = () => {
  const [theme, setTheme] = useState('dark');
  const shouldReduceMotion = useReducedMotionPreference();

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(savedTheme);
    document.documentElement.setAttribute('data-theme', savedTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
  };

  return (
    <motion.button
      className="theme-toggle"
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
      aria-pressed={theme === 'dark'}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.1 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
    >
      <motion.div
        key={theme}
        initial={shouldReduceMotion ? false : { rotate: -90, opacity: 0 }}
        animate={{ rotate: 0, opacity: 1 }}
        exit={shouldReduceMotion ? { opacity: 0 } : { rotate: 90, opacity: 0 }}
        transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
      >
        {theme === 'light' ? (
          <MoonIcon className="theme-icon" />
        ) : (
          <SunIcon className="theme-icon" />
        )}
      </motion.div>
    </motion.button>
  );
};

export default ThemeToggle;
