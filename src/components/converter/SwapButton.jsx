import React from 'react';
import { ArrowUpDown } from 'lucide-react';
import Button from '../ui/Button';

/**
 * 단위 교체 버튼 컴포넌트
 */
const SwapButton = ({ onSwap, disabled = false }) => {
  return (
    <div className="flex justify-center">
      <Button
        variant="outline"
        size="medium"
        onClick={onSwap}
        disabled={disabled}
        className="p-3 rounded-full hover:bg-blue-50 hover:border-blue-300 transition-all duration-200"
        title="단위 교체"
      >
        <ArrowUpDown className="h-5 w-5 text-blue-600" />
      </Button>
    </div>
  );
};

export default SwapButton;