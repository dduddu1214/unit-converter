import React from 'react';
import { Settings as SettingsIcon, Palette, Database, Info } from 'lucide-react';
import Card from '../ui/Card';
import Button from '../ui/Button';
import Select from '../ui/Select';
import ThemeToggle from '../common/ThemeToggle';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { STORAGE_KEYS, DEFAULT_SETTINGS } from '../../utils/constants';

/**
 * 설정 페이지 컴포넌트
 */
const Settings = () => {
  const [settings, setSettings] = useLocalStorage(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);

  // 설정 업데이트 함수
  const updateSetting = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  // 설정 초기화
  const resetSettings = () => {
    setSettings(DEFAULT_SETTINGS);
  };

  // 모든 데이터 삭제
  const clearAllData = () => {
    if (window.confirm('모든 데이터를 삭제하시겠습니까? (설정, 기록, 즐겨찾기)')) {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
      window.location.reload();
    }
  };

  // 소수점 자릿수 옵션
  const decimalOptions = Array.from({ length: 11 }, (_, i) => ({
    value: i,
    label: `${i}자리`
  }));

  // 최대 기록 개수 옵션
  const historyOptions = [
    { value: 10, label: '10개' },
    { value: 25, label: '25개' },
    { value: 50, label: '50개' },
    { value: 100, label: '100개' },
    { value: 200, label: '200개' }
  ];

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <Card>
        <div className="flex items-center space-x-3">
          <SettingsIcon className="w-6 h-6 text-gray-600" />
          <div>
            <h2 className="text-xl font-semibold text-gray-900">설정</h2>
            <p className="text-gray-600">앱 동작을 사용자 정의하세요</p>
          </div>
        </div>
      </Card>

      {/* 표시 설정 */}
      <Card>
        <Card.Header>
          <div className="flex items-center space-x-2">
            <Palette className="w-5 h-5 text-blue-600" />
            <Card.Title>표시 설정</Card.Title>
          </div>
        </Card.Header>

        <Card.Content>
          <div className="space-y-6">
            {/* 테마 설정 */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">테마</h3>
                <p className="text-sm text-gray-600">앱의 색상 테마를 변경합니다</p>
              </div>
              <ThemeToggle />
            </div>

            {/* 소수점 자릿수 */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">소수점 자릿수</h3>
                <p className="text-sm text-gray-600">변환 결과의 소수점 표시 자릿수</p>
              </div>
              <div className="w-32">
                <Select
                  value={settings.decimalPlaces}
                  onChange={(value) => updateSetting('decimalPlaces', parseInt(value))}
                  options={decimalOptions}
                />
              </div>
            </div>

            {/* 애니메이션 */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">애니메이션</h3>
                <p className="text-sm text-gray-600">UI 애니메이션 효과 사용</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.showAnimations}
                  onChange={(e) => updateSetting('showAnimations', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
        </Card.Content>
      </Card>

      {/* 데이터 설정 */}
      <Card>
        <Card.Header>
          <div className="flex items-center space-x-2">
            <Database className="w-5 h-5 text-green-600" />
            <Card.Title>데이터 설정</Card.Title>
          </div>
        </Card.Header>

        <Card.Content>
          <div className="space-y-6">
            {/* 최대 기록 개수 */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">최대 기록 개수</h3>
                <p className="text-sm text-gray-600">저장할 변환 기록의 최대 개수</p>
              </div>
              <div className="w-32">
                <Select
                  value={settings.maxHistoryItems}
                  onChange={(value) => updateSetting('maxHistoryItems', parseInt(value))}
                  options={historyOptions}
                />
              </div>
            </div>

            {/* 자동 저장 */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-gray-900">자동 저장</h3>
                <p className="text-sm text-gray-600">변환 기록을 자동으로 저장</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={settings.autoSave}
                  onChange={(e) => updateSetting('autoSave', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
              </label>
            </div>
          </div>
        </Card.Content>
      </Card>

      {/* 앱 정보 */}
      <Card>
        <Card.Header>
          <div className="flex items-center space-x-2">
            <Info className="w-5 h-5 text-purple-600" />
            <Card.Title>앱 정보</Card.Title>
          </div>
        </Card.Header>

        <Card.Content>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="text-gray-600">버전:</span>
                <span className="ml-2 font-mono">1.0.0</span>
              </div>
              <div>
                <span className="text-gray-600">빌드:</span>
                <span className="ml-2 font-mono">2024.03.15</span>
              </div>
              <div>
                <span className="text-gray-600">지원 단위:</span>
                <span className="ml-2">7개 카테고리</span>
              </div>
              <div>
                <span className="text-gray-600">브라우저:</span>
                <span className="ml-2">{navigator.userAgent.split(' ')[0]}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
              <h4 className="font-medium text-gray-900 mb-2">개발자</h4>
              <p className="text-sm text-gray-600">
                React + Tailwind CSS로 제작된 단위 변환기입니다.
              </p>
            </div>
          </div>
        </Card.Content>
      </Card>

      {/* 위험 영역 */}
      <Card variant="outlined" className="border-red-200">
        <Card.Header>
          <div className="flex items-center space-x-2">
            <span className="text-red-600">⚠️</span>
            <Card.Title className="text-red-900">위험 영역</Card.Title>
          </div>
        </Card.Header>

        <Card.Content>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-red-900">설정 초기화</h3>
                <p className="text-sm text-red-600">모든 설정을 기본값으로 되돌립니다</p>
              </div>
              <Button
                variant="outline"
                size="small"
                onClick={resetSettings}
                className="border-red-300 text-red-700 hover:bg-red-50"
              >
                초기화
              </Button>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-medium text-red-900">모든 데이터 삭제</h3>
                <p className="text-sm text-red-600">설정, 기록, 즐겨찾기를 모두 삭제합니다</p>
              </div>
              <Button
                variant="danger"
                size="small"
                onClick={clearAllData}
              >
                전체 삭제
              </Button>
            </div>
          </div>
        </Card.Content>
      </Card>
    </div>
  );
};

export default Settings;