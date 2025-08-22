import React from 'react';

/**
 * 재사용 가능한 Input 컴포넌트
 */
const Input = ({
  value,
  onChange,
  type = 'text',
  placeholder = '',
  disabled = false,
  error = false,
  errorMessage = '',
  className = '',
  size = 'medium',
  ...props
}) => {
  // 기본 스타일
  const baseClasses = 'w-full border rounded-lg shadow-sm focus:outline-none transition-all duration-200 text-gray-900';
  
  // 크기별 스타일
  const sizeClasses = {
    small: 'px-3 py-1.5 text-sm',
    medium: 'px-4 py-2.5 text-base',
    large: 'px-5 py-3 text-lg'
  };
  
  // 상태별 스타일
  const stateClasses = error
    ? 'border-red-300 focus:ring-2 focus:ring-red-500 focus:border-red-500'
    : 'border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-gray-400';
  
  // 비활성화 상태 스타일
  const disabledClasses = disabled 
    ? 'bg-gray-100 text-gray-500 cursor-not-allowed' 
    : 'bg-white text-gray-900';
  
  // 최종 클래스명 조합
  const inputClasses = [
    baseClasses,
    sizeClasses[size],
    stateClasses,
    disabledClasses,
    'min-h-[48px]', // 최소 높이 고정
    'placeholder-gray-400', // placeholder 색상 명시
    className
  ].filter(Boolean).join(' ');
  
  return (
    <div className="w-full">
      <input
        type={type}
        value={value || ''} // undefined/null 값 방지
        onChange={(e) => onChange && onChange(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        className={inputClasses}
        style={{ color: disabled ? undefined : '#111827' }} // 명시적 색상 설정
        {...props}
      />
      {error && errorMessage && (
        <p className="mt-1 text-sm text-red-600">
          {errorMessage}
        </p>
      )}
    </div>
  );
};

export default Input;