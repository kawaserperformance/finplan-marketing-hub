
import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark' | 'system';

interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<Theme>(() => {
    // استرجاع الثيم من التخزين المحلي أو استخدام الافتراضي
    const storedTheme = localStorage.getItem('vite-ui-theme');
    return (storedTheme as Theme) || 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    
    // إزالة الأصناف السابقة
    root.classList.remove('light', 'dark');

    // تطبيق الثيم الجديد
    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(theme);
    }

    // تخزين الثيم المحدد (استخدام نفس مفتاح التخزين الذي كان موجوداً)
    localStorage.setItem('vite-ui-theme', theme);
  }, [theme]);

  // الاستماع إلى تغييرات في نظام التشغيل
  useEffect(() => {
    if (theme === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      
      const handleChange = () => {
        const root = window.document.documentElement;
        root.classList.remove('light', 'dark');
        root.classList.add(mediaQuery.matches ? 'dark' : 'light');
      };

      // تطبيق عند التحميل
      handleChange();
      
      // الاستماع إلى التغييرات
      mediaQuery.addEventListener('change', handleChange);
      
      return () => {
        mediaQuery.removeEventListener('change', handleChange);
      };
    }
  }, [theme]);

  const value = { theme, setTheme };

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
