// Simple schematic palm diagrams (not medical). Uses site CSS variables for light/dark friendly strokes.

const wrap = (id, title, desc, inner) =>
  `<figure class="palm-diagram" role="img" aria-labelledby="${id}-t" aria-describedby="${id}-d">
  <figcaption class="sr-only" id="${id}-t">${title}</figcaption>
  <span class="sr-only" id="${id}-d">${desc}</span>
  <svg viewBox="0 0 200 260" width="200" height="260" focusable="false" aria-hidden="true">
    <title>${title}</title>
    <desc>${desc}</desc>
    <path class="palm-outline" d="M55 48 C45 78 38 118 40 158 C42 198 55 228 78 238 C102 248 128 244 148 228 C168 212 176 182 172 142 C168 102 158 72 142 52 C126 32 98 28 78 36 C68 40 60 44 55 48 Z" fill="var(--palm-fill,#ffffff08)" stroke="var(--palm-stroke,#b9a7ff88)" stroke-width="2"/>
    ${inner}
  </svg>
  <p class="palm-diagram-cap">${title}</p>
</figure>`;

const L = (d, w = 3.5) =>
  `<path class="palm-line-highlight" d="${d}" fill="none" stroke="var(--palm-line,#ffd36e)" stroke-width="${w}" stroke-linecap="round"/>`;

export const PALM_DIAGRAMS = {
  life: wrap(
    'pd-life',
    '생명선 위치 (엄지 뿌리에서 손목 쪽으로 큰 호)',
    '엄지와 검지 사이에서 시작해 엄지 두둑을 감싸 손목 방향으로 내려가는 곡선.',
    L('M118 72 C 108 95 95 135 88 175 C 82 205 78 225 76 235')
  ),
  head: wrap(
    'pd-head',
    '두뇌선 위치 (손바닥을 가로지르는 선)',
    '엄지 쪽에서 시작해 손바닥 위쪽을 가로질러 나가는 선.',
    L('M95 88 C 120 92 155 96 168 100')
  ),
  heart: wrap(
    'pd-heart',
    '감정선 위치 (솀가락 아래 가로선)',
    '소지 아래에서 시작해 검지 또는 중지 쪽으로 가로질러 가는 선.',
    L('M52 108 C 90 104 130 108 158 118')
  ),
  fate: wrap(
    'pd-fate',
    '운명선 위치 (손목에서 중지 아래로 세로선)',
    '손목 부근에서 시작해 손바닥 중앙을 세로로 올라가 중지 아래를 향하는 선.',
    L('M108 228 C 108 198 110 158 112 118 C 113 98 114 82 115 72')
  ),
  sun: wrap(
    'pd-sun',
    '태양선 위치 (약지 아래에서 위로 세로)',
    '약지(네 번째 손가락) 아래 태양구에서 시작해 약지 방향으로 세로로 올라가는 선.',
    L('M138 118 C 136 98 134 78 132 62')
  ),
  'sun-line': wrap(
    'pd-sun-line',
    '태양선 위치 (약지 아래에서 위로 세로)',
    '약지(네 번째 손가락) 아래 태양구에서 시작해 약지 방향으로 세로로 올라가는 선.',
    L('M138 118 C 136 98 134 78 132 62')
  ),
  marriage: wrap(
    'pd-marriage',
    '결혼선 위치 (새끼손가락 아래 짧은 가로선)',
    '새끼손가락 밑 가장자리에 감정선과 평행한 짧은 가로 주름.',
    L('M48 132 L 78 130 M 52 142 L 72 141')
  ),
  'marriage-line': wrap(
    'pd-marriage-line',
    '결혼선 위치 (새끼손가락 아래 짧은 가로선)',
    '새끼손가락 밑 가장자리에 감정선과 평행한 짧은 가로 주름.',
    L('M48 132 L 78 130 M 52 142 L 72 141')
  ),
  'mercury-line': wrap(
    'pd-mercury-line',
    '재물선(수성선) 위치 (새끼 아래에서 위로)',
    '새끼손가락 아래 수성구에서 시작해 손바닥 중앙 쪽으로 곡선을 그리며 올라가는 선.',
    L('M58 148 C 70 138 88 125 105 112 C 112 104 114 92 113 82')
  ),
  mounts: wrap(
    'pd-mounts',
    '손바닥 언덕(부위) 개략도',
    '엄지 아래 금성구, 검지 아래 화성구, 중지 아래 목성구, 약지 아래 태양구, 새끼 아래 수성구.',
    `<circle cx="88" cy="118" r="14" fill="none" stroke="var(--palm-mount,#6ee7c8)" stroke-width="1.5" opacity=".85"/>
     <circle cx="108" cy="78" r="12" fill="none" stroke="var(--palm-mount,#6ee7c8)" stroke-width="1.5" opacity=".85"/>
     <circle cx="132" cy="72" r="12" fill="none" stroke="var(--palm-mount,#6ee7c8)" stroke-width="1.5" opacity=".85"/>
     <circle cx="152" cy="88" r="11" fill="none" stroke="var(--palm-mount,#6ee7c8)" stroke-width="1.5" opacity=".85"/>
     <circle cx="56" cy="118" r="11" fill="none" stroke="var(--palm-mount,#6ee7c8)" stroke-width="1.5" opacity=".85"/>`
  ),
  beginner: wrap(
    'pd-beginner',
    '4대 기본선 한눈에',
    '생명선 호, 두뇌선과 감정선 가로선, 운명선 세로선의 대략적 위치.',
    `${L('M118 72 C 108 95 95 135 88 175 C 82 205 78 225 76 235', 2.5)}
     ${L('M95 88 C 120 92 155 96 168 100', 2.5)}
     ${L('M52 108 C 90 104 130 108 158 118', 2.5)}
     ${L('M108 228 C 108 198 110 158 112 118', 2.5)}`
  ),
};