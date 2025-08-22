import { useState, useCallback, useEffect } from 'react';
import { CATEGORIES } from '../data/categories';
import { getUnitKeys } from '../data/units';
import { convertUnits, formatNumber, validateInput } from '../utils/converter';

/**
 * 단위 변환 로직을 관리하는 커스텀 훅
 */
export const useConverter = () => {
  const [category, setCategory] = useState(CATEGORIES.LENGTH);
  const [fromUnit, setFromUnit] = useState('METER');
  const [toUnit, setToUnit] = useState('CENTIMETER');
  const [inputValue, setInputValue] = useState('');
  const [result, setResult] = useState('');
  const [error, setError] = useState('');

  // 카테고리 변경 시 기본 단위 설정
  useEffect(() => {
    const unitKeys = getUnitKeys(category);
    if (unitKeys.length > 0) {
      setFromUnit(unitKeys[0]);
      setToUnit(unitKeys[1] || unitKeys[0]);
    }
    setInputValue('');
    setResult('');
    setError('');
  }, [category]);

  // 변환 실행 함수
  const performConversion = useCallback((value) => {
    if (!value || value.trim() === '') {
      setResult('');
      setError('');
      return;
    }

    const validation = validateInput(value);
    if (!validation.isValid) {
      setError(validation.message);
      setResult('');
      return;
    }

    try {
      const convertedValue = convertUnits(
        validation.value,
        fromUnit,
        toUnit,
        category
      );
      
      const formattedResult = formatNumber(convertedValue);
      setResult(formattedResult);
      setError('');
    } catch (err) {
      setError('변환 중 오류가 발생했습니다');
      setResult('');
    }
  }, [category, fromUnit, toUnit]);

  // 입력값 변경 처리
  const handleInputChange = useCallback((value) => {
    setInputValue(value);
    performConversion(value);
  }, [performConversion]);

  // 단위 교체 함수
  const swapUnits = useCallback(() => {
    const newFromUnit = toUnit;
    const newToUnit = fromUnit;
    
    setFromUnit(newFromUnit);
    setToUnit(newToUnit);
    
    // 결과값을 입력값으로 설정 (값이 있는 경우)
    if (result && inputValue && !error) {
      const newInputValue = result.toString();
      setInputValue(newInputValue);
      
      // 새로운 단위로 변환 수행
      setTimeout(() => {
        performConversion(newInputValue);
      }, 50);
    }
  }, [fromUnit, toUnit, result, inputValue, error, performConversion]);

  // 카테고리 변경 함수
  const handleCategoryChange = useCallback((newCategory) => {
    setCategory(newCategory);
  }, []);

  // From 단위 변경 함수
  const handleFromUnitChange = useCallback((newUnit) => {
    setFromUnit(newUnit);
    if (inputValue) {
      performConversion(inputValue);
    }
  }, [inputValue, performConversion]);

  // To 단위 변경 함수
  const handleToUnitChange = useCallback((newUnit) => {
    setToUnit(newUnit);
    if (inputValue) {
      performConversion(inputValue);
    }
  }, [inputValue, performConversion]);

  // 초기화 함수
  const reset = useCallback(() => {
    setInputValue('');
    setResult('');
    setError('');
  }, []);

  return {
    // 상태
    category,
    fromUnit,
    toUnit,
    inputValue,
    result,
    error,
    
    // 액션
    handleCategoryChange,
    handleFromUnitChange,
    handleToUnitChange,
    handleInputChange,
    swapUnits,
    reset,
    
    // 유틸리티
    hasResult: !!result,
    hasError: !!error,
    isValid: !error && inputValue.trim() !== ''
  };
};