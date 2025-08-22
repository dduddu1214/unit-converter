import { CATEGORIES } from './categories';

/**
 * 단위 변환 공식 및 특수 변환 로직을 관리하는 파일
 */

// 온도 변환 공식
export const temperatureConversions = {
  // 섭씨 기준 변환
  celsiusToFahrenheit: (celsius) => (celsius * 9/5) + 32,
  celsiusToKelvin: (celsius) => celsius + 273.15,
  
  // 화씨 기준 변환
  fahrenheitToCelsius: (fahrenheit) => (fahrenheit - 32) * 5/9,
  fahrenheitToKelvin: (fahrenheit) => ((fahrenheit - 32) * 5/9) + 273.15,
  
  // 켈빈 기준 변환
  kelvinToCelsius: (kelvin) => kelvin - 273.15,
  kelvinToFahrenheit: (kelvin) => ((kelvin - 273.15) * 9/5) + 32
};

// 복잡한 변환을 위한 특수 함수들
export const specialConversions = {
  // 시간 변환 (윤년 고려)
  yearsToDays: (years, includeLeapYear = true) => {
    if (!includeLeapYear) return years * 365;
    // 평균적으로 4년마다 윤년이므로 365.25일
    return years * 365.25;
  },
  
  // 월을 일로 변환 (평균)
  monthsToDays: (months) => months * 30.4375, // 365.25 / 12
  
  // 속도 변환에서 반올림 처리
  roundSpeed: (value, decimals = 2) => {
    return Math.round(value * Math.pow(10, decimals)) / Math.pow(10, decimals);
  }
};

// 변환 검증 규칙
export const conversionValidations = {
  [CATEGORIES.TEMPERATURE]: {
    absoluteZero: {
      CELSIUS: -273.15,
      FAHRENHEIT: -459.67,
      KELVIN: 0
    },
    validateInput: (value, unit) => {
      const absoluteZero = conversionValidations[CATEGORIES.TEMPERATURE].absoluteZero[unit];
      if (value < absoluteZero) {
        return {
          isValid: false,
          message: `절대 영도(${absoluteZero}${unit === 'CELSIUS' ? '°C' : unit === 'FAHRENHEIT' ? '°F' : 'K'})보다 낮을 수 없습니다`
        };
      }
      return { isValid: true };
    }
  },
  
  [CATEGORIES.LENGTH]: {
    validateInput: (value) => {
      if (value < 0) {
        return {
          isValid: false,
          message: '길이는 음수가 될 수 없습니다'
        };
      }
      return { isValid: true };
    }
  },
  
  [CATEGORIES.WEIGHT]: {
    validateInput: (value) => {
      if (value < 0) {
        return {
          isValid: false,
          message: '무게는 음수가 될 수 없습니다'
        };
      }
      return { isValid: true };
    }
  },
  
  [CATEGORIES.AREA]: {
    validateInput: (value) => {
      if (value < 0) {
        return {
          isValid: false,
          message: '면적은 음수가 될 수 없습니다'
        };
      }
      return { isValid: true };
    }
  },
  
  [CATEGORIES.VOLUME]: {
    validateInput: (value) => {
      if (value < 0) {
        return {
          isValid: false,
          message: '부피는 음수가 될 수 없습니다'
        };
      }
      return { isValid: true };
    }
  },
  
  [CATEGORIES.TIME]: {
    validateInput: (value) => {
      if (value < 0) {
        return {
          isValid: false,
          message: '시간은 음수가 될 수 없습니다'
        };
      }
      return { isValid: true };
    }
  },
  
  [CATEGORIES.SPEED]: {
    validateInput: (value) => {
      if (value < 0) {
        return {
          isValid: false,
          message: '속도는 음수가 될 수 없습니다'
        };
      }
      // 광속 체크 (대략 300,000 km/s = 1,080,000,000 km/h)
      if (value > 1080000000) {
        return {
          isValid: false,
          message: '광속을 초과할 수 없습니다'
        };
      }
      return { isValid: true };
    }
  }
};

// 변환 정밀도 설정
export const conversionPrecision = {
  [CATEGORIES.LENGTH]: {
    // 매우 작은 단위 변환 시 높은 정밀도
    highPrecision: ['MILLIMETER', 'INCH'],
    defaultDecimals: 6
  },
  
  [CATEGORIES.WEIGHT]: {
    highPrecision: ['MILLIGRAM', 'OUNCE'],
    defaultDecimals: 6
  },
  
  [CATEGORIES.TEMPERATURE]: {
    defaultDecimals: 2 // 온도는 소수점 2자리면 충분
  },
  
  [CATEGORIES.AREA]: {
    defaultDecimals: 6
  },
  
  [CATEGORIES.VOLUME]: {
    defaultDecimals: 6
  },
  
  [CATEGORIES.TIME]: {
    defaultDecimals: 3 // 시간은 밀리초까지
  },
  
  [CATEGORIES.SPEED]: {
    defaultDecimals: 2 // 속도는 소수점 2자리
  }
};

// 단위별 일반적인 사용 범위 (UI에서 경고나 힌트 제공용)
export const commonRanges = {
  [CATEGORIES.TEMPERATURE]: {
    CELSIUS: { min: -50, max: 50, description: '일반적인 기온 범위' },
    FAHRENHEIT: { min: -58, max: 122, description: '일반적인 기온 범위' },
    KELVIN: { min: 223, max: 323, description: '일반적인 기온 범위' }
  },
  
  [CATEGORIES.LENGTH]: {
    METER: { min: 0, max: 1000, description: '일반적인 거리' },
    KILOMETER: { min: 0, max: 10000, description: '도시간 거리' }
  },
  
  [CATEGORIES.WEIGHT]: {
    KILOGRAM: { min: 0, max: 200, description: '일반적인 무게' },
    GRAM: { min: 0, max: 5000, description: '작은 물건 무게' }
  }
};

export default {
  temperatureConversions,
  specialConversions,
  conversionValidations,
  conversionPrecision,
  commonRanges
};