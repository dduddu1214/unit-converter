import { CATEGORIES } from './categories';

// 각 카테고리별 단위 정의 (기준 단위 기반)
export const UNITS = {
  [CATEGORIES.LENGTH]: {
    METER: { name: '미터', symbol: 'm', factor: 1 },
    CENTIMETER: { name: '센티미터', symbol: 'cm', factor: 0.01 },
    MILLIMETER: { name: '밀리미터', symbol: 'mm', factor: 0.001 },
    KILOMETER: { name: '킬로미터', symbol: 'km', factor: 1000 },
    INCH: { name: '인치', symbol: 'in', factor: 0.0254 },
    FOOT: { name: '피트', symbol: 'ft', factor: 0.3048 },
    YARD: { name: '야드', symbol: 'yd', factor: 0.9144 },
    MILE: { name: '마일', symbol: 'mi', factor: 1609.34 }
  },
  
  [CATEGORIES.WEIGHT]: {
    GRAM: { name: '그램', symbol: 'g', factor: 1 },
    KILOGRAM: { name: '킬로그램', symbol: 'kg', factor: 1000 },
    MILLIGRAM: { name: '밀리그램', symbol: 'mg', factor: 0.001 },
    POUND: { name: '파운드', symbol: 'lb', factor: 453.592 },
    OUNCE: { name: '온스', symbol: 'oz', factor: 28.3495 },
    TON: { name: '톤', symbol: 't', factor: 1000000 }
  },
  
  [CATEGORIES.TEMPERATURE]: {
    CELSIUS: { name: '섭씨', symbol: '°C', factor: 1, offset: 0 },
    FAHRENHEIT: { name: '화씨', symbol: '°F', factor: 1.8, offset: 32 },
    KELVIN: { name: '켈빈', symbol: 'K', factor: 1, offset: 273.15 }
  },
  
  [CATEGORIES.AREA]: {
    SQUARE_METER: { name: '제곱미터', symbol: 'm²', factor: 1 },
    SQUARE_CENTIMETER: { name: '제곱센티미터', symbol: 'cm²', factor: 0.0001 },
    SQUARE_KILOMETER: { name: '제곱킬로미터', symbol: 'km²', factor: 1000000 },
    SQUARE_INCH: { name: '제곱인치', symbol: 'in²', factor: 0.00064516 },
    SQUARE_FOOT: { name: '제곱피트', symbol: 'ft²', factor: 0.092903 },
    PYEONG: { name: '평', symbol: '평', factor: 3.305785 },
    ACRE: { name: '에이커', symbol: 'ac', factor: 4046.86 }
  },
  
  [CATEGORIES.VOLUME]: {
    LITER: { name: '리터', symbol: 'L', factor: 1 },
    MILLILITER: { name: '밀리리터', symbol: 'mL', factor: 0.001 },
    GALLON_US: { name: '갤런(미국)', symbol: 'gal', factor: 3.78541 },
    QUART: { name: '쿼트', symbol: 'qt', factor: 0.946353 },
    PINT: { name: '파인트', symbol: 'pt', factor: 0.473176 },
    CUP: { name: '컵', symbol: 'cup', factor: 0.236588 },
    FLUID_OUNCE: { name: '플루이드 온스', symbol: 'fl oz', factor: 0.0295735 }
  },
  
  [CATEGORIES.TIME]: {
    SECOND: { name: '초', symbol: 's', factor: 1 },
    MINUTE: { name: '분', symbol: 'min', factor: 60 },
    HOUR: { name: '시간', symbol: 'h', factor: 3600 },
    DAY: { name: '일', symbol: 'd', factor: 86400 },
    WEEK: { name: '주', symbol: 'w', factor: 604800 },
    MONTH: { name: '월', symbol: 'mo', factor: 2629746 },
    YEAR: { name: '년', symbol: 'y', factor: 31556952 }
  },
  
  [CATEGORIES.SPEED]: {
    METER_PER_SECOND: { name: '미터/초', symbol: 'm/s', factor: 1 },
    KILOMETER_PER_HOUR: { name: '킬로미터/시', symbol: 'km/h', factor: 0.277778 },
    MILE_PER_HOUR: { name: '마일/시', symbol: 'mph', factor: 0.44704 },
    FOOT_PER_SECOND: { name: '피트/초', symbol: 'ft/s', factor: 0.3048 },
    KNOT: { name: '노트', symbol: 'kt', factor: 0.514444 }
  }
};

// 단위 키를 배열로 반환하는 헬퍼 함수
export const getUnitKeys = (category) => {
  return Object.keys(UNITS[category] || {});
};

// 단위 정보를 가져오는 헬퍼 함수
export const getUnitInfo = (category, unitKey) => {
  return UNITS[category]?.[unitKey] || null;
};