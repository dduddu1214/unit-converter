// 로컬스토리지 키 상수
export const STORAGE_KEYS = {
    FAVORITES: 'unit-converter-favorites',
    HISTORY: 'unit-converter-history',
    SETTINGS: 'unit-converter-settings',
    THEME: 'unit-converter-theme'
  };
  
  // 기본 설정값
  export const DEFAULT_SETTINGS = {
    decimalPlaces: 6,
    maxHistoryItems: 50,
    showAnimations: true,
    autoSave: true
  };
  
  // 테마 옵션
  export const THEMES = {
    LIGHT: 'light',
    DARK: 'dark',
    SYSTEM: 'system'
  };
  
  // 애니메이션 duration (ms)
  export const ANIMATION_DURATION = {
    FAST: 150,
    NORMAL: 300,
    SLOW: 500
  };
  
  // 숫자 포맷 옵션
  export const NUMBER_FORMAT = {
    MAX_DECIMAL_PLACES: 10,
    MIN_DECIMAL_PLACES: 0,
    SCIENTIFIC_NOTATION_THRESHOLD: 1e15
  };
  
  // 에러 메시지
  export const ERROR_MESSAGES = {
    INVALID_INPUT: '올바른 숫자를 입력해주세요',
    EMPTY_INPUT: '값을 입력해주세요',
    INFINITE_VALUE: '유한한 숫자를 입력해주세요',
    CONVERSION_ERROR: '변환 중 오류가 발생했습니다',
    UNIT_NOT_FOUND: '선택한 단위를 찾을 수 없습니다'
  };