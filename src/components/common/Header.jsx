import React, { useState } from 'react';
import { Calculator, History, HelpCircle, X } from 'lucide-react';
import Button from '../ui/Button';

/**
 * 공통 헤더 컴포넌트
 */
const Header = ({ 
  activeTab = 'converter',
  onTabChange,
  showTabs = true
}) => {
  const [showHelp, setShowHelp] = useState(false);

  const tabs = [
    { id: 'converter', name: '변환기', icon: Calculator },
    { id: 'history', name: '기록', icon: History }
  ];

  return (
    <>
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          {/* 상단 영역 */}
          <div className="flex items-center justify-between">
            {/* 로고 및 제목 */}
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                <Calculator className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">
                  변환기
                </h1>
                <p className="text-sm text-gray-600">
                  빠르고 정확한 단위 변환
                </p>
              </div>
            </div>

            {/* 우측 액션 버튼들 */}
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="small"
                className="p-2"
                onClick={() => setShowHelp(true)}
                title="도움말"
              >
                <HelpCircle className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* 탭 네비게이션 */}
          {showTabs && (
            <nav className="mt-4">
              <div className="flex space-x-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  
                  return (
                    <button
                      key={tab.id}
                      onClick={() => onTabChange?.(tab.id)}
                      className={`
                        flex items-center space-x-2 px-4 py-2 rounded-lg
                        text-sm font-medium transition-all duration-200
                        ${isActive
                          ? 'bg-blue-100 text-blue-700 border border-blue-200'
                          : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                        }
                      `}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{tab.name}</span>
                    </button>
                  );
                })}
              </div>
            </nav>
          )}
        </div>
      </header>

      {/* 도움말 모달 */}
      {showHelp && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-xl font-semibold text-gray-900">도움말</h2>
              <Button
                variant="ghost"
                size="small"
                onClick={() => setShowHelp(false)}
                className="p-1"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">사용법</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• <strong>카테고리 선택:</strong> 변환하고 싶은 단위의 종류를 선택하세요</li>
                  <li>• <strong>단위 선택:</strong> 변환할 단위와 변환될 단위를 선택하세요</li>
                  <li>• <strong>값 입력:</strong> 변환하고 싶은 값을 입력하면 자동으로 결과가 표시됩니다</li>
                  <li>• <strong>단위 교체:</strong> 화살표 버튼을 클릭하여 단위를 쉽게 바꿀 수 있습니다</li>
                  <li>• <strong>결과 복사:</strong> 결과값 옆의 복사 버튼으로 클립보드에 복사할 수 있습니다</li>
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">지원 단위</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                  <div>
                    <strong>📏 길이:</strong> 미터, 센티미터, 인치, 피트, 야드, 마일 등
                  </div>
                  <div>
                    <strong>⚖️ 무게:</strong> 그램, 킬로그램, 파운드, 온스, 톤 등
                  </div>
                  <div>
                    <strong>🌡️ 온도:</strong> 섭씨, 화씨, 켈빈
                  </div>
                  <div>
                    <strong>🔲 면적:</strong> 제곱미터, 평, 에이커 등
                  </div>
                  <div>
                    <strong>🧊 부피:</strong> 리터, 갤런, 컵 등
                  </div>
                  <div>
                    <strong>⏰ 시간:</strong> 초, 분, 시간, 일, 주, 월, 년
                  </div>
                  <div className="md:col-span-2">
                    <strong>🚀 속도:</strong> km/h, m/s, mph, 노트 등
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-3">기능</h3>
                <ul className="space-y-2 text-gray-600">
                  <li>• <strong>기록:</strong> 변환 기록이 자동으로 저장되어 나중에 확인할 수 있습니다</li>
                  <li>• <strong>단위 교체:</strong> 화살표 버튼으로 쉽게 변환 방향을 바꿀 수 있습니다</li>
                  <li>• <strong>결과 복사:</strong> 변환 결과를 클립보드에 복사할 수 있습니다</li>
                  <li>• <strong>실시간 변환:</strong> 값을 입력하면 즉시 결과가 표시됩니다</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;