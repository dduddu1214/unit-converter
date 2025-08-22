import { useEffect } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS, THEMES } from '../utils/constants';

/**
 * 테마 관리를 위한 커스텀 훅
 */
export const useTheme = () => {
  const [theme, setTheme] = useLocalStorage(STORAGE_KEYS.THEME, THEMES.LIGHT);

  // 테마 적용 함수
  const applyTheme = (selectedTheme) => {
    const root = document.documentElement;
    root.classList.remove('light', 'dark');

    if (selectedTheme === THEMES.SYSTEM) {
      // 시스템 테마 감지
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches 
        ? 'dark' 
        : 'light';
      root.classList.add(systemTheme);
    } else {
      root.classList.add(selectedTheme);
    }
  };

  // 시스템 테마 변경 감지
  useEffect(() => {
    if (theme === THEMES.SYSTEM) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      
      const handleSystemThemeChange = () => {
        applyTheme(THEMES.SYSTEM);
      };

      mediaQuery.addEventListener('change', handleSystemThemeChange);
      return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
    }
  }, [theme]);

  // 초기 테마 적용
  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  // 테마 변경 함수
  const changeTheme = (newTheme) => {
    setTheme(newTheme);
    applyTheme(newTheme);
  };

  // 현재 적용된 실제 테마 계산
  const getCurrentTheme = () => {
    if (theme === THEMES.SYSTEM) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches 
        ? THEMES.DARK 
        : THEMES.LIGHT;
    }
    return theme;
  };

  return {
    theme,
    changeTheme,
    getCurrentTheme,
    isDark: getCurrentTheme() === THEMES.DARK,
    isLight: getCurrentTheme() === THEMES.LIGHT,
    isSystem: theme === THEMES.SYSTEM
  };
};