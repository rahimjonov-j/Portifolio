import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { translations } from '../data/translations';

const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(true);
  const { language } = useLanguage();
  const t = translations[language];

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
      setIsDark(false);
      document.documentElement.setAttribute('data-theme', 'light');
    } else {
      setIsDark(true);
      document.documentElement.removeAttribute('data-theme');
    }
  }, []);

  const toggleTheme = () => {
    if (isDark) {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
      setIsDark(false);
    } else {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'dark');
      setIsDark(true);
    }
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label={t.ui.toggleTheme}
      className="flex items-center  justify-center ml-5 focus:outline-none"
    >
      <div
        className="w-12 h-6 rounded-full flex items-center px-1 transition-colors duration-300 border"
        style={{
          background: 'var(--glass-bg)',
          borderColor: 'var(--glass-border)',
          justifyContent: isDark ? 'flex-start' : 'flex-end'
        }}
      >
        <motion.div
          layout
          transition={{ type: "spring", stiffness: 700, damping: 30 }}
          className="w-5 h-5 rounded-full flex items-center justify-center shadow-md"
          style={{ background: 'var(--text-color)' }}
        >
          {isDark ? (
            <Moon size={12} className='text-white ' />
          ) : (
            <Sun size={12} className="text-amber-500" />
          )}
        </motion.div>
      </div>
    </button>
  );
};

export default ThemeToggle;
