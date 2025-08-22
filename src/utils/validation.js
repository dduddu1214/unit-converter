/**
 * 입력값 검증 및 유효성 검사 유틸리티 함수들
 */

/**
 * 숫자 유효성 검사
 * @param {any} value - 검사할 값
 * @returns {object} 검증 결과 객체
 */
export const validateNumber = (value) => {
    // 빈 값 체크
    if (value === null || value === undefined || value === '') {
      return {
        isValid: false,
        message: '값을 입력해주세요',
        errorType: 'EMPTY'
      };
    }
  
    // 문자열인 경우 공백 제거
    const cleanValue = typeof value === 'string' ? value.trim() : value;
    
    // 숫자로 변환
    const numericValue = Number(cleanValue);
  
    // NaN 체크
    if (isNaN(numericValue)) {
      return {
        isValid: false,
        message: '올바른 숫자를 입력해주세요',
        errorType: 'INVALID_NUMBER'
      };
    }
  
    // 무한대 체크
    if (!isFinite(numericValue)) {
      return {
        isValid: false,
        message: '유한한 숫자를 입력해주세요',
        errorType: 'INFINITE'
      };
    }
  
    return {
      isValid: true,
      value: numericValue
    };
  };
  
  /**
   * 범위 유효성 검사
   * @param {number} value - 검사할 값
   * @param {number} min - 최소값
   * @param {number} max - 최대값
   * @returns {object} 검증 결과 객체
   */
  export const validateRange = (value, min = -Infinity, max = Infinity) => {
    const numberValidation = validateNumber(value);
    if (!numberValidation.isValid) {
      return numberValidation;
    }
  
    const numValue = numberValidation.value;
  
    if (numValue < min) {
      return {
        isValid: false,
        message: `값은 ${min} 이상이어야 합니다`,
        errorType: 'BELOW_MIN'
      };
    }
  
    if (numValue > max) {
      return {
        isValid: false,
        message: `값은 ${max} 이하여야 합니다`,
        errorType: 'ABOVE_MAX'
      };
    }
  
    return {
      isValid: true,
      value: numValue
    };
  };
  
  /**
   * 양수 유효성 검사
   * @param {any} value - 검사할 값
   * @param {boolean} allowZero - 0 허용 여부 (기본값: true)
   * @returns {object} 검증 결과 객체
   */
  export const validatePositive = (value, allowZero = true) => {
    const numberValidation = validateNumber(value);
    if (!numberValidation.isValid) {
      return numberValidation;
    }
  
    const numValue = numberValidation.value;
    const minValue = allowZero ? 0 : Number.EPSILON;
  
    if (numValue < minValue) {
      return {
        isValid: false,
        message: allowZero ? '값은 0 이상이어야 합니다' : '값은 0보다 커야 합니다',
        errorType: 'NEGATIVE'
      };
    }
  
    return {
      isValid: true,
      value: numValue
    };
  };
  
  /**
   * 정수 유효성 검사
   * @param {any} value - 검사할 값
   * @returns {object} 검증 결과 객체
   */
  export const validateInteger = (value) => {
    const numberValidation = validateNumber(value);
    if (!numberValidation.isValid) {
      return numberValidation;
    }
  
    const numValue = numberValidation.value;
  
    if (!Number.isInteger(numValue)) {
      return {
        isValid: false,
        message: '정수를 입력해주세요',
        errorType: 'NOT_INTEGER'
      };
    }
  
    return {
      isValid: true,
      value: numValue
    };
  };
  
  /**
   * 소수점 자릿수 유효성 검사
   * @param {any} value - 검사할 값
   * @param {number} maxDecimals - 최대 소수점 자릿수
   * @returns {object} 검증 결과 객체
   */
  export const validateDecimalPlaces = (value, maxDecimals) => {
    const numberValidation = validateNumber(value);
    if (!numberValidation.isValid) {
      return numberValidation;
    }
  
    const valueStr = value.toString();
    const decimalIndex = valueStr.indexOf('.');
    
    if (decimalIndex !== -1) {
      const decimalPlaces = valueStr.length - decimalIndex - 1;
      if (decimalPlaces > maxDecimals) {
        return {
          isValid: false,
          message: `소수점 ${maxDecimals}자리까지만 입력 가능합니다`,
          errorType: 'TOO_MANY_DECIMALS'
        };
      }
    }
  
    return {
      isValid: true,
      value: numberValidation.value
    };
  };
  
  /**
   * 이메일 유효성 검사
   * @param {string} email - 이메일 주소
   * @returns {object} 검증 결과 객체
   */
  export const validateEmail = (email) => {
    if (!email || email.trim() === '') {
      return {
        isValid: false,
        message: '이메일을 입력해주세요',
        errorType: 'EMPTY'
      };
    }
  
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(email)) {
      return {
        isValid: false,
        message: '올바른 이메일 형식을 입력해주세요',
        errorType: 'INVALID_FORMAT'
      };
    }
  
    return {
      isValid: true,
      value: email.trim()
    };
  };
  
  /**
   * URL 유효성 검사
   * @param {string} url - URL
   * @returns {object} 검증 결과 객체
   */
  export const validateURL = (url) => {
    if (!url || url.trim() === '') {
      return {
        isValid: false,
        message: 'URL을 입력해주세요',
        errorType: 'EMPTY'
      };
    }
  
    try {
      new URL(url);
      return {
        isValid: true,
        value: url
      };
    } catch {
      return {
        isValid: false,
        message: '올바른 URL 형식을 입력해주세요',
        errorType: 'INVALID_FORMAT'
      };
    }
  };
  
  /**
   * 전화번호 유효성 검사 (한국)
   * @param {string} phoneNumber - 전화번호
   * @returns {object} 검증 결과 객체
   */
  export const validatePhoneNumber = (phoneNumber) => {
    if (!phoneNumber || phoneNumber.trim() === '') {
      return {
        isValid: false,
        message: '전화번호를 입력해주세요',
        errorType: 'EMPTY'
      };
    }
  
    // 숫자만 추출
    const cleaned = phoneNumber.replace(/\D/g, '');
    
    // 한국 전화번호 패턴
    const patterns = [
      /^010\d{8}$/, // 휴대폰: 010-xxxx-xxxx
      /^01[1|6|7|8|9]\d{7,8}$/, // 휴대폰: 011, 016, 017, 018, 019
      /^02\d{7,8}$/, // 서울: 02-xxx-xxxx 또는 02-xxxx-xxxx
      /^0[3-6]\d\d{7,8}$/, // 지역번호: 031, 032, 033, 041, 042, 043, 051, 052, 053, 054, 055, 061, 062, 063, 064
      /^070\d{8}$/, // 인터넷전화: 070-xxxx-xxxx
      /^1[5-9]\d{2}\d{4}$/ // 특수번호: 1588-xxxx 등
    ];
  
    const isValid = patterns.some(pattern => pattern.test(cleaned));
  
    if (!isValid) {
      return {
        isValid: false,
        message: '올바른 전화번호 형식을 입력해주세요',
        errorType: 'INVALID_FORMAT'
      };
    }
  
    return {
      isValid: true,
      value: cleaned
    };
  };
  
  /**
   * 문자열 길이 유효성 검사
   * @param {string} text - 검사할 문자열
   * @param {number} minLength - 최소 길이
   * @param {number} maxLength - 최대 길이
   * @returns {object} 검증 결과 객체
   */
  export const validateStringLength = (text, minLength = 0, maxLength = Infinity) => {
    if (text === null || text === undefined) {
      return {
        isValid: false,
        message: '텍스트를 입력해주세요',
        errorType: 'EMPTY'
      };
    }
  
    const length = text.length;
  
    if (length < minLength) {
      return {
        isValid: false,
        message: `최소 ${minLength}자 이상 입력해주세요`,
        errorType: 'TOO_SHORT'
      };
    }
  
    if (length > maxLength) {
      return {
        isValid: false,
        message: `최대 ${maxLength}자까지 입력 가능합니다`,
        errorType: 'TOO_LONG'
      };
    }
  
    return {
      isValid: true,
      value: text
    };
  };
  
  /**
   * 필수 필드 유효성 검사
   * @param {any} value - 검사할 값
   * @param {string} fieldName - 필드명
   * @returns {object} 검증 결과 객체
   */
  export const validateRequired = (value, fieldName = '필드') => {
    if (value === null || value === undefined || value === '' || 
        (typeof value === 'string' && value.trim() === '')) {
      return {
        isValid: false,
        message: `${fieldName}은(는) 필수 입력 항목입니다`,
        errorType: 'REQUIRED'
      };
    }
  
    return {
      isValid: true,
      value: value
    };
  };
  
  /**
   * 파일 유효성 검사
   * @param {File} file - 파일 객체
   * @param {object} options - 검증 옵션
   * @returns {object} 검증 결과 객체
   */
  export const validateFile = (file, options = {}) => {
    const {
      maxSize = 10 * 1024 * 1024, // 10MB
      allowedTypes = [],
      allowedExtensions = []
    } = options;
  
    if (!file) {
      return {
        isValid: false,
        message: '파일을 선택해주세요',
        errorType: 'NO_FILE'
      };
    }
  
    // 파일 크기 검사
    if (file.size > maxSize) {
      const maxSizeMB = Math.round(maxSize / (1024 * 1024));
      return {
        isValid: false,
        message: `파일 크기는 ${maxSizeMB}MB 이하여야 합니다`,
        errorType: 'FILE_TOO_LARGE'
      };
    }
  
    // 파일 타입 검사
    if (allowedTypes.length > 0 && !allowedTypes.includes(file.type)) {
      return {
        isValid: false,
        message: `허용되지 않는 파일 형식입니다. 허용 형식: ${allowedTypes.join(', ')}`,
        errorType: 'INVALID_FILE_TYPE'
      };
    }
  
    // 파일 확장자 검사
    if (allowedExtensions.length > 0) {
      const fileExtension = file.name.split('.').pop()?.toLowerCase();
      if (!allowedExtensions.includes(fileExtension)) {
        return {
          isValid: false,
          message: `허용되지 않는 파일 확장자입니다. 허용 확장자: ${allowedExtensions.join(', ')}`,
          errorType: 'INVALID_FILE_EXTENSION'
        };
      }
    }
  
    return {
      isValid: true,
      value: file
    };
  };
  
  /**
   * 날짜 유효성 검사
   * @param {any} date - 날짜 값
   * @param {object} options - 검증 옵션
   * @returns {object} 검증 결과 객체
   */
  export const validateDate = (date, options = {}) => {
    const {
      minDate,
      maxDate,
      allowFuture = true,
      allowPast = true
    } = options;
  
    if (!date) {
      return {
        isValid: false,
        message: '날짜를 입력해주세요',
        errorType: 'EMPTY'
      };
    }
  
    const dateObj = new Date(date);
  
    // 유효한 날짜인지 확인
    if (isNaN(dateObj.getTime())) {
      return {
        isValid: false,
        message: '올바른 날짜 형식을 입력해주세요',
        errorType: 'INVALID_DATE'
      };
    }
  
    const now = new Date();
  
    // 미래 날짜 허용 여부
    if (!allowFuture && dateObj > now) {
      return {
        isValid: false,
        message: '미래 날짜는 선택할 수 없습니다',
        errorType: 'FUTURE_DATE'
      };
    }
  
    // 과거 날짜 허용 여부
    if (!allowPast && dateObj < now) {
      return {
        isValid: false,
        message: '과거 날짜는 선택할 수 없습니다',
        errorType: 'PAST_DATE'
      };
    }
  
    // 최소 날짜 검사
    if (minDate && dateObj < new Date(minDate)) {
      return {
        isValid: false,
        message: `${new Date(minDate).toLocaleDateString()} 이후 날짜를 선택해주세요`,
        errorType: 'BEFORE_MIN_DATE'
      };
    }
  
    // 최대 날짜 검사
    if (maxDate && dateObj > new Date(maxDate)) {
      return {
        isValid: false,
        message: `${new Date(maxDate).toLocaleDateString()} 이전 날짜를 선택해주세요`,
        errorType: 'AFTER_MAX_DATE'
      };
    }
  
    return {
      isValid: true,
      value: dateObj
    };
  };
  
  /**
   * 복합 유효성 검사 실행
   * @param {any} value - 검사할 값
   * @param {array} validators - 검증 함수 배열
   * @returns {object} 검증 결과 객체
   */
  export const validateComposite = (value, validators) => {
    for (const validator of validators) {
      const result = validator(value);
      if (!result.isValid) {
        return result;
      }
    }
  
    return {
      isValid: true,
      value: value
    };
  };
  
  /**
   * 폼 전체 유효성 검사
   * @param {object} formData - 폼 데이터 객체
   * @param {object} rules - 검증 규칙 객체
   * @returns {object} 검증 결과 객체
   */
  export const validateForm = (formData, rules) => {
    const errors = {};
    let isValid = true;
  
    for (const [field, fieldRules] of Object.entries(rules)) {
      const value = formData[field];
      const result = validateComposite(value, fieldRules);
      
      if (!result.isValid) {
        errors[field] = result.message;
        isValid = false;
      }
    }
  
    return {
      isValid,
      errors,
      hasErrors: Object.keys(errors).length > 0
    };
  };
  
  /**
   * 단위 변환 특화 유효성 검사
   * @param {any} value - 검사할 값
   * @param {string} category - 단위 카테고리
   * @param {string} unit - 단위
   * @returns {object} 검증 결과 객체
   */
  export const validateUnitConversion = (value, category, unit) => {
    // 기본 숫자 검사
    const numberValidation = validateNumber(value);
    if (!numberValidation.isValid) {
      return numberValidation;
    }
  
    const numValue = numberValidation.value;
  
    // 카테고리별 특수 검증
    switch (category) {
      case 'temperature':
        // 절대영도 체크
        const absoluteZero = {
          'CELSIUS': -273.15,
          'FAHRENHEIT': -459.67,
          'KELVIN': 0
        };
        
        if (absoluteZero[unit] !== undefined && numValue < absoluteZero[unit]) {
          const unitSymbol = unit === 'CELSIUS' ? '°C' : unit === 'FAHRENHEIT' ? '°F' : 'K';
          return {
            isValid: false,
            message: `절대영도(${absoluteZero[unit]}${unitSymbol})보다 낮을 수 없습니다`,
            errorType: 'BELOW_ABSOLUTE_ZERO'
          };
        }
        break;
  
      case 'length':
      case 'weight':
      case 'area':
      case 'volume':
      case 'time':
        // 음수 불가
        if (numValue < 0) {
          return {
            isValid: false,
            message: '음수 값은 입력할 수 없습니다',
            errorType: 'NEGATIVE_VALUE'
          };
        }
        break;
  
      case 'speed':
        // 음수 및 광속 초과 체크
        if (numValue < 0) {
          return {
            isValid: false,
            message: '속도는 음수가 될 수 없습니다',
            errorType: 'NEGATIVE_SPEED'
          };
        }
        
        // 광속 체크 (약 1,080,000,000 km/h)
        if (unit === 'KILOMETER_PER_HOUR' && numValue > 1080000000) {
          return {
            isValid: false,
            message: '광속을 초과할 수 없습니다',
            errorType: 'EXCEEDS_LIGHT_SPEED'
          };
        }
        break;
    }
  
    return {
      isValid: true,
      value: numValue
    };
  };
  
  /**
   * 디바운스된 검증 함수 생성
   * @param {function} validator - 검증 함수
   * @param {number} delay - 지연 시간 (ms)
   * @returns {function} 디바운스된 검증 함수
   */
  export const createDebouncedValidator = (validator, delay = 300) => {
    let timeoutId;
    
    return (value, callback) => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        const result = validator(value);
        callback(result);
      }, delay);
    };
  };
  
  export default {
    validateNumber,
    validateRange,
    validatePositive,
    validateInteger,
    validateDecimalPlaces,
    validateEmail,
    validateURL,
    validatePhoneNumber,
    validateStringLength,
    validateRequired,
    validateFile,
    validateDate,
    validateComposite,
    validateForm,
    validateUnitConversion,
    createDebouncedValidator
  };