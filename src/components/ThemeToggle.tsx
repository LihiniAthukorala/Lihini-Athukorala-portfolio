import React, { useState } from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  const [isRotating, setIsRotating] = useState(false);

  const handleToggle = () => {
    setIsRotating(true);
    toggleTheme();
    
    // Reset rotation state after animation
    setTimeout(() => {
      setIsRotating(false);
    }, 600);
  };

  return (
    <div className="relative">
      {/* Theme Toggle Button */}
      <button
        onClick={handleToggle}
        className={`group relative w-12 h-12 bg-slate-800 dark:bg-slate-200 rounded-xl border border-slate-700 dark:border-slate-300 flex items-center justify-center transition-all duration-500 ease-in-out hover:scale-110 hover:shadow-lg hover:shadow-blue-500/25 dark:hover:shadow-yellow-500/25 ${
          isRotating ? 'theme-toggle-rotating' : ''
        }`}
        aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
        disabled={isRotating}
      >
        {/* Sun Icon */}
        <Sun 
          className={`absolute w-5 h-5 text-yellow-500 transition-all duration-500 ease-in-out ${
            theme === 'light' 
              ? 'opacity-100 rotate-0 scale-100' 
              : 'opacity-0 -rotate-90 scale-75'
          }`}
        />
        
        {/* Moon Icon */}
        <Moon 
          className={`absolute w-5 h-5 text-blue-400 transition-all duration-500 ease-in-out ${
            theme === 'dark' 
              ? 'opacity-100 rotate-0 scale-100' 
              : 'opacity-0 rotate-90 scale-75'
          }`}
        />

        {/* Background Glow Effect */}
        <div className={`absolute inset-0 rounded-xl transition-all duration-500 ease-in-out ${
          theme === 'light' 
            ? 'bg-gradient-to-br from-yellow-400/20 to-orange-500/20' 
            : 'bg-gradient-to-br from-blue-400/20 to-purple-500/20'
        }`}></div>

        {/* Hover Effect */}
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

        {/* Loading State */}
        {isRotating && (
          <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 animate-pulse"></div>
        )}
      </button>

      {/* Theme Indicator Tooltip */}
      <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-xs px-2 py-1 rounded-md whitespace-nowrap">
          {theme === 'dark' ? 'Switch to Light' : 'Switch to Dark'}
        </div>
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-slate-900 dark:border-t-slate-100"></div>
      </div>
    </div>
  );
};

export default ThemeToggle;
