# 🔄 단위 변환기 (Unit Converter)

![React](https://img.shields.io/badge/React-18.x-blue?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.x-38B2AC?logo=tailwind-css)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?logo=javascript)
![License](https://img.shields.io/badge/License-MIT-green)

> 🚀 **빠르고 정확한 단위 변환을 위한 현대적인 웹 애플리케이션**

다양한 단위를 쉽고 빠르게 변환할 수 있는 무료 온라인 도구입니다. 길이, 무게, 온도, 면적, 부피, 시간, 속도 등 7개 카테고리를 지원하며, 직관적인 사용자 인터페이스와 실시간 변환 기능을 제공합니다.

## ✨ 주요 기능

### 🔄 핵심 변환 기능
- **7개 카테고리 지원**: 길이, 무게, 온도, 면적, 부피, 시간, 속도
- **실시간 변환**: 값 입력과 동시에 즉시 결과 표시
- **양방향 변환**: 화살표 버튼으로 쉬운 단위 교체
- **정확한 계산**: 과학적 표기법 및 고정밀도 변환
- **입력 검증**: 절대영도, 광속 제한 등 물리적 한계 고려

### 📱 사용자 경험
- **반응형 디자인**: 모바일, 태블릿, 데스크톱 완벽 지원
- **직관적 UI**: 카드 기반의 깔끔한 인터페이스
- **결과 복사**: 원클릭으로 클립보드에 복사
- **변환 기록**: 자동 저장 및 복원 기능
- **접근성**: 키보드 네비게이션 및 스크린 리더 지원

### 🛠️ 기술적 특징
- **로컬 스토리지**: 브라우저 내 데이터 저장
- **실시간 변환**: 디바운싱을 통한 성능 최적화
- **에러 처리**: 사용자 친화적인 오류 메시지
- **타입 안전성**: 포괄적인 입력 검증

## 🎯 지원 단위

| 카테고리 | 지원 단위 |
|---------|-----------|
| 📏 **길이** | 미터, 센티미터, 밀리미터, 킬로미터, 인치, 피트, 야드, 마일 |
| ⚖️ **무게** | 그램, 킬로그램, 밀리그램, 파운드, 온스, 톤 |
| 🌡️ **온도** | 섭씨, 화씨, 켈빈 (절대영도 검증 포함) |
| 🔲 **면적** | 제곱미터, 제곱센티미터, 제곱킬로미터, 제곱인치, 제곱피트, 평, 에이커 |
| 🧊 **부피** | 리터, 밀리리터, 갤런(미국), 쿼트, 파인트, 컵, 플루이드온스 |
| ⏰ **시간** | 초, 분, 시간, 일, 주, 월, 년 |
| 🚀 **속도** | m/s, km/h, mph, ft/s, 노트 (광속 제한 검증) |

## 🚀 빠른 시작

### 필수 요구사항
- Node.js 16.x 이상
- npm 또는 yarn

### 설치 및 실행

```bash
# 저장소 클론
git clone https://github.com/dduddu1214/unit-converter.git
cd unit-converter

# 의존성 설치
npm install

# 개발 서버 시작
npm start
```

프로젝트가 `http://localhost:3000`에서 실행됩니다.

### 빌드

```bash
# 프로덕션 빌드
npm run build

# 빌드 결과 미리보기
npm run serve
```

## 🏗️ 프로젝트 구조

```
src/
├── components/          # React 컴포넌트
│   ├── ui/             # 재사용 가능한 UI 컴포넌트
│   ├── common/         # 공통 컴포넌트 (헤더, 푸터)
│   ├── converter/      # 변환기 관련 컴포넌트
│   └── features/       # 기능별 컴포넌트
├── data/               # 정적 데이터 및 설정
├── hooks/              # 커스텀 React 훅
├── utils/              # 유틸리티 함수
└── styles/             # CSS 및 스타일 정의
```

## 🛠️ 기술 스택

### Frontend
- **React 18** - 사용자 인터페이스 라이브러리
- **Tailwind CSS** - 유틸리티 우선 CSS 프레임워크
- **Lucide React** - 아이콘 라이브러리

### 개발 도구
- **ESLint** - 코드 품질 관리
- **Create React App** - 프로젝트 설정 및 빌드

### 핵심 라이브러리
- **로컬스토리지 관리** - 커스텀 훅 기반
- **입력 검증** - 포괄적인 검증 시스템
- **수치 포맷팅** - 다국어 및 로케일 지원

## 📖 사용법

### 1. 기본 변환
1. **카테고리 선택**: 원하는 단위 카테고리 클릭
2. **단위 설정**: 변환할 단위와 변환될 단위 선택
3. **값 입력**: 변환하고 싶은 값 입력
4. **결과 확인**: 자동으로 변환된 결과 확인

### 2. 고급 기능
- **단위 교체**: 🔄 버튼으로 From ↔ To 단위 교체
- **결과 복사**: 📋 버튼으로 결과값 클립보드 복사
- **기록 확인**: 기록 탭에서 과거 변환 내역 확인
- **기록 복원**: 기록에서 이전 변환 설정 복원

### 3. 입력 팁
- **음수 지원**: 온도 등에서 음수 입력 가능
- **소수점**: 정밀한 계산을 위한 소수점 지원
- **과학적 표기법**: 매우 큰 수나 작은 수 자동 처리
- **실시간 변환**: 타이핑과 동시에 결과 업데이트

## 🔧 개발자 가이드

### 새로운 단위 추가

1. `src/data/units.js`에서 해당 카테고리에 단위 추가:
```javascript
METER: { name: '미터', symbol: 'm', factor: 1 }
```

2. `src/data/conversions.js`에서 특수 변환 로직 추가 (필요시)

### 새로운 카테고리 추가

1. `src/data/categories.js`에 카테고리 정보 추가
2. `src/data/units.js`에 해당 카테고리 단위 정의
3. 필요시 `src/utils/validation.js`에 검증 로직 추가

### 커스텀 훅 사용

```javascript
import { useConverter } from './hooks/useConverter';

const MyComponent = () => {
  const {
    category,
    fromUnit,
    toUnit,
    inputValue,
    result,
    handleInputChange,
    swapUnits
  } = useConverter();
  
  // 컴포넌트 로직
};
```

## 🤝 기여하기

프로젝트에 기여해주셔서 감사합니다! 다음과 같은 방법으로 기여할 수 있습니다:

1. **Fork** 저장소
2. **Feature branch** 생성 (`git checkout -b feature/AmazingFeature`)
3. **Commit** 변경사항 (`git commit -m 'Add some AmazingFeature'`)
4. **Push** to branch (`git push origin feature/AmazingFeature`)
5. **Pull Request** 생성

### 기여 가이드라인
- 코드 스타일: ESLint 규칙 준수
- 테스트: 새로운 기능에 대한 테스트 코드 작성
- 문서화: README 및 코드 주석 업데이트
- 커밋 메시지: 명확하고 설명적인 커밋 메시지

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 [LICENSE](LICENSE) 파일을 참조하세요.

## 👨‍💻 개발자

**devdduddu**
- 이메일: [이메일 주소]
- GitHub: [@devdduddu](https://github.com/dduddu1214)

## 🙏 감사의 말

- [React](https://reactjs.org/) - 강력한 UI 라이브러리
- [Tailwind CSS](https://tailwindcss.com/) - 효율적인 스타일링
- [Lucide](https://lucide.dev/) - 아름다운 아이콘

## 📊 프로젝트 통계

- **지원 단위**: 50+ 개
- **카테고리**: 7개
- **번들 크기**: < 1MB
- **로딩 시간**: < 2초
- **접근성**: WCAG 2.1 AA 준수

---

<div align="center">

**⭐ 이 프로젝트가 유용했다면 별표를 눌러주세요!**

Made with ❤️ by [devdduddu](https://github.com/dduddu1214)

</div>