import { useState, useEffect } from 'react';

/**
 * 로컬스토리지와 동기화되는 상태 관리 훅
 * @param {string} key - 로컬스토리지 키
 * @param {any} initialValue - 초기값
 * @returns {[any, function]} 상태값과 setter 함수
 */
export const useLocalStorage = (key, initialValue) => {
  // 로컬스토리지에서 초기값 읽기
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  // 값 업데이트 함수
  const setValue = (value) => {
    try {
      // 함수가 전달된 경우 현재 값으로 호출
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      
      setStoredValue(valueToStore);
      
      // 로컬스토리지에 저장
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue];
};