import React from 'react';
import { CATEGORY_INFO } from '../../data/categories';

/**
 * 카테고리 선택 컴포넌트
 */
const CategorySelector = ({ selectedCategory, onCategoryChange }) => {
  const categories = Object.entries(CATEGORY_INFO);

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        변환 카테고리
      </label>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
        {categories.map(([key, info]) => (
          <button
            key={key}
            onClick={() => onCategoryChange(key)}
            className={`
              relative p-3 rounded-lg border-2 transition-all duration-200
              flex flex-col items-center justify-center text-center space-y-1
              ${selectedCategory === key
                ? 'border-blue-500 bg-blue-50 text-blue-700'
                : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50'
              }
            `}
          >
            {/* 아이콘 */}
            <span className="text-2xl mb-1">
              {info.icon}
            </span>
            
            {/* 카테고리 이름 */}
            <span className="font-medium text-sm">
              {info.name}
            </span>
            
            {/* 설명 */}
            <span className="text-xs opacity-75 leading-tight">
              {info.description}
            </span>
            
            {/* 선택 표시 */}
            {selectedCategory === key && (
              <div 
                className="absolute top-1 right-1 w-3 h-3 rounded-full"
                style={{ backgroundColor: info.color }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategorySelector;