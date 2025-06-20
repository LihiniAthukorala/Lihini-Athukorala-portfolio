import React, { useState, useEffect } from 'react';
import { Loader2, Sparkles } from 'lucide-react';

interface PageTransitionProps {
  children: React.ReactNode;
  isVisible: boolean;
  delay?: number;
}

const PageTransition: React.FC<PageTransitionProps> = ({ 
  children, 
  isVisible, 
  delay = 0 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        setIsLoaded(true);
      }, delay);
      return () => clearTimeout(timer);
    }
  }, [isVisible, delay]);

  if (!isVisible) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <div className="text-center">
          <div className="relative">
            <Loader2 className="w-12 h-12 text-blue-400 animate-spin mx-auto mb-4" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 blur-xl"></div>
          </div>
          <p className="text-slate-400 text-lg">Loading amazing content...</p>
          <div className="flex items-center justify-center mt-4 space-x-2">
            <Sparkles className="w-5 h-5 text-purple-400 animate-pulse" />
            <span className="text-slate-500 text-sm">Powered by React & Tailwind</span>
            <Sparkles className="w-5 h-5 text-blue-400 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`page-transition ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
      {children}
    </div>
  );
};

export default PageTransition;
