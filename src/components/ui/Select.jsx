import React from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * 재사용 가능한 Select 컴포넌트
 */
const Select = ({
  value,
  onChange,
  options = [],
  placeholder = '선택하세요',
  disabled = false,
  className = '',
  size = 'medium',
  ...props
}) => {
  // 기본 스타일
  const baseClasses = 'relative w-full bg-white border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200 text-gray-900';
  
  // 크기별 스타일
  const sizeClasses = {
    small: 'px-3 py-1.5 text-sm',
    medium: 'px-4 py-2.5 text-base',
    large: 'px-5 py-3 text-lg'
  };
  
  // 비활성화 상태 스타일
  const disabledClasses = disabled 
    ? 'bg-gray-100 text-gray-500 cursor-not-allowed' 
    : 'cursor-pointer hover:border-gray-400 text-gray-900';
  
  // 최종 클래스명 조합
  const selectClasses = [
    baseClasses,
    sizeClasses[size],
    disabledClasses,
    'appearance-none pr-10', // 기본 화살표 숨기고 오른쪽 패딩
    'min-h-[48px]', // 최소 높이 고정
    className
  ].filter(Boolean).join(' ');
  
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange && onChange(e.target.value)}
        disabled={disabled}
        className={selectClasses}
        {...props}
      >
        {placeholder && (
          <option value="" disabled className="text-gray-500">
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option 
            key={option.value} 
            value={option.value}
            className="text-gray-900 bg-white"
          >
            {option.label}
          </option>
        ))}
      </select>
      
      {/* 커스텀 화살표 아이콘 */}
      <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
        <ChevronDown 
          className={`h-4 w-4 ${disabled ? 'text-gray-400' : 'text-gray-500'}`} 
        />
      </div>
    </div>
  );
};

export default Select;