import React from 'react';
import Select from '../ui/Select';
import { UNITS } from '../../data/units';

/**
 * 단위 선택 컴포넌트
 */
const UnitSelector = ({ 
  category, 
  selectedUnit, 
  onUnitChange, 
  label,
  disabled = false 
}) => {
  // 현재 카테고리의 단위 목록 가져오기
  const units = UNITS[category] || {};
  
  // Select 컴포넌트용 옵션 배열 생성
  const options = Object.entries(units).map(([key, unit]) => ({
    value: key,
    label: `${unit.name} (${unit.symbol})`
  }));

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      
      <Select
        value={selectedUnit}
        onChange={onUnitChange}
        options={options}
        placeholder="단위를 선택하세요"
        disabled={disabled || options.length === 0}
        className="w-full"
      />
      
      {options.length === 0 && (
        <p className="mt-1 text-sm text-gray-500">
          선택 가능한 단위가 없습니다.
        </p>
      )}
    </div>
  );
};

export default UnitSelector;