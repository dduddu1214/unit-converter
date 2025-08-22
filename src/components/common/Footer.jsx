import React from 'react';
import { Github } from 'lucide-react';

/**
 * 공통 푸터 컴포넌트
 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* 서비스 정보 */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              단위 변환기
            </h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              다양한 단위를 빠르고 정확하게 변환할 수 있는 무료 온라인 도구입니다.
              길이, 무게, 온도, 면적, 부피, 시간, 속도 등 7개 카테고리를 지원합니다.
            </p>
          </div>

          {/* 지원 단위 */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              지원 단위
            </h3>
            <ul className="text-gray-600 text-sm space-y-1">
              <li>📏 길이: 미터, 센티미터, 인치, 피트 등</li>
              <li>⚖️ 무게: 그램, 킬로그램, 파운드 등</li>
              <li>🌡️ 온도: 섭씨, 화씨, 켈빈</li>
              <li>🔲 면적: 제곱미터, 평, 에이커 등</li>
              <li>🧊 부피: 리터, 갤런, 컵 등</li>
              <li>⏰ 시간: 초, 분, 시간, 일 등</li>
              <li>🚀 속도: km/h, m/s, mph 등</li>
            </ul>
          </div>

          {/* 정보 및 링크 */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              정보
            </h3>
            <ul className="text-gray-600 text-sm space-y-2">
              <li>
                <button 
                  className="hover:text-blue-600 transition-colors duration-200 text-left"
                  onClick={() => alert('사용법 가이드 - 상단의 도움말 버튼을 클릭해주세요!')}
                >
                  사용법 가이드
                </button>
              </li>
              <li>
                <button 
                  className="hover:text-blue-600 transition-colors duration-200 text-left"
                  onClick={() => alert('단위 정보 - 각 카테고리별 지원 단위를 확인하세요!')}
                >
                  단위 정보
                </button>
              </li>
              <li>
                <button 
                  className="hover:text-blue-600 transition-colors duration-200 text-left"
                  onClick={() => alert('개발자: devdduddu')}
                >
                  개발자 정보
                </button>
              </li>
              <li>
                <a 
                  href="https://github.com" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-blue-600 transition-colors duration-200 flex items-center space-x-1"
                >
                  <Github className="w-4 h-4" />
                  <span>소스 코드</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* 하단 구분선 */}
        <hr className="my-6 border-gray-200" />

        {/* 저작권 정보 */}
        <div className="flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <div className="flex items-center space-x-1">
            <span>© {currentYear} 단위 변환기. Made by</span>
            <span className="font-semibold text-blue-600">devdduddu</span>
            <span className="text-red-500">❤️</span>
          </div>
          
          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <button 
              className="hover:text-gray-700 transition-colors duration-200"
              onClick={() => alert('개인정보처리방침: 본 앱은 로컬스토리지만 사용하며 개인정보를 수집하지 않습니다.')}
            >
              개인정보처리방침
            </button>
            <button 
              className="hover:text-gray-700 transition-colors duration-200"
              onClick={() => alert('이용약관: 본 앱은 무료로 제공되며 교육 목적으로 사용 가능합니다.')}
            >
              이용약관
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;