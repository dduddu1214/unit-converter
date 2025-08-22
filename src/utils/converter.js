import { UNITS } from '../data/units';
import { CATEGORIES } from '../data/categories';

/**
 * 단위 변환을 수행하는 메인 함수
 * @param {number} value - 변환할 값
 * @param {string} fromUnit - 원본 단위
 * @param {string} toUnit - 목표 단위
 * @param {string} category - 단위 카테고리
 * @returns {number} 변환된 값
 */
export const convertUnits = (value, fromUnit, toUnit, category) => {
  if (!value || isNaN(value) || !fromUnit || !toUnit || !category) {
    return 0;
  }

  // 같은 단위면 그대로 반환
  if (fromUnit === toUnit) {
    return value;
  }

  const units = UNITS[category];
  if (!units || !units[fromUnit] || !units[toUnit]) {
    return 0;
  }

  // 온도는 특별한 변환 로직 사용
  if (category === CATEGORIES.TEMPERATURE) {
    return convertTemperature(value, fromUnit, toUnit);
  }

  // 일반 단위 변환: 기준 단위를 거쳐서 변환
  const fromUnitInfo = units[fromUnit];
  const toUnitInfo = units[toUnit];

  // 1. 입력값을 기준 단위로 변환
  const baseValue = value * fromUnitInfo.factor;
  
  // 2. 기준 단위에서 목표 단위로 변환
  const result = baseValue / toUnitInfo.factor;

  return result;
};

/**
 * 온도 변환 전용 함수
 */
const convertTemperature = (value, fromUnit, toUnit) => {
  let celsius;

  // 입력값을 섭씨로 변환
  switch (fromUnit) {
    case 'CELSIUS':
      celsius = value;
      break;
    case 'FAHRENHEIT':
      celsius = (value - 32) * 5/9;
      break;
    case 'KELVIN':
      celsius = value - 273.15;
      break;
    default:
      return 0;
  }

  // 섭씨에서 목표 단위로 변환
  switch (toUnit) {
    case 'CELSIUS':
      return celsius;
    case 'FAHRENHEIT':
      return celsius * 9/5 + 32;
    case 'KELVIN':
      return celsius + 273.15;
    default:
      return 0;
  }
};

/**
 * 숫자를 적절한 자릿수로 포맷팅
 */
export const formatNumber = (num, decimalPlaces = 6) => {
  if (num === 0) return '0';
  
  const absNum = Math.abs(num);
  
  // 매우 큰 수나 작은 수는 과학적 표기법 사용
  if (absNum >= 1e15 || (absNum < 1e-6 && absNum > 0)) {
    return num.toExponential(3);
  }
  
  // 정수인 경우
  if (Number.isInteger(num)) {
    return num.toString();
  }
  
  // 소수점 자릿수 조정
  let formatted = num.toFixed(decimalPlaces);
  
  // 불필요한 끝자리 0 제거
  formatted = formatted.replace(/\.?0+$/, '');
  
  return formatted;
};

/**
 * 입력값 유효성 검사
 */
export const validateInput = (input) => {
  if (!input || input.trim() === '') {
    return { isValid: false, message: '값을 입력해주세요' };
  }
  
  const num = parseFloat(input);
  if (isNaN(num)) {
    return { isValid: false, message: '올바른 숫자를 입력해주세요' };
  }
  
  if (!isFinite(num)) {
    return { isValid: false, message: '유한한 숫자를 입력해주세요' };
  }
  
  return { isValid: true, value: num };
};

/**
 * 단위 변환 기록을 위한 객체 생성
 */
export const createConversionRecord = (value, fromUnit, toUnit, result, category) => {
  return {
    id: Date.now().toString(),
    timestamp: new Date(),
    category,
    input: {
      value,
      unit: fromUnit
    },
    output: {
      value: result,
      unit: toUnit
    }
  };
};