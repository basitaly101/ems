import React from 'react';
import { useTheme } from '../../context/ThemeContext';
import './styles/ThemeToggle.css';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button 
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      <div className="theme-toggle-track">
        <div className={`theme-toggle-thumb ${theme}`}>
          <span className="sun-icon">☀️</span>
          <span className="moon-icon">🌙</span>
        </div>
      </div>
      <span className="theme-label hide-on-mobile">
        {theme === 'light' ? 'Light' : 'Dark'} Mode
      </span>
    </button>
  );
};

export default ThemeToggle;