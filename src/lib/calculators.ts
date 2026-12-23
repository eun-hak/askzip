/**
 * 계산기 산식·요율 상수.
 *
 * 요율은 법령·기관 고시로 바뀝니다. 바뀌면 이 파일의 표만 고치면
 * 계산기 화면과 결과 표기에 함께 반영됩니다. 값 옆의 근거도 함께 고치세요.
 * 고친 뒤에는 `npm test`로 법령 산식 예시와 맞는지 확인합니다.
 */

/** 한국 날짜 (yyyy-mm-dd) */
export function todayInSeoul(now: Date = new Date()): string {
  return new Date(now.getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

export function formatKrw(value: number): string {
  return value.toLocaleString('ko-KR');
}

// ── 자동차세 (비영업용 승용, 지방세법 제127조·제128조) ──────────────

/** 배기량 cc당 세율 (비영업용 승용, 지방세법 제127조 제1항 제1호) */
export function carTaxPerCc(cc: number): number {
  if (cc <= 1000) return 80;
  if (cc <= 1600) return 140;
  return 200;
}

/** 전기차 등 「그 밖의 승용자동차」 연세액 (비영업용, 지방교육세 제외) */
export const EV_BASE_TAX = 100_000;

/** 처음 등록한 시기: 1~6월이면 first, 7~12월이면 second */
export type RegisteredHalf = 'first' | 'second';

/**
 * 상·하반기분에 각각 쓰는 차령 (지방세법 시행령 제122조 제2항).
 * 차령은 연식이 아니라 차령기산일로 센다. 만든 해에 등록한 차의 기산일은 처음 등록한 날이다
 * (자동차관리법 시행령 제3조). 기산일이 7~12월이면 상반기분 차령이 한 살 적다.
 */
export function carAgeByHalf(
  taxYear: number,
  registeredYear: number,
  registeredHalf: RegisteredHalf
): { first: number; second: number } {
  const second = taxYear - registeredYear + 1;
  return { first: registeredHalf === 'first' ? second : second - 1, second };
}

/** 차령 경감률(%): 3년째부터 5%p씩, 12년째부터 50% (지방세법 제127조 제1항 제2호) */
export function carAgeReductionPercent(carAge: number): number {
  if (carAge < 3) return 0;
  return (Math.min(carAge, 12) - 2) * 5;
}

export type PrepayMonth = 'jan' | 'mar' | 'jun' | 'sep';

/**
 * 연납 공제에 쓰는 이자율 5% (지방세법 시행령 제125조 제6항).
 * 시행령이 바뀌면 이 값도 바뀐다.
 */
const PREPAY_RATE_PERCENT = 5;

function isLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

export interface CarTaxResult {
  /** 자동차세 본세 (경감 반영, 연간) */
  baseTax: number;
  /** 지방교육세 (연간, 본세의 30%) */
  educationTax: number;
  /** 연세액 합계 */
  yearlyTotal: number;
  /** 상반기분·하반기분 차령 경감률 (%) */
  reductionPercent: { first: number; second: number };
  /** 연납 공제액 */
  prepayDiscount: number;
  /** 상반기분 (지방교육세 포함) */
  firstHalfTotal: number;
  /** 연납하는 달에 내는 금액. 9월에는 하반기분만 낸다 (상반기분은 6월에 고지된다) */
  prepayTotal: number;
}

export function calcCarTax(params: {
  cc: number; // 0이면 전기차 등 배기량 없는 차량
  taxYear: number;
  registeredYear: number;
  registeredHalf: RegisteredHalf;
  prepayMonth: PrepayMonth;
}): CarTaxResult {
  const { cc, taxYear, registeredYear, registeredHalf, prepayMonth } = params;

  // 차령 경감은 배기량으로 매기는 차에만 있다.
  const age = carAgeByHalf(taxYear, registeredYear, registeredHalf);
  const reductionPercent =
    cc > 0
      ? { first: carAgeReductionPercent(age.first), second: carAgeReductionPercent(age.second) }
      : { first: 0, second: 0 };

  // 각 기분세액 = 연세액/2 × (1 - 경감률). 소수 오차를 피하려고 200으로 나누기 전까지 정수로 둔다.
  const rawYearly = cc > 0 ? cc * carTaxPerCc(cc) : EV_BASE_TAX;
  const firstHalf200 = rawYearly * (100 - reductionPercent.first);
  const secondHalf200 = rawYearly * (100 - reductionPercent.second);

  const baseTax = Math.floor((firstHalf200 + secondHalf200) / 200);
  const educationTax = Math.floor((baseTax * 30) / 100);
  const yearlyTotal = baseTax + educationTax;

  /**
   * 연납 공제 (지방세법 제128조 제3항, 시행령 제125조 제3항).
   * 1·3월은 납부기한 다음 날부터 12월 31일까지의 날 수로, 6·9월은 하반기분 세액으로 계산한다.
   */
  const daysInYear = isLeapYear(taxYear) ? 366 : 365;
  const secondHalfTotal = (secondHalf200 * 130) / (200 * 100);
  const discountBase: Record<PrepayMonth, number> = {
    jan: (yearlyTotal * (daysInYear - 31)) / daysInYear, // 2월 1일 ~ 12월 31일
    mar: (yearlyTotal * 275) / daysInYear, // 4월 1일 ~ 12월 31일
    jun: secondHalfTotal, // 하반기분 전부
    sep: (secondHalfTotal * 92) / 184, // 10월 1일 ~ 12월 31일
  };
  const prepayDiscount = Math.floor((discountBase[prepayMonth] * PREPAY_RATE_PERCENT) / 100);
  const firstHalfTotal = yearlyTotal - Math.floor(secondHalfTotal);
  const dueBeforeDiscount = prepayMonth === 'sep' ? yearlyTotal - firstHalfTotal : yearlyTotal;

  return {
    baseTax,
    educationTax,
    yearlyTotal,
    reductionPercent,
    prepayDiscount,
    firstHalfTotal,
    prepayTotal: dueBeforeDiscount - prepayDiscount,
  };
}

// ── 근로장려금 (조세특례제한법 제100조의3·제100조의5·제100조의7) ──────

export type HouseholdType = 'single' | 'singleIncome' | 'dualIncome';

/** 점증 끝, 평탄 끝, 점감 끝(총소득 기준금액), 최대지급액 (만원) */
export interface EitcBracket {
  riseEnd: number;
  flatEnd: number;
  phaseOutEnd: number;
  maxAmount: number;
}

export interface EitcPeriod {
  id: string;
  /** 어느 신청에 쓰는 기준인지 */
  label: string;
  /** 재산 기준일 (5월 정기 신청과 최종 정산). 3·9월 반기 신청은 그 전해 6월 1일로 먼저 판정한다 */
  assetDate: string;
  brackets: Record<HouseholdType, EitcBracket>;
}

export const EITC_PERIODS: EitcPeriod[] = [
  {
    id: 'income-2026',
    label: '2026년 소득 (2027년 3월·5월 신청)',
    assetDate: '2026년 6월 1일',
    brackets: {
      single: { riseEnd: 400, flatEnd: 900, phaseOutEnd: 2200, maxAmount: 165 },
      singleIncome: { riseEnd: 700, flatEnd: 1400, phaseOutEnd: 3200, maxAmount: 285 },
      dualIncome: { riseEnd: 800, flatEnd: 1700, phaseOutEnd: 4400, maxAmount: 330 },
    },
  },
  {
    // 2026-12-22 공포, 2027-01-01 시행 개정 조세특례제한법. 2027년에 번 소득부터 적용(부칙 제61조)
    id: 'income-2027',
    label: '2027년 소득 (2027년 9월부터 신청)',
    assetDate: '2027년 6월 1일',
    brackets: {
      single: { riseEnd: 400, flatEnd: 900, phaseOutEnd: 2600, maxAmount: 180 },
      singleIncome: { riseEnd: 700, flatEnd: 1400, phaseOutEnd: 3700, maxAmount: 310 },
      dualIncome: { riseEnd: 800, flatEnd: 1800, phaseOutEnd: 5200, maxAmount: 360 },
    },
  },
];

/** 재산 구간: 1.7억 이상 ~ 2.4억 미만이면 50% 감액, 2.4억 이상이면 지급 제외 */
export const EITC_ASSET_HALF = 17_000; // 만원
export const EITC_ASSET_LIMIT = 24_000; // 만원

/** 맞벌이는 부부가 각각 300만원 이상이어야 하므로 합산이 600만원보다 적을 수 없다 (제100조의3 제5항 제3호) */
export const EITC_DUAL_MIN = 600; // 만원

export interface EitcResult {
  /** 산정액 (만원, 재산 감액 반영 전) */
  baseAmount: number;
  /** 재산 감액과 소액 규칙까지 반영한 예상액 (만원) */
  finalAmount: number;
  /** 어떤 구간인지. notDual은 맞벌이를 골랐지만 합산이 600만원 미만인 경우 */
  zone: 'rise' | 'flat' | 'phaseOut' | 'over' | 'notDual';
  /** 재산 50% 감액 적용 여부 */
  assetHalved: boolean;
  /** 재산 초과로 지급 제외 여부 */
  assetExcluded: boolean;
  /** 소액 규칙: raised는 10만원·3만원으로 올려 지급, dropped는 1만 5천원 미만이라 지급 없음 */
  smallAmountRule: 'raised' | 'dropped' | null;
}

export function calcEitc(params: {
  period: EitcPeriod;
  household: HouseholdType;
  totalSalary: number; // 총급여액 등 (만원)
  assets: number; // 가구원 재산 합계 (만원)
}): EitcResult {
  const { period, household, totalSalary, assets } = params;
  const b = period.brackets[household];

  let baseAmount = 0;
  let zone: EitcResult['zone'];
  if (household === 'dualIncome' && totalSalary < EITC_DUAL_MIN) {
    zone = 'notDual';
  } else if (totalSalary >= b.phaseOutEnd) {
    zone = 'over';
  } else if (totalSalary < b.riseEnd) {
    zone = 'rise';
    baseAmount = (totalSalary / b.riseEnd) * b.maxAmount;
  } else if (totalSalary < b.flatEnd) {
    zone = 'flat';
    baseAmount = b.maxAmount;
  } else {
    zone = 'phaseOut';
    baseAmount =
      ((b.phaseOutEnd - totalSalary) / (b.phaseOutEnd - b.flatEnd)) * b.maxAmount;
  }

  const assetExcluded = assets >= EITC_ASSET_LIMIT;
  const assetHalved = !assetExcluded && assets >= EITC_ASSET_HALF;

  let finalAmount = baseAmount;
  if (assetExcluded) finalAmount = 0;
  else if (assetHalved) finalAmount = baseAmount * 0.5;

  // 소액 규칙 (제100조의7 제3항): 1만 5천원 미만은 없는 것으로 하고,
  // 점증 구간의 10만원 미만은 10만원, 점감 구간의 3만원 미만은 3만원으로 결정한다.
  let smallAmountRule: EitcResult['smallAmountRule'] = null;
  if (finalAmount > 0 && finalAmount < 1.5) {
    finalAmount = 0;
    smallAmountRule = 'dropped';
  } else if (zone === 'rise' && finalAmount >= 1.5 && finalAmount < 10) {
    finalAmount = 10;
    smallAmountRule = 'raised';
  } else if (zone === 'phaseOut' && finalAmount >= 1.5 && finalAmount < 3) {
    finalAmount = 3;
    smallAmountRule = 'raised';
  }

  return {
    baseAmount: Math.round(baseAmount * 10) / 10,
    finalAmount: Math.round(finalAmount * 10) / 10,
    zone,
    assetHalved,
    assetExcluded,
    smallAmountRule,
  };
}

// ── 4대보험 (근로자 부담분) ─────────────────────────────────────────

/**
 * 요율은 적용 시작일로 고른다. 국민연금 상·하한은 해마다 7월에, 나머지는 1월에 바뀐다.
 * 소수로 곱하면 10원이 사라지는 오차가 생기므로 요율을 10만분율 정수로 적는다 (4.75% → 4750).
 */
export interface InsurancePeriod {
  id: string;
  /** 적용 시작일 (yyyy-mm-dd) */
  from: string;
  label: string;
  /** 국민연금 */
  pension: number;
  /** 국민연금 기준소득월액 하한·상한 (원) */
  pensionMinBase: number;
  pensionMaxBase: number;
  /** 건강보험 */
  health: number;
  /** 장기요양보험: 건강보험료에 곱하는 비율 */
  longTermCare: number;
  /** 고용보험(실업급여) */
  employment: number;
  /** 아직 확정을 확인하지 못한 값이 있을 때 화면에 함께 보여 줄 말 */
  pendingNote?: string;
}

export const INSURANCE_PERIODS: InsurancePeriod[] = [
  {
    id: '2027-01',
    from: '2027-01-01',
    label: '2027년 1~6월',
    pension: 5000, // 총 10% (국민연금법 제88조, 2033년 13%까지 해마다 0.5%p)
    pensionMinBase: 410_000,
    pensionMaxBase: 6_590_000,
    health: 3595, // 총 7.19% 동결
    longTermCare: 13900, // 보건복지부 2026-12-22 발표
    employment: 1000, // 고용노동부 공고 제2026-450호 입법예고
    pendingNote:
      '고용보험 1%는 2026년 9월에 입법예고된 예정 요율입니다. 그대로 확정되지 않으면 0.9%로 계산해야 합니다.',
  },
  {
    id: '2026-07',
    from: '2026-07-01',
    label: '2026년 7~12월',
    pension: 4750, // 총 9.5%
    pensionMinBase: 410_000, // 2026-07 ~ 2027-06
    pensionMaxBase: 6_590_000,
    health: 3595, // 총 7.19%
    longTermCare: 13140,
    employment: 900,
  },
  {
    id: '2026-01',
    from: '2026-01-01',
    label: '2026년 1~6월',
    pension: 4750,
    pensionMinBase: 400_000, // 2025-07 ~ 2026-06
    pensionMaxBase: 6_370_000,
    health: 3595,
    longTermCare: 13140,
    employment: 900,
  },
];

/** 그 날짜에 적용되는 요율 */
export function insurancePeriodAt(date: string): InsurancePeriod {
  return (
    INSURANCE_PERIODS.find((p) => p.from <= date) ??
    INSURANCE_PERIODS[INSURANCE_PERIODS.length - 1]
  );
}

/** 10만분율 요율을 화면 표기로 (4750 → '4.75%') */
export function formatRate(rate: number): string {
  return `${Number((rate / 1000).toFixed(3))}%`;
}

export interface InsuranceResult {
  pension: number;
  health: number;
  longTermCare: number;
  employment: number;
  total: number;
  netPay: number;
}

/** 금액 × 요율, 10원 미만 버림 */
function premium(amount: number, rate: number): number {
  return Math.floor((amount * rate) / 1_000_000) * 10;
}

export function calcInsurance(monthlySalary: number, period: InsurancePeriod): InsuranceResult {
  // 기준소득월액은 천원 미만을 버린 뒤 상·하한을 적용한다 (국민연금법 시행령 제5조)
  const pensionBase = Math.min(
    Math.max(Math.floor(monthlySalary / 1000) * 1000, period.pensionMinBase),
    period.pensionMaxBase
  );
  const pension = premium(pensionBase, period.pension);
  const health = premium(monthlySalary, period.health);
  const longTermCare = premium(health, period.longTermCare);
  const employment = premium(monthlySalary, period.employment);
  const total = pension + health + longTermCare + employment;

  return { pension, health, longTermCare, employment, total, netPay: monthlySalary - total };
}

// ── 퇴직금 (근로자퇴직급여 보장법, 근로기준법 평균임금) ──────────────

export interface SeveranceResult {
  /** 재직일수 (퇴직일 - 입사일) */
  serviceDays: number;
  /** 평균임금 산정 기간(퇴직 전 3개월)의 총 일수 */
  periodDays: number;
  /** 1일 평균임금 (원, 소수 둘째 자리까지) */
  avgDailyWage: number;
  /** 예상 퇴직금 (세전, 원) */
  severance: number;
  /** 계속근로 1년 이상 여부 */
  eligible: boolean;
}

/** 'yyyy-mm-dd'를 [년, 월, 일]로. 없는 날짜면 null */
function parseYmd(value: string): [number, number, number] | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!m) return null;
  const [year, month, day] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const date = new Date(Date.UTC(year, month - 1, day));
  return date.getUTCMonth() === month - 1 && date.getUTCDate() === day ? [year, month, day] : null;
}

/** 날짜를 하루 단위 번호로 바꾼다. 시간대와 무관하게 날 수를 뺄 수 있다 */
function dayNumber(year: number, month: number, day: number): number {
  return Date.UTC(year, month - 1, day) / 86_400_000;
}

/**
 * 평균임금 산정 기간의 첫날. 퇴직일의 석 달 전 같은 날이고, 그 달에 같은 날이 없으면
 * 그 달 마지막 날부터, 2월이면 3월 1일부터 센다 (고용노동부 퇴직금 계산기의 날짜 규칙).
 */
function averageWageStart(year: number, month: number, day: number): number {
  const startYear = month > 3 ? year : year - 1;
  const startMonth = month > 3 ? month - 3 : month + 9;
  const lastDay = new Date(Date.UTC(startYear, startMonth, 0)).getUTCDate();
  if (day <= lastDay) return dayNumber(startYear, startMonth, day);
  return startMonth === 2 ? dayNumber(startYear, 3, 1) : dayNumber(startYear, startMonth, lastDay);
}

/**
 * 퇴직금 = 1일 평균임금 × 30일 × (재직일수 ÷ 365)
 * 1일 평균임금 = (퇴직 전 3개월 임금총액 + 연간 상여금 × 3/12 + 전년도 연차수당 × 3/12)
 *              ÷ 퇴직 전 3개월 총일수
 * 퇴직일은 마지막 근무일의 다음 날이다.
 * 끝수는 고용노동부 퇴직금 계산기처럼 평균임금을 소수 둘째 자리로 올리고 퇴직금을 원 단위로 반올림한다.
 * 평균임금이 통상임금보다 낮으면 통상임금을 쓰는 규정은 이 계산기에서 다루지 않음(참고 고지).
 */
export function calcSeverance(params: {
  joinDate: string; // yyyy-mm-dd
  leaveDate: string; // yyyy-mm-dd (마지막 근무일 다음 날)
  threeMonthWages: number; // 퇴직 전 3개월 임금 총액 (원)
  annualBonus?: number; // 연간 상여금 총액 (원)
  annualLeavePay?: number; // 전년도 연차수당 (원)
}): SeveranceResult | null {
  const join = parseYmd(params.joinDate);
  const leave = parseYmd(params.leaveDate);
  if (!join || !leave) return null;

  const [leaveYear, leaveMonth, leaveDay] = leave;
  const joinDay = dayNumber(...join);
  const leaveDayNumber = dayNumber(leaveYear, leaveMonth, leaveDay);
  if (leaveDayNumber <= joinDay) return null;

  const serviceDays = leaveDayNumber - joinDay;
  const periodDays = leaveDayNumber - averageWageStart(leaveYear, leaveMonth, leaveDay);
  // 1년은 달력으로 센다(민법 제160조). 2023-03-01에 입사했으면 2024-03-01 퇴직부터 1년이다.
  const eligible = leaveDayNumber >= dayNumber(join[0] + 1, join[1], join[2]);

  const totalWages =
    params.threeMonthWages +
    ((params.annualBonus ?? 0) * 3) / 12 +
    ((params.annualLeavePay ?? 0) * 3) / 12;

  // 1원의 100분의 1 단위로 계산해 소수 오차를 피한다.
  const avgDailyCents = Math.ceil((totalWages * 100) / periodDays);
  const severance = eligible ? Math.round((avgDailyCents * 30 * serviceDays) / 36_500) : 0;

  return { serviceDays, periodDays, avgDailyWage: avgDailyCents / 100, severance, eligible };
}
