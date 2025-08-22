import React, { useState } from 'react';
import { Trash2, RotateCcw, Clock, Search, Filter } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import { useHistory } from '../../hooks/useHistory';
import { CATEGORY_INFO } from '../../data/categories';
import { UNITS } from '../../data/units';

/**
 * 변환 기록 컴포넌트
 */
const History = ({ onRestoreConversion }) => {
  const {
    history,
    removeFromHistory,
    clearHistory,
    restoreFromHistory,
    hasHistory
  } = useHistory();

  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('');

  // 검색 및 필터링된 기록
  const filteredHistory = history.filter(record => {
    const matchesSearch = searchTerm === '' || 
      record.input.value.toString().includes(searchTerm) ||
      record.output.value.toString().includes(searchTerm);
    
    const matchesCategory = filterCategory === '' || record.category === filterCategory;
    
    return matchesSearch && matchesCategory;
  });

  // 카테고리 필터 옵션
  const categoryOptions = [
    { value: '', label: '모든 카테고리' },
    ...Object.entries(CATEGORY_INFO).map(([key, info]) => ({
      value: key,
      label: info.name
    }))
  ];

  // 기록 복원 핸들러
  const handleRestore = (record) => {
    const restoredData = restoreFromHistory(record);
    onRestoreConversion?.(restoredData);
  };

  // 날짜 포맷팅
  const formatDate = (date) => {
    return new Date(date).toLocaleString('ko-KR', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // 기록이 없는 경우
  if (!hasHistory) {
    return (
      <Card className="text-center py-12">
        <Clock className="w-16 h-16 text-gray-300 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          변환 기록이 없습니다
        </h3>
        <p className="text-gray-600">
          단위 변환을 수행하면 기록이 여기에 표시됩니다.
        </p>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* 헤더 및 필터 */}
      <Card>
        <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">변환 기록</h2>
            <p className="text-gray-600">총 {history.length}개의 변환 기록</p>
          </div>
          
          <Button
            variant="outline"
            size="small"
            onClick={clearHistory}
            className="self-start md:self-auto"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            전체 삭제
          </Button>
        </div>

        {/* 검색 및 필터 */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              value={searchTerm}
              onChange={setSearchTerm}
              placeholder="변환값으로 검색..."
              className="pl-10"
            />
          </div>
          
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Select
              value={filterCategory}
              onChange={setFilterCategory}
              options={categoryOptions}
              className="pl-10"
            />
          </div>
        </div>
      </Card>

      {/* 기록 목록 */}
      <div className="space-y-3">
        {filteredHistory.length === 0 ? (
          <Card className="text-center py-8">
            <p className="text-gray-600">검색 조건에 맞는 기록이 없습니다.</p>
          </Card>
        ) : (
          filteredHistory.map((record) => {
            const categoryInfo = CATEGORY_INFO[record.category];
            const fromUnit = UNITS[record.category]?.[record.input.unit];
            const toUnit = UNITS[record.category]?.[record.output.unit];

            return (
              <Card key={record.id} hover className="p-4">
                <div className="flex items-center justify-between">
                  {/* 변환 정보 */}
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <span className="text-lg">{categoryInfo?.icon}</span>
                      <span className="text-sm font-medium text-gray-900">
                        {categoryInfo?.name}
                      </span>
                      <span className="text-xs text-gray-500">
                        {formatDate(record.timestamp)}
                      </span>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <div className="text-sm">
                        <span className="font-mono text-gray-900">
                          {record.input.value}
                        </span>
                        <span className="text-gray-600 ml-1">
                          {fromUnit?.symbol}
                        </span>
                      </div>
                      
                      <span className="text-gray-400">→</span>
                      
                      <div className="text-sm">
                        <span className="font-mono text-gray-900">
                          {record.output.value}
                        </span>
                        <span className="text-gray-600 ml-1">
                          {toUnit?.symbol}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 액션 버튼 */}
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="ghost"
                      size="small"
                      onClick={() => handleRestore(record)}
                      title="변환기에 복원"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </Button>
                    
                    <Button
                      variant="ghost"
                      size="small"
                      onClick={() => removeFromHistory(record.id)}
                      className="text-red-600 hover:text-red-700 hover:bg-red-50"
                      title="기록 삭제"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
};

export default History;