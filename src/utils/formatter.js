/**
 * 숫자 및 텍스트 포맷팅 유틸리티 함수들
 */

/**
 * 숫자를 로케일에 맞게 포맷팅
 * @param {number} num - 포맷팅할 숫자
 * @param {string} locale - 로케일 (기본값: 'ko-KR')
 * @param {object} options - Intl.NumberFormat 옵션
 * @returns {string} 포맷팅된 숫자 문자열
 */
export const formatNumber = (num, locale = 'ko-KR', options = {}) => {
    if (num === null || num === undefined || isNaN(num)) {
      return '0';
    }
  
    const defaultOptions = {
      maximumFractionDigits: 6,
      minimumFractionDigits: 0,
      ...options
    };
  
    try {
      return new Intl.NumberFormat(locale, defaultOptions).format(num);
    } catch (error) {
      // 폴백: 기본 숫자 포맷팅
      return parseFloat(num.toFixed(6)).toString();
    }
  };
  
  /**
   * 과학적 표기법으로 숫자 포맷팅
   * @param {number} num - 포맷팅할 숫자
   * @param {number} precision - 정밀도 (기본값: 3)
   * @returns {string} 과학적 표기법 문자열
   */
  export const formatScientific = (num, precision = 3) => {
    if (num === 0) return '0';
    return num.toExponential(precision);
  };
  
  /**
   * 큰 숫자를 축약된 형태로 포맷팅 (K, M, B, T)
   * @param {number} num - 포맷팅할 숫자
   * @param {number} precision - 정밀도 (기본값: 1)
   * @returns {string} 축약된 숫자 문자열
   */
  export const formatCompact = (num, precision = 1) => {
    if (num === 0) return '0';
    
    const absNum = Math.abs(num);
    const sign = num < 0 ? '-' : '';
    
    const units = [
      { value: 1e12, symbol: 'T' },
      { value: 1e9, symbol: 'B' },
      { value: 1e6, symbol: 'M' },
      { value: 1e3, symbol: 'K' }
    ];
  
    for (const unit of units) {
      if (absNum >= unit.value) {
        const formatted = (absNum / unit.value).toFixed(precision);
        return `${sign}${formatted}${unit.symbol}`;
      }
    }
  
    return formatNumber(num);
  };
  
  /**
   * 분수로 변환 (근사값)
   * @param {number} decimal - 변환할 소수
   * @param {number} maxDenominator - 최대 분모값 (기본값: 1000)
   * @returns {string} 분수 문자열
   */
  export const formatFraction = (decimal, maxDenominator = 1000) => {
    if (decimal === 0) return '0';
    if (decimal === 1) return '1';
    
    let bestNumerator = 1;
    let bestDenominator = 1;
    let bestError = Math.abs(decimal - 1);
  
    for (let denominator = 1; denominator <= maxDenominator; denominator++) {
      const numerator = Math.round(decimal * denominator);
      const error = Math.abs(decimal - numerator / denominator);
      
      if (error < bestError) {
        bestNumerator = numerator;
        bestDenominator = denominator;
        bestError = error;
        
        if (error < 1e-10) break; // 충분히 정확함
      }
    }
  
    if (bestDenominator === 1) {
      return bestNumerator.toString();
    }
  
    // 분수 약분
    const gcd = greatestCommonDivisor(bestNumerator, bestDenominator);
    bestNumerator /= gcd;
    bestDenominator /= gcd;
  
    return `${bestNumerator}/${bestDenominator}`;
  };
  
  /**
   * 최대공약수 계산
   * @param {number} a 
   * @param {number} b 
   * @returns {number} 최대공약수
   */
  const greatestCommonDivisor = (a, b) => {
    return b === 0 ? a : greatestCommonDivisor(b, a % b);
  };
  
  /**
   * 통화 형식으로 포맷팅
   * @param {number} amount - 금액
   * @param {string} currency - 통화 코드 (기본값: 'KRW')
   * @param {string} locale - 로케일 (기본값: 'ko-KR')
   * @returns {string} 통화 형식 문자열
   */
  export const formatCurrency = (amount, currency = 'KRW', locale = 'ko-KR') => {
    try {
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currency,
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
      }).format(amount);
    } catch (error) {
      return `${formatNumber(amount)} ${currency}`;
    }
  };
  
  /**
   * 백분율로 포맷팅
   * @param {number} decimal - 소수 (0.1 = 10%)
   * @param {number} precision - 소수점 자리수 (기본값: 1)
   * @returns {string} 백분율 문자열
   */
  export const formatPercentage = (decimal, precision = 1) => {
    return `${(decimal * 100).toFixed(precision)}%`;
  };
  
  /**
   * 파일 크기 포맷팅
   * @param {number} bytes - 바이트 크기
   * @param {number} precision - 정밀도 (기본값: 1)
   * @returns {string} 파일 크기 문자열
   */
  export const formatFileSize = (bytes, precision = 1) => {
    if (bytes === 0) return '0 B';
    
    const units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'];
    const base = 1024;
    const unitIndex = Math.floor(Math.log(bytes) / Math.log(base));
    const size = bytes / Math.pow(base, unitIndex);
    
    return `${size.toFixed(precision)} ${units[unitIndex]}`;
  };
  
  /**
   * 시간 간격을 사람이 읽기 쉬운 형태로 포맷팅
   * @param {number} milliseconds - 밀리초
   * @returns {string} 시간 간격 문자열
   */
  export const formatTimeAgo = (milliseconds) => {
    const seconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    const months = Math.floor(days / 30);
    const years = Math.floor(days / 365);
  
    if (years > 0) return `${years}년 전`;
    if (months > 0) return `${months}개월 전`;
    if (days > 0) return `${days}일 전`;
    if (hours > 0) return `${hours}시간 전`;
    if (minutes > 0) return `${minutes}분 전`;
    return `${seconds}초 전`;
  };
  
  /**
   * 전화번호 포맷팅 (한국 형식)
   * @param {string} phoneNumber - 전화번호
   * @returns {string} 포맷팅된 전화번호
   */
  export const formatPhoneNumber = (phoneNumber) => {
    const cleaned = phoneNumber.replace(/\D/g, '');
    
    if (cleaned.length === 11) {
      // 010-1234-5678
      return cleaned.replace(/(\d{3})(\d{4})(\d{4})/, '$1-$2-$3');
    } else if (cleaned.length === 10) {
      // 02-123-4567 또는 031-123-4567
      if (cleaned.startsWith('02')) {
        return cleaned.replace(/(\d{2})(\d{3,4})(\d{4})/, '$1-$2-$3');
      } else {
        return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
      }
    }
    
    return phoneNumber; // 포맷팅 불가능한 경우 원본 반환
  };
  
  /**
   * 신용카드 번호 포맷팅
   * @param {string} cardNumber - 카드번호
   * @returns {string} 포맷팅된 카드번호
   */
  export const formatCardNumber = (cardNumber) => {
    const cleaned = cardNumber.replace(/\D/g, '');
    return cleaned.replace(/(.{4})/g, '$1 ').trim();
  };
  
  /**
   * 문자열 말줄임표 처리
   * @param {string} text - 원본 텍스트
   * @param {number} maxLength - 최대 길이
   * @param {string} ellipsis - 말줄임표 (기본값: '...')
   * @returns {string} 처리된 텍스트
   */
  export const truncateText = (text, maxLength, ellipsis = '...') => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength - ellipsis.length) + ellipsis;
  };
  
  /**
   * 카멜케이스를 읽기 쉬운 형태로 변환
   * @param {string} camelCase - 카멜케이스 문자열
   * @returns {string} 변환된 문자열
   */
  export const camelCaseToReadable = (camelCase) => {
    return camelCase
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, str => str.toUpperCase())
      .trim();
  };
  
  export default {
    formatNumber,
    formatScientific,
    formatCompact,
    formatFraction,
    formatCurrency,
    formatPercentage,
    formatFileSize,
    formatTimeAgo,
    formatPhoneNumber,
    formatCardNumber,
    truncateText,
    camelCaseToReadable
  };