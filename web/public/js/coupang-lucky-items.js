// Coupang Partners — 여우 유형별 행운 아이템 (2–3개씩). URL 은 파트너스 링크로 교체.
// 표시: ENABLE_COUPANG_LUCKY_ITEMS env → /api/config 의 coupangLucky (기본 OFF).

export const COUPANG_DISCLOSURE =
  '이 포스팅은 쿠팡 파트너스 활동의 일환으로, 이에 따른 일정액의 수수료를 제공받습니다.';

const item = (name, url = '') => ({ name, url: String(url).trim() });

export const LUCKY_ITEMS_BY_FOX = {
  gold: [
    item('황금손 재물여우 행운 황금 부적 키링', ''),
    item('재물운 테이블 미니 돈나무', ''),
    item('실속형 가계부 다이어리', ''),
  ],
  fire: [
    item('불꽃 여우 동기부여 무드등', ''),
    item('집중력 향상 아로마 오일 세트', ''),
  ],
  moon: [
    item('달빛 감성 무드 캔들', ''),
    item('수면 품질 체크 베개', ''),
    item('감성 일기장 세트', ''),
  ],
  star: [
    item('스타 여우 반짝이 포토존 조명', ''),
    item('SNS 촬영용 미니 삼각대', ''),
  ],
  wind: [
    item('바람 여우 휴대용 미니 선풍기', ''),
    item('여행용 압축 파우치 세트', ''),
    item('라이트 백팩', ''),
  ],
  sun: [
    item('태양손 리더 여우 명함 지갑', ''),
    item('회의용 보이스레코더', ''),
    item('데일리 플래너 보드', ''),
  ],
  cloud: [
    item('구름 여우 안락 블랭킷', ''),
    item('홈카페 드립 세트', ''),
  ],
  flower: [
    item('꽃잎손 인기여우 향수 미니어처', ''),
    item('선물용 고급 손수건 세트', ''),
    item('친구와 나눠 먹기 좋은 티백 세트', ''),
  ],
  rock: [
    item('바위 여우 각 잡힌 책꽂이', ''),
    item('내구성 강화 다이어리', ''),
  ],
  wave: [
    item('파도 여우 릴렉스 족욕기', ''),
    item('감정 정리 위한 컬러펜 세트', ''),
  ],
  lightning: [
    item('번개 여우 고속 충전기', ''),
    item('미니 휴대용 계산기+메모장', ''),
    item('즉석 각오 랜덤 박스 키트', ''),
  ],
  galaxy: [
    item('은하손 행운여우 은하수 무드등', ''),
    item('균형 잡힌 생활 습관 체크리스트', ''),
    item('호리병박 모양 보틀', ''),
  ],
};