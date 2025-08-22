import React from 'react';

/**
 * 재사용 가능한 Card 컴포넌트
 */
const Card = ({ 
  children, 
  className = '',
  variant = 'default',
  padding = 'medium',
  hover = false,
  ...props 
}) => {
  // 기본 스타일
  const baseClasses = 'bg-white rounded-lg border border-gray-200 shadow-sm';
  
  // variant별 스타일
  const variantClasses = {
    default: '',
    elevated: 'shadow-md',
    outlined: 'border-2',
    flat: 'shadow-none border-0'
  };
  
  // 패딩 크기별 스타일
  const paddingClasses = {
    none: '',
    small: 'p-3',
    medium: 'p-4',
    large: 'p-6'
  };
  
  // 호버 효과
  const hoverClasses = hover 
    ? 'transition-all duration-200 hover:shadow-md hover:scale-[1.02] cursor-pointer' 
    : '';
  
  // 최종 클래스명 조합
  const cardClasses = [
    baseClasses,
    variantClasses[variant],
    paddingClasses[padding],
    hoverClasses,
    className
  ].filter(Boolean).join(' ');
  
  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  );
};

/**
 * Card Header 컴포넌트
 */
const CardHeader = ({ children, className = '' }) => {
  return (
    <div className={`mb-4 ${className}`}>
      {children}
    </div>
  );
};

/**
 * Card Title 컴포넌트
 */
const CardTitle = ({ children, className = '' }) => {
  return (
    <h3 className={`text-lg font-semibold text-gray-900 ${className}`}>
      {children}
    </h3>
  );
};

/**
 * Card Content 컴포넌트
 */
const CardContent = ({ children, className = '' }) => {
  return (
    <div className={className}>
      {children}
    </div>
  );
};

/**
 * Card Footer 컴포넌트
 */
const CardFooter = ({ children, className = '' }) => {
  return (
    <div className={`mt-4 pt-4 border-t border-gray-200 ${className}`}>
      {children}
    </div>
  );
};

// 하위 컴포넌트들을 Card에 연결
Card.Header = CardHeader;
Card.Title = CardTitle;
Card.Content = CardContent;
Card.Footer = CardFooter;

export default Card;