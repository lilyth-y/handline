// 전자상거래법 사업자 정보 (통신판매업 신고번호는 신고 완료 후 값만 교체).
export const BUSINESS_INFO = {
  companyName: '엠박스 주식회사',
  representative: '손영민',
  businessRegistrationNumber: '475-88-03683',
  /** @type {string} 통신판매업 신고번호 — 신고 완료 후 교체 */
  mailOrderReportNumber: '[신고번호]',
  address: '경기도 오산시 한신대길 137 창업보육센터 2층 9210호',
  phone: '010-3740-2143',
  email: 'sonny@mbox.solutions',
  /** 사업자정보확인 링크 — 국세청 사업자조회 등 URL로 교체 가능 */
  businessVerifyUrl: '[사업자정보확인 링크]',
};

export function formatBusinessFooterHtml(info = BUSINESS_INFO) {
  const report = info.mailOrderReportNumber;
  const verify = info.businessVerifyUrl.startsWith('http')
    ? `<a class="link" href="${info.businessVerifyUrl}" target="_blank" rel="noopener noreferrer">사업자정보확인</a>`
    : `<span class="placeholder">${info.businessVerifyUrl}</span>`;
  return [
    `상호 ${info.companyName}`,
    `대표 ${info.representative}`,
    `사업자등록번호 ${info.businessRegistrationNumber}`,
    `통신판매업신고번호 ${report}`,
    `주소 ${info.address}`,
    `전화 ${info.phone}`,
    `이메일 <a class="link" href="mailto:${info.email}">${info.email}</a>`,
    verify,
  ].join(' · ');
}