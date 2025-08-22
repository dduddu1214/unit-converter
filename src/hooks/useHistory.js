import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import { STORAGE_KEYS, DEFAULT_SETTINGS } from '../utils/constants';
import { createConversionRecord } from '../utils/converter';

/**
 * 변환 기록을 관리하는 커스텀 훅
 */
export const useHistory = () => {
  const [history, setHistory] = useLocalStorage(STORAGE_KEYS.HISTORY, []);
  const [settings] = useLocalStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);

  // 새 기록 추가
  const addToHistory = useCallback((value, fromUnit, toUnit, result, category) => {
    const record = createConversionRecord(value, fromUnit, toUnit, result, category);
    
    setHistory(currentHistory => {
      const newHistory = [record, ...currentHistory];
      
      // 최대 저장 개수 제한
      const maxItems = settings.maxHistoryItems || DEFAULT_SETTINGS.maxHistoryItems;
      return newHistory.slice(0, maxItems);
    });
  }, [setHistory, settings.maxHistoryItems]);

  // 기록 삭제
  const removeFromHistory = useCallback((recordId) => {
    setHistory(currentHistory => 
      currentHistory.filter(record => record.id !== recordId)
    );
  }, [setHistory]);

  // 전체 기록 삭제
  const clearHistory = useCallback(() => {
    setHistory([]);
  }, [setHistory]);

  // 기록에서 변환 복원
  const restoreFromHistory = useCallback((record) => {
    return {
      category: record.category,
      fromUnit: record.input.unit,
      toUnit: record.output.unit,
      inputValue: record.input.value.toString()
    };
  }, []);

  // 최근 기록 가져오기
  const getRecentHistory = useCallback((limit = 10) => {
    return history.slice(0, limit);
  }, [history]);

  // 카테고리별 기록 필터링
  const getHistoryByCategory = useCallback((category) => {
    return history.filter(record => record.category === category);
  }, [history]);

  return {
    history,
    addToHistory,
    removeFromHistory,
    clearHistory,
    restoreFromHistory,
    getRecentHistory,
    getHistoryByCategory,
    hasHistory: history.length > 0
  };
};