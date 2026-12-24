import { Car, ClipboardList, HandCoins, ShieldCheck, Sofa, Trash2, Wallet, type LucideIcon } from 'lucide-react';

export interface ToolInfo {
  href: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

/** 요금·서류를 찾아보는 도구 */
export const LOOKUP_TOOLS: ToolInfo[] = [
  {
    href: '/tools/document-finder',
    icon: ClipboardList,
    title: '민원서류 진단기',
    description: '상황 선택 → 필요한 서류 목록과 발급 경로·수수료·유효기간을 한 화면에',
  },
  {
    href: '/tools/waste-fee',
    icon: Sofa,
    title: '대형폐기물 수수료 검색',
    description: '우리 동네 선택 → 소파·매트리스 등 버리는 비용 검색 (142개 시·군·구)',
  },
  {
    href: '/tools/trash-bag-price',
    icon: Trash2,
    title: '종량제봉투 가격 조회',
    description: '우리 동네 종량제봉투 가격을 규격별로 확인 (207개 시·군·구)',
  },
];

/** 금액을 계산하는 도구 */
export const CALCULATORS: ToolInfo[] = [
  {
    href: '/tools/car-tax-calculator',
    icon: Car,
    title: '자동차세 연납 계산기',
    description: '배기량·처음 등록한 시기 선택 → 연세액과 연납 공제액 계산 (차령 경감·교육세 반영)',
  },
  {
    href: '/tools/eitc-calculator',
    icon: HandCoins,
    title: '근로장려금 모의계산기',
    description: '가구 유형·총급여·재산 입력 → 점증·평탄·점감 구간 반영한 예상 지급액 계산',
  },
  {
    href: '/tools/insurance-calculator',
    icon: ShieldCheck,
    title: '4대보험 계산기',
    description: '월급 입력 → 2026년·2027년 요율을 골라 매달 떼는 금액 계산',
  },
  {
    href: '/tools/severance-calculator',
    icon: Wallet,
    title: '퇴직금 계산기',
    description: '입사일·퇴직일·3개월 임금 입력 → 상여금·연차수당 3/12 반영한 법정 퇴직금 계산',
  },
];

/** 도구 전체 목록 — 홈에서 사용 */
export const TOOLS: ToolInfo[] = [...LOOKUP_TOOLS, ...CALCULATORS];
