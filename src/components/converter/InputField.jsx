import React from 'react';
import Input from '../ui/Input';
import { UNITS } from '../../data/units';

/**
 * 변환 입력 필드 컴포넌트
 */
const InputField = ({ 
  value, 
  onChange, 
  category, 
  unit, 
  error,
  errorMessage,
  label = "변환할 값"
}) => {
  // 현재 선택된 단위 정보
  const unitInfo = UNITS[category]?.[unit];
  
  // 숫자만 입력 가능하도록 처리
  const handleInputChange = (inputValue) => {
    // 숫자, 소수점, 마이너스 기호만 허용
    const numericValue = inputValue.replace(/[^0-9.-]/g, '');
    
    // 여러 개의 소수점이나 마이너스 기호 방지
    const cleanValue = numericValue
      .replace(/(\..*?)\./g, '$1') // 두 번째 소수점 제거
      .replace(/(-.*?)-/g, '$1'); // 두 번째 마이너스 기호 제거
    
    onChange(cleanValue);
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      
      <div className="relative">
        <Input
          type="text"
          value={value || ''} // undefined/null 값 방지
          onChange={handleInputChange}
          placeholder="숫자를 입력하세요"
          error={!!error}
          errorMessage={errorMessage}
          className="pr-16 h-[48px]" // 단위 표시를 위한 오른쪽 패딩 및 고정 높이
        />
        
        {/* 단위 표시 */}
        {unitInfo && (
          <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
            <span className="text-sm text-gray-500 font-medium">
              {unitInfo.symbol}
            </span>
          </div>
        )}
      </div>
      
      {/* 입력 힌트 */}
      <p className="mt-1 text-xs text-gray-500">
        {unitInfo ? `${unitInfo.name} 단위로 입력` : '단위를 선택해주세요'}
      </p>
    </div>
  );
};

export default InputField;