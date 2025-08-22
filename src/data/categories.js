// 카테고리 상수 정의
export const CATEGORIES = {
    LENGTH: 'length',
    WEIGHT: 'weight',
    TEMPERATURE: 'temperature',
    AREA: 'area',
    VOLUME: 'volume',
    TIME: 'time',
    SPEED: 'speed'
  };
  
  // 각 카테고리의 메타데이터
  export const CATEGORY_INFO = {
    [CATEGORIES.LENGTH]: {
      name: '길이',
      icon: '📏',
      color: '#3B82F6',
      description: '미터, 센티미터, 인치, 피트 등'
    },
    [CATEGORIES.WEIGHT]: {
      name: '무게',
      icon: '⚖️',
      color: '#10B981',
      description: '그램, 킬로그램, 파운드 등'
    },
    [CATEGORIES.TEMPERATURE]: {
      name: '온도',
      icon: '🌡️',
      color: '#F59E0B',
      description: '섭씨, 화씨, 켈빈'
    },
    [CATEGORIES.AREA]: {
      name: '면적',
      icon: '🔲',
      color: '#8B5CF6',
      description: '제곱미터, 평, 에이커 등'
    },
    [CATEGORIES.VOLUME]: {
      name: '부피',
      icon: '🧊',
      color: '#06B6D4',
      description: '리터, 갤런, 컵 등'
    },
    [CATEGORIES.TIME]: {
      name: '시간',
      icon: '⏰',
      color: '#EF4444',
      description: '초, 분, 시간, 일 등'
    },
    [CATEGORIES.SPEED]: {
      name: '속도',
      icon: '🚀',
      color: '#F97316',
      description: 'km/h, m/s, mph 등'
    }
  };