// Rich paid reading from the same analysis snapshot as the free result (rules-based, no LLM).
// Shared by Vercel API (authoritative) and optional client preview.

const TYPE_INTRO = {
  gold: '황금 기운이 손금 곳곳에 스며 있는 재물 여우예요. 실속과 저축, 기회를 붙잡는 감각이 돋보이는 타입입니다.',
  fire: '불꽃처럼 타오르는 추진력! 정열 여우는 뜻을 세우면 올인하는 에너지가 강해요.',
  moon: '달빛처럼 섬세하고 감각적인 달 여우. 주변 기운을 읽는 능력이 뛰어납니다.',
  star: '별빛 여우는 재능과 인지도가 함께 자라는 타입. 무대에 서면 빛이 모이는 손금이에요.',
  wind: '바람 여우는 변화에 민첩하고 호기심이 넘쳐요. 새로운 길을 시도하는 데 두려움이 적습니다.',
  sun: '태양손 리더 여우! 주도권과 책임감이 함께 자라는 손금, 팀을 이끄는 기운이 있어요.',
  cloud: '구름 여우는 상상력과 여유가 공존해요. 일과 삶의 균형을 중시합니다.',
  flower: '꽃잎손 인기 여우는 매력과 인연이 풍성한 타입. 사람 사이를 부드럽게 잇는 손금이에요.',
  rock: '바위 여우는 끈기와 신뢰가 단단해요. 한 번 뿌리내리면 쉽게 흔들리지 않습니다.',
  wave: '파도 여우는 감정의 파동이 크고 공감 능력이 뛰어나요. 흐름에 맞추는 지혜가 있습니다.',
  lightning: '번개 여우는 순발력과 결단이 빠른 타입. 기회를 놓치지 않는 손금이에요.',
  galaxy: '은하손 행운 여우는 여러 운이 고르게 열려 있어요. 조화와 균형이 삶의 키워드입니다.',
};

const LUCK_LABEL = { wealth: '재물', love: '연애', health: '건강', career: '직업' };

const LUCK_ADVICE = {
  wealth: [
    '작은 지출부터 기록해 보세요. 황금빛 기운은 꾸준함에서 커집니다.',
    '수입원을 하나 추가하는 시기가 좋아요. 부업·스킬 업그레이드를 검토해 보세요.',
    '큰 지출은 하루 미룬 뒤 결정하면 후회가 줄어듭니다.',
  ],
  love: [
    '상대의 말을 끝까지 듣는 습관이 인연을 깊게 만듭니다.',
    '표현은 짧아도 진심이 담길 때 매력이 배가됩니다.',
    '혼자만의 시간을 지키면 관계의 질이 올라갑니다.',
  ],
  health: [
    '수면 리듬을 먼저 잡으세요. 손금의 활력은 휴식에서 회복됩니다.',
    '가벼운 스트레칭이 하루 컨디션을 바꿉니다.',
    '무리한 다이어트보다 식사 시간 규칙이 더 중요해요.',
  ],
  career: [
    '맡은 일의 마무리 퀄리티가 다음 기회를 부릅니다.',
    '네트워킹보다 한 명과 깊게 신뢰 쌓기가 유리한 시기예요.',
    '배움에 투자하면 3~6개월 뒤 성과로 돌아옵니다.',
  ],
};

function hashSeed(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

function pick(arr, seed) {
  return arr[seed % arr.length];
}

function starsNarrative(stars) {
  if (stars >= 5) return '기운이 매우 강하게 열려 있어요. 지금은 적극적으로 움직일 때입니다.';
  if (stars >= 4) return '무난히 좋은 흐름. 작은 선택을 잘하면 더 커질 수 있어요.';
  if (stars >= 3) return '평균 이상의 균형. 무리하지 않으면서 차곡차곡 쌓는 게 좋아요.';
  if (stars >= 2) return '조금 조심할 구간. 습관 하나만 바꿔도 분위기가 달라집니다.';
  return '잠시 숨 고르기 시기. 휴식과 정리가 다음 도약을 만듭니다.';
}

function featHint(lines, key) {
  const L = lines?.[key];
  if (!L || L.present === false) return null;
  const bits = [];
  if (L.length != null) bits.push(`길이 ${L.length}`);
  if (L.clarity != null) bits.push(`선명도 ${L.clarity}`);
  if (L.branches != null && L.branches > 0) bits.push(`가지 ${L.branches}`);
  return bits.length ? bits.join(', ') : null;
}

/**
 * @param {{ type_id: string, stars?: Record<string, number>, features?: { lines?: object, relations?: object } }} snapshot
 */
export function generateDetailedReading(snapshot) {
  const typeId = snapshot.type_id;
  const stars = snapshot.stars || {};
  const lines = snapshot.features?.lines || {};
  const seed = hashSeed(JSON.stringify({ typeId, stars }));

  const sections = ['wealth', 'love', 'health', 'career'].map((k, i) => {
    const s = Number(stars[k]) || 3;
    const label = LUCK_LABEL[k];
    const hint = k === 'wealth' ? featHint(lines, 'fate') || featHint(lines, 'head')
      : k === 'love' ? featHint(lines, 'heart')
        : k === 'health' ? featHint(lines, 'life')
          : featHint(lines, 'fate') || featHint(lines, 'head');
    return {
      key: k,
      label,
      stars: s,
      narrative: starsNarrative(s),
      measure: hint ? `손금 측정 참고: ${hint}` : '손금 패턴을 바탕으로 한 상징적 해석이에요.',
      deep: `${label} 운은 ${s}점대 흐름입니다. 무료 풀이보다 시기·습관·관계맥을 더 세밀하게 짚어 드릴게요. ${pick(LUCK_ADVICE[k], seed + i)}`,
      timing: `호아 도사가 본 ${pick(['봄', '여름', '가을', '겨울'], seed + i)}철 전후에 작은 변화의 기운이 있습니다. 중요한 결정은 한 밤 자고 내려보세요.`,
    };
  });

  return {
    version: 1,
    type_id: typeId,
    title: '연애·재물·직업·건강 심층 풀이',
    generated_at: new Date().toISOString(),
    overview: TYPE_INTRO[typeId] || '당신만의 손금 패턴으로 깊이 읽어 본 상세 풀이입니다.',
    sections,
    footer: '본 상세 풀이는 전통 손금 이야기를 재미로 풀어 쓴 디지털 콘텐츠입니다. 의료·법률·투자 조언이 아니며, 중요한 결정은 전문가와 상의하세요.',
  };
}

export function readingToHtml(reading) {
  const sec = reading.sections.map((s) => `
    <section class="paid-sec" data-luck="${s.key}">
      <h3>${s.label} <span class="paid-stars">${'★'.repeat(s.stars)}${'☆'.repeat(5 - s.stars)}</span></h3>
      <p class="paid-narr">${s.narrative}</p>
      <p class="paid-measure">${s.measure}</p>
      <p class="paid-deep">${s.deep}</p>
      <p class="paid-time"><em>시기 힌트</em> ${s.timing}</p>
    </section>`).join('');
  return `
    <article class="paid-reading">
      <h2>${reading.title}</h2>
      <p class="paid-overview">${reading.overview}</p>
      ${sec}
      <p class="paid-foot fine">${reading.footer}</p>
    </article>`;
}