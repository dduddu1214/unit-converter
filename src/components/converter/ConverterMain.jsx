import React, { useEffect } from 'react';
import Card from '../ui/Card';
import CategorySelector from './CategorySelector';
import UnitSelector from './UnitSelector';
import InputField from './InputField';
import ResultDisplay from './ResultDisplay';
import SwapButton from './SwapButton';
import { useConverter } from '../../hooks/useConverter';
import { useHistory } from '../../hooks/useHistory';

/**
 * 메인 변환기 컴포넌트
 */
const ConverterMain = ({ restoredState }) => {
  const {
    category,
    fromUnit,
    toUnit,
    inputValue,
    result,
    error,
    handleCategoryChange,
    handleFromUnitChange,
    handleToUnitChange,
    handleInputChange,
    swapUnits,
    reset,
    hasResult,
    hasError
  } = useConverter();

  const { addToHistory } = useHistory();

  // 복원된 상태가 있으면 적용
  useEffect(() => {
    if (restoredState) {
      // 카테고리 먼저 변경
      handleCategoryChange(restoredState.category);
      
      // 카테고리 변경 후 단위 설정을 위해 약간의 지연
      const timer = setTimeout(() => {
        if (restoredState.fromUnit) {
          handleFromUnitChange(restoredState.fromUnit);
        }
        if (restoredState.toUnit) {
          handleToUnitChange(restoredState.toUnit);
        }
        if (restoredState.inputValue) {
          handleInputChange(restoredState.inputValue);
        }
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [restoredState, handleCategoryChange, handleFromUnitChange, handleToUnitChange, handleInputChange]);

  // 변환 완료 시 히스토리에 추가
  useEffect(() => {
    if (hasResult && !hasError && inputValue && result && fromUnit && toUnit) {
      const numericInput = parseFloat(inputValue);
      const numericResult = parseFloat(result);
      
      if (!isNaN(numericInput) && !isNaN(numericResult)) {
        addToHistory(numericInput, fromUnit, toUnit, numericResult, category);
      }
    }
  }, [hasResult, hasError, inputValue, result, fromUnit, toUnit, category, addToHistory]);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* 카테고리 선택 */}
      <Card>
        <CategorySelector 
          selectedCategory={category}
          onCategoryChange={handleCategoryChange}
        />
      </Card>

      {/* 메인 변환 카드 */}
      <Card>
        <div className="space-y-6">
          {/* 변환할 단위 섹션 (From) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <UnitSelector
              category={category}
              selectedUnit={fromUnit}
              onUnitChange={handleFromUnitChange}
              label="변환할 단위"
            />
            <InputField
              value={inputValue}
              onChange={handleInputChange}
              category={category}
              unit={fromUnit}
              error={hasError}
              errorMessage={error}
              label="변환할 값"
            />
          </div>

          {/* 단위 교체 버튼 */}
          <div className="flex justify-center">
            <SwapButton 
              onSwap={swapUnits}
              disabled={!fromUnit || !toUnit}
            />
          </div>

          {/* 변환될 단위 섹션 (To) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <UnitSelector
              category={category}
              selectedUnit={toUnit}
              onUnitChange={handleToUnitChange}
              label="변환될 단위"
            />
            <ResultDisplay
              result={result}
              category={category}
              unit={toUnit}
              hasError={hasError}
              label="변환 결과"
            />
          </div>

          {/* 액션 버튼 섹션 */}
          <div className="flex justify-center pt-4 border-t border-gray-200">
            <button
              onClick={reset}
              className="px-6 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-lg transition-colors duration-200 font-medium"
            >
              초기화
            </button>
          </div>
        </div>
      </Card>

      {/* 사용 팁 카드 */}
      <Card variant="flat" className="bg-blue-50 border border-blue-200">
        <div className="flex items-start space-x-3">
          <div className="text-blue-600 text-xl flex-shrink-0">💡</div>
          <div className="flex-1">
            <h3 className="font-medium text-blue-900 mb-2">사용 팁</h3>
            <ul className="text-sm text-blue-800 space-y-1">
              <li>• 화살표 버튼을 클릭하여 단위를 쉽게 교체할 수 있습니다</li>
              <li>• 결과값 옆의 복사 버튼으로 클립보드에 복사할 수 있습니다</li>
              <li>• 음수와 소수점 입력이 가능합니다</li>
              <li>• 기록 탭에서 과거 변환 내역을 확인할 수 있습니다</li>
              <li>• 즐겨찾기 탭에서 자주 사용하는 변환을 저장할 수 있습니다</li>
            </ul>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ConverterMain;