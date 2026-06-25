// src/components/ThemeToggle.jsx
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

/**
 * Simple dark‑mode toggle.
 * Stores the preference in localStorage and toggles the "dark" class on <html>.
 */
const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('theme');
      return stored ? stored === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggle = () => setIsDark((prev) => !prev);

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={toggle}
      className="fixed top-4 right-4 bg-white/20 backdrop-blur-md text-white font-medium py-1 px-3 rounded-full"
    >
      {isDark ? '🌙 Dark' : '☀️ Light'}
    </motion.button>
  );
};

export default ThemeToggle;
