import React, { useState } from 'react';
import Header from './components/common/Header';
import Footer from './components/common/Footer';
import ConverterMain from './components/converter/ConverterMain';
import History from './components/features/History';
import { useTheme } from './hooks/useTheme';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('converter');
  const [converterState, setConverterState] = useState(null);
  
  // 테마 훅 초기화
  useTheme();

  // 기록에서 변환기로 데이터 복원
  const handleRestoreConversion = (data) => {
    setConverterState(data);
    setActiveTab('converter');
  };

  // 현재 탭에 따른 컴포넌트 렌더링
  const renderActiveTab = () => {
    switch (activeTab) {
      case 'converter':
        return <ConverterMain restoredState={converterState} />;
      case 'history':
        return <History onRestoreConversion={handleRestoreConversion} />;
      default:
        return <ConverterMain />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* 헤더 */}
      <div className="flex-shrink-0">
        <Header 
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </div>

      {/* 메인 콘텐츠 */}
      <main className="flex-1 w-full overflow-y-auto">
        <div className="max-w-6xl mx-auto px-4 py-6">
          {renderActiveTab()}
        </div>
      </main>

      {/* 푸터 */}
      <div className="flex-shrink-0">
        <Footer />
      </div>
    </div>
  );
}

export default App;