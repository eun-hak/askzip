export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://askzip.kr';

export const SITE_NAME = '애스크집';

export const SITE_SUBTITLE = '민원서류·세금·지원금 생활 가이드';

export const SITE_TITLE = `${SITE_NAME} | ${SITE_SUBTITLE}`;

export const SITE_DESCRIPTION =
  '애스크집은 민원서류 발급, 세금 납부, 지원금 신청, 생활 조회 서비스를 쉽게 정리하는 생활 행정 가이드입니다.';

export const SITE_EMAIL = 'contact@askzip.kr';

// 저자 필명. 다른 이름을 원하면 이 상수 하나만 바꾸면 글 상단 저자 표기,
// JSON-LD author, 사이트 소개 프로필에 모두 반영됩니다.
// 주의: 글마다 다른 가짜 저자를 배정하지 말 것 — 실체 없는 복수 저자 페르소나는
// Google이 기만 신호로 판정하는 대표 패턴. 필명은 1개를 일관되게 사용합니다.
export const AUTHOR_NAME = '집지기';

export const AUTHOR_BIO =
  '애스크집을 만들고 운영합니다. 민원서류·세금·지원금 안내를 공공기관 자료에서 찾아 한곳에 정리합니다. 절차와 함께 헷갈리기 쉬운 선택과 자주 막히는 상황을 적습니다.';

/**
 * 소개·정책 페이지의 날짜. 그 페이지의 내용을 실제로 고친 날에만 바꿉니다.
 * 사이트맵의 수정일도 여기서 읽습니다.
 */
export const PAGE_DATES = {
  about: { modified: '2026-12-24' },
  contact: { modified: '2026-06-16' },
  privacy: { effective: '2026-06-16', modified: '2026-12-24' },
  terms: { effective: '2026-07-07', modified: '2026-12-24' },
  disclaimer: { effective: '2026-07-07', modified: '2026-07-07' },
} as const;

/** '2026-12-24' → '2026년 12월 24일' */
export function koreanDate(date: string): string {
  const [y, m, d] = date.split('-').map(Number);
  return `${y}년 ${m}월 ${d}일`;
}

/** 정부·공공기관 비연계 고지 (AdSense·신뢰도) */
export const SITE_DISCLAIMER =
  '정부·공공기관과 무관한 개인 사이트입니다. 공공기관 공식 자료를 바탕으로 생활 행정 정보를 정리합니다. 정책과 절차는 변경될 수 있으므로 주요 신청 전에는 해당 기관의 최신 공지를 함께 확인해 주세요.';
