import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import Button from '../ui/Button';
import { UNITS } from '../../data/units';

/**
 * 변환 결과 표시 컴포넌트
 */
const ResultDisplay = ({ 
  result, 
  category, 
  unit, 
  hasError = false,
  label = "변환 결과"
}) => {
  const [copied, setCopied] = useState(false);
  
  // 현재 선택된 단위 정보
  const unitInfo = UNITS[category]?.[unit];
  
  // 클립보드에 복사
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(result);
      setCopied(true);
      
      // 2초 후 복사 상태 초기화
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('복사 실패:', err);
    }
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {label}
      </label>
      
      <div className="relative">
        {/* 결과 표시 영역 */}
        <div className={`
          w-full px-4 py-3 border rounded-lg bg-gray-50 
          flex items-center justify-between
          min-h-[48px] h-[48px]
          ${hasError ? 'border-red-300 bg-red-50' : 'border-gray-300'}
        `}>
          <div className="flex-1 mr-2">
            {result ? (
              <div className="flex items-baseline space-x-2">
                <span className="text-lg font-mono text-gray-900">
                  {result}
                </span>
                {unitInfo && (
                  <span className="text-sm text-gray-600 font-medium">
                    {unitInfo.symbol}
                  </span>
                )}
              </div>
            ) : (
              <span className="text-gray-500">
                {hasError ? '변환 오류' : '결과가 여기에 표시됩니다'}
              </span>
            )}
          </div>
          
          {/* 복사 버튼 */}
          {result && !hasError && (
            <Button
              variant="ghost"
              size="small"
              onClick={handleCopy}
              className="p-2 h-8 w-8"
              title={copied ? '복사됨!' : '결과 복사'}
            >
              {copied ? (
                <Check className="h-4 w-4 text-green-600" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </Button>
          )}
        </div>
      </div>
      
      {/* 단위 정보 표시 */}
      {unitInfo && result && !hasError && (
        <p className="mt-1 text-xs text-gray-500">
          {unitInfo.name} 단위
        </p>
      )}
    </div>
  );
};

export default ResultDisplay;