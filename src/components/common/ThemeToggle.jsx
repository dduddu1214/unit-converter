import React, { useState, useEffect } from 'react';
import { Sun, Moon, Monitor } from 'lucide-react';
import Button from '../ui/Button';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { STORAGE_KEYS, THEMES } from '../../utils/constants';

/**
 * 테마 토글 컴포넌트
 */
const ThemeToggle = ({ className = '' }) => {
  const [theme, setTheme] = useLocalStorage(STORAGE_KEYS.THEME, THEMES.LIGHT);
  const [isOpen, setIsOpen] = useState(false);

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

  // 테마 변경 핸들러
  const handleThemeChange = (newTheme) => {
    setTheme(newTheme);
    applyTheme(newTheme);
    setIsOpen(false);
  };

  // 초기 테마 적용 및 시스템 테마 변경 감지
  useEffect(() => {
    applyTheme(theme);

    if (theme === THEMES.SYSTEM) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      
      const handleSystemThemeChange = () => {
        applyTheme(THEMES.SYSTEM);
      };

      mediaQuery.addEventListener('change', handleSystemThemeChange);
      return () => mediaQuery.removeEventListener('change', handleSystemThemeChange);
    }
  }, [theme]);

  // 클릭 외부 감지
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isOpen && !event.target.closest('.theme-toggle-container')) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  // 테마 옵션
  const themeOptions = [
    {
      value: THEMES.LIGHT,
      icon: Sun,
      label: '라이트 모드',
      description: '밝은 테마'
    },
    {
      value: THEMES.DARK,
      icon: Moon,
      label: '다크 모드',
      description: '어두운 테마'
    },
    {
      value: THEMES.SYSTEM,
      icon: Monitor,
      label: '시스템 모드',
      description: '시스템 설정 따름'
    }
  ];

  // 현재 테마 옵션 찾기
  const currentTheme = themeOptions.find(option => option.value === theme);
  const CurrentIcon = currentTheme?.icon || Sun;

  return (
    <div className={`relative theme-toggle-container ${className}`}>
      {/* 드롭다운 토글 버튼 */}
      <Button
        variant="ghost"
        size="small"
        className="p-2"
        onClick={() => setIsOpen(!isOpen)}
        title={currentTheme?.label || '테마 변경'}
      >
        <CurrentIcon className="w-5 h-5" />
      </Button>

      {/* 드롭다운 메뉴 */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50">
          {themeOptions.map((option) => {
            const Icon = option.icon;
            const isActive = theme === option.value;
            
            return (
              <button
                key={option.value}
                onClick={() => handleThemeChange(option.value)}
                className={`
                  w-full flex items-center space-x-3 px-4 py-2 text-left
                  hover:bg-gray-50 transition-colors duration-200
                  ${isActive ? 'bg-blue-50 text-blue-700' : 'text-gray-700'}
                `}
              >
                <Icon className="w-4 h-4" />
                <div>
                  <div className="font-medium">{option.label}</div>
                  <div className="text-xs opacity-75">{option.description}</div>
                </div>
                {isActive && (
                  <div className="ml-auto w-2 h-2 bg-blue-600 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ThemeToggle;