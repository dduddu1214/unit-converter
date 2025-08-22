import React, { useState } from 'react';
import { Heart, Plus, Trash2, Star, Edit2 } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Select from '../ui/Select';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { STORAGE_KEYS } from '../../utils/constants';
import { CATEGORY_INFO } from '../../data/categories';
import { UNITS } from '../../data/units';

/**
 * 즐겨찾기 변환 조합 컴포넌트
 */
const Favorites = ({ onRestoreConversion }) => {
  const [favorites, setFavorites] = useLocalStorage(STORAGE_KEYS.FAVORITES, []);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  
  // 새 즐겨찾기 폼 상태
  const [newFavorite, setNewFavorite] = useState({
    name: '',
    category: 'length',
    fromUnit: '',
    toUnit: '',
    description: ''
  });

  // 즐겨찾기 추가
  const addFavorite = () => {
    if (!newFavorite.name || !newFavorite.fromUnit || !newFavorite.toUnit) {
      return;
    }

    const favorite = {
      id: Date.now().toString(),
      ...newFavorite,
      createdAt: new Date()
    };

    setFavorites(prev => [...prev, favorite]);
    setNewFavorite({
      name: '',
      category: 'length',
      fromUnit: '',
      toUnit: '',
      description: ''
    });
    setShowAddForm(false);
  };

  // 즐겨찾기 삭제
  const removeFavorite = (id) => {
    setFavorites(prev => prev.filter(fav => fav.id !== id));
  };

  // 즐겨찾기 사용
  const applyFavorite = (favorite) => {
    onRestoreConversion?.({
      category: favorite.category,
      fromUnit: favorite.fromUnit,
      toUnit: favorite.toUnit,
      inputValue: ''
    });
  };

  // 카테고리 옵션
  const categoryOptions = Object.entries(CATEGORY_INFO).map(([key, info]) => ({
    value: key,
    label: info.name
  }));

  // 현재 선택된 카테고리의 단위 옵션
  const getUnitOptions = (category) => {
    const units = UNITS[category] || {};
    return Object.entries(units).map(([key, unit]) => ({
      value: key,
      label: `${unit.name} (${unit.symbol})`
    }));
  };

  // 즐겨찾기 폼 리셋
  const resetForm = () => {
    setNewFavorite({
      name: '',
      category: 'length',
      fromUnit: '',
      toUnit: '',
      description: ''
    });
    setShowAddForm(false);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">즐겨찾기</h2>
            <p className="text-gray-600">자주 사용하는 변환 조합을 저장하세요</p>
          </div>
          
          <Button
            variant="primary"
            size="small"
            onClick={() => setShowAddForm(true)}
            disabled={showAddForm}
          >
            <Plus className="w-4 h-4 mr-2" />
            추가
          </Button>
        </div>

        {/* 새 즐겨찾기 추가 폼 */}
        {showAddForm && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg border">
            <h3 className="text-lg font-medium text-gray-900 mb-4">
              새 즐겨찾기 추가
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  이름
                </label>
                <Input
                  value={newFavorite.name}
                  onChange={(value) => setNewFavorite(prev => ({...prev, name: value}))}
                  placeholder="예: 인치를 센티미터로"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  카테고리
                </label>
                <Select
                  value={newFavorite.category}
                  onChange={(value) => setNewFavorite(prev => ({
                    ...prev, 
                    category: value,
                    fromUnit: '',
                    toUnit: ''
                  }))}
                  options={categoryOptions}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  설명 (선택사항)
                </label>
                <Input
                  value={newFavorite.description}
                  onChange={(value) => setNewFavorite(prev => ({...prev, description: value}))}
                  placeholder="간단한 설명"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  변환할 단위
                </label>
                <Select
                  value={newFavorite.fromUnit}
                  onChange={(value) => setNewFavorite(prev => ({...prev, fromUnit: value}))}
                  options={getUnitOptions(newFavorite.category)}
                  placeholder="단위 선택"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  변환될 단위
                </label>
                <Select
                  value={newFavorite.toUnit}
                  onChange={(value) => setNewFavorite(prev => ({...prev, toUnit: value}))}
                  options={getUnitOptions(newFavorite.category)}
                  placeholder="단위 선택"
                />
              </div>
            </div>
            
            <div className="flex justify-end space-x-3 mt-4">
              <Button
                variant="ghost"
                size="small"
                onClick={resetForm}
              >
                취소
              </Button>
              <Button
                variant="primary"
                size="small"
                onClick={addFavorite}
                disabled={!newFavorite.name || !newFavorite.fromUnit || !newFavorite.toUnit}
              >
                저장
              </Button>
            </div>
          </div>
        )}
      </Card>

      {/* 즐겨찾기 목록 */}
      {favorites.length === 0 ? (
        <Card className="text-center py-12">
          <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            즐겨찾기가 없습니다
          </h3>
          <p className="text-gray-600 mb-4">
            자주 사용하는 변환 조합을 즐겨찾기에 추가해보세요.
          </p>
          <Button
            variant="primary"
            size="small"
            onClick={() => setShowAddForm(true)}
          >
            <Plus className="w-4 h-4 mr-2" />
            첫 즐겨찾기 추가
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {favorites.map((favorite) => {
            const categoryInfo = CATEGORY_INFO[favorite.category];
            const fromUnit = UNITS[favorite.category]?.[favorite.fromUnit];
            const toUnit = UNITS[favorite.category]?.[favorite.toUnit];

            return (
              <Card key={favorite.id} hover className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{categoryInfo?.icon}</span>
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                  </div>
                  
                  <Button
                    variant="ghost"
                    size="small"
                    onClick={() => removeFavorite(favorite.id)}
                    className="p-1 text-red-600 hover:text-red-700 hover:bg-red-50"
                    title="즐겨찾기 삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
                
                <h3 className="font-medium text-gray-900 mb-2">
                  {favorite.name}
                </h3>
                
                {favorite.description && (
                  <p className="text-sm text-gray-600 mb-3">
                    {favorite.description}
                  </p>
                )}
                
                <div className="bg-gray-50 rounded-lg p-3 mb-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">
                      {fromUnit?.name} ({fromUnit?.symbol})
                    </span>
                    <span className="text-gray-400">→</span>
                    <span className="text-gray-600">
                      {toUnit?.name} ({toUnit?.symbol})
                    </span>
                  </div>
                </div>
                
                <Button
                  variant="outline"
                  size="small"
                  onClick={() => applyFavorite(favorite)}
                  className="w-full"
                >
                  사용하기
                </Button>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default Favorites;