// 계산기 산식 시험. 실행: npm test (Node 22.18 이상)
// 기대 값은 법령 산식으로 따로 계산한 것이다. 요율·산식을 고치면 근거를 확인한 뒤 함께 고친다.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  calcCarTax,
  calcEitc,
  calcInsurance,
  calcSeverance,
  carAgeByHalf,
  carAgeReductionPercent,
  EITC_PERIODS,
  formatRate,
  INSURANCE_PERIODS,
  insurancePeriodAt,
  todayInSeoul,
} from '../src/lib/calculators.ts';

const insurance = (id) => INSURANCE_PERIODS.find((p) => p.id === id);
const eitc = (id) => EITC_PERIODS.find((p) => p.id === id);

test('한국 날짜로 바꾼다', () => {
  assert.equal(todayInSeoul(new Date('2026-12-31T14:59:59Z')), '2026-12-31');
  assert.equal(todayInSeoul(new Date('2026-12-31T15:00:00Z')), '2027-01-01');
});

test('4대보험: 날짜에 맞는 요율을 고른다', () => {
  assert.equal(insurancePeriodAt('2026-06-30').id, '2026-01');
  assert.equal(insurancePeriodAt('2026-07-01').id, '2026-07');
  assert.equal(insurancePeriodAt('2026-12-31').id, '2026-07');
  assert.equal(insurancePeriodAt('2027-01-01').id, '2027-01');
  assert.equal(insurancePeriodAt('2025-12-31').id, '2026-01'); // 표보다 앞선 날짜는 가장 오래된 기준
  assert.equal(formatRate(4750), '4.75%');
  assert.equal(formatRate(3595), '3.595%');
  assert.equal(formatRate(13900), '13.9%');
});

test('4대보험: 월급 300만 원', () => {
  assert.deepEqual(calcInsurance(3_000_000, insurance('2026-07')), {
    pension: 142_500,
    health: 107_850,
    longTermCare: 14_170,
    employment: 27_000,
    total: 291_520,
    netPay: 2_708_480,
  });
  assert.deepEqual(calcInsurance(3_000_000, insurance('2027-01')), {
    pension: 150_000,
    health: 107_850,
    longTermCare: 14_990,
    employment: 30_000,
    total: 302_840,
    netPay: 2_697_160,
  });
});

test('4대보험: 국민연금 상·하한과 천원 미만 버림', () => {
  assert.equal(calcInsurance(7_000_000, insurance('2026-01')).pension, 302_570); // 637만 × 4.75%
  assert.equal(calcInsurance(7_000_000, insurance('2026-07')).pension, 313_020); // 659만 × 4.75%
  assert.equal(calcInsurance(300_000, insurance('2026-01')).pension, 19_000); // 40만 × 4.75%
  assert.equal(calcInsurance(300_000, insurance('2026-07')).pension, 19_470); // 41만 × 4.75%
  assert.equal(calcInsurance(3_456_789, insurance('2026-07')).pension, 164_160); // 345만 6천 × 4.75%
});

test('4대보험: 소수 오차로 10원이 사라지지 않는다', () => {
  for (let salary = 1_000_000; salary <= 10_000_000; salary += 10_000) {
    const exact = (rate) => Number((BigInt(salary) * BigInt(rate)) / 1_000_000n) * 10;
    for (const period of INSURANCE_PERIODS) {
      const result = calcInsurance(salary, period);
      assert.equal(result.employment, exact(period.employment), `고용보험 ${salary}`);
      assert.equal(result.health, exact(period.health), `건강보험 ${salary}`);
    }
  }
});

test('자동차세: 등록한 달에 따라 상반기 차령이 다르다', () => {
  assert.deepEqual(carAgeByHalf(2026, 2022, 'first'), { first: 5, second: 5 });
  assert.deepEqual(carAgeByHalf(2026, 2022, 'second'), { first: 4, second: 5 });
  assert.deepEqual([1, 2, 3, 4, 11, 12, 13, 20].map(carAgeReductionPercent), [
    0, 0, 5, 10, 45, 50, 50, 50,
  ]);

  const base = { cc: 2000, taxYear: 2026, registeredYear: 2022, prepayMonth: 'jan' };
  assert.equal(calcCarTax({ ...base, registeredHalf: 'second' }).yearlyTotal, 455_000);
  assert.equal(calcCarTax({ ...base, registeredHalf: 'first' }).yearlyTotal, 442_000);
});

test('자동차세: 연납 공제는 날 수로 계산한다', () => {
  const discount = (cc, prepayMonth, taxYear = 2027) =>
    calcCarTax({ cc, taxYear, registeredYear: taxYear - 1, registeredHalf: 'first', prepayMonth })
      .prepayDiscount;
  // 연세액 520,000원
  assert.deepEqual(['jan', 'mar', 'jun', 'sep'].map((m) => discount(2000, m)), [
    23_791, 19_589, 13_000, 6_500,
  ]);
  // 연세액 519,480원
  assert.deepEqual(['jan', 'mar', 'jun', 'sep'].map((m) => discount(1998, m)), [
    23_767, 19_569, 12_987, 6_493,
  ]);
  // 윤년: 520,000 × 5% × 335/366, 275/366
  assert.equal(discount(2000, 'jan', 2028), 23_797);
  assert.equal(discount(2000, 'mar', 2028), 19_535);
});

test('자동차세: 6·9월 연납은 하반기분 세액으로 공제한다', () => {
  const result = (prepayMonth) =>
    calcCarTax({ cc: 2000, taxYear: 2026, registeredYear: 2022, registeredHalf: 'second', prepayMonth });
  // 하반기분 = 200,000 × 85% × 1.3 = 221,000원
  assert.equal(result('jun').prepayDiscount, 11_050);
  assert.equal(result('sep').prepayDiscount, 5_525);
});

test('자동차세: 9월에는 하반기분만 낸다', () => {
  const result = (prepayMonth) =>
    calcCarTax({ cc: 1598, taxYear: 2027, registeredYear: 2026, registeredHalf: 'first', prepayMonth });
  // 연세액 290,836원 = 상반기분 145,418원 + 하반기분 145,418원
  assert.equal(result('sep').firstHalfTotal, 145_418);
  assert.equal(result('sep').prepayTotal, 141_783); // 145,418 - 3,635
  assert.equal(result('jun').prepayTotal, 283_566); // 290,836 - 7,270
  assert.equal(result('jan').prepayTotal, 277_530); // 290,836 - 13,306
});

test('자동차세: 전기차는 차령 경감이 없다', () => {
  const result = calcCarTax({
    cc: 0,
    taxYear: 2027,
    registeredYear: 2015,
    registeredHalf: 'first',
    prepayMonth: 'jan',
  });
  assert.equal(result.yearlyTotal, 130_000);
  assert.deepEqual(result.reductionPercent, { first: 0, second: 0 });
});

test('근로장려금: 구간별 산정액', () => {
  const amount = (id, household, totalSalary, assets = 0) =>
    calcEitc({ period: eitc(id), household, totalSalary, assets }).finalAmount;
  // 2026년 소득 (지금 기준)
  assert.equal(amount('income-2026', 'single', 200), 82.5);
  assert.equal(amount('income-2026', 'single', 900), 165);
  assert.equal(amount('income-2026', 'single', 1500), 88.8); // 165 - 600 × 165/1300
  assert.equal(amount('income-2026', 'single', 2200), 0);
  assert.equal(amount('income-2026', 'dualIncome', 1750), 323.9); // 330 - 50 × 330/2700
  // 2027년 소득 (새 기준)
  assert.equal(amount('income-2027', 'single', 2200), 42.4); // 180 - 1300 × 180/1700
  assert.equal(amount('income-2027', 'singleIncome', 3200), 67.4); // 310 - 1800 × 310/2300
  assert.equal(amount('income-2027', 'dualIncome', 1750), 360);
  assert.equal(amount('income-2027', 'dualIncome', 4400), 84.7); // 360 - 2600 × 360/3400
});

test('근로장려금: 맞벌이는 합산 600만원부터', () => {
  const run = (totalSalary) =>
    calcEitc({ period: eitc('income-2026'), household: 'dualIncome', totalSalary, assets: 0 });
  assert.deepEqual([run(599).zone, run(599).finalAmount], ['notDual', 0]);
  assert.deepEqual([run(600).zone, run(600).finalAmount], ['rise', 247.5]); // 330 × 600/800
});

test('근로장려금: 재산 감액과 소액 규칙', () => {
  const run = (totalSalary, assets) =>
    calcEitc({ period: eitc('income-2026'), household: 'single', totalSalary, assets });
  assert.equal(run(900, 16_999).finalAmount, 165);
  assert.equal(run(900, 17_000).finalAmount, 82.5);
  assert.equal(run(900, 24_000).finalAmount, 0);
  assert.deepEqual([run(3, 0).finalAmount, run(3, 0).smallAmountRule], [0, 'dropped']); // 1.24만원
  assert.deepEqual([run(10, 0).finalAmount, run(10, 0).smallAmountRule], [10, 'raised']); // 4.1만원
  assert.deepEqual([run(2180, 0).finalAmount, run(2180, 0).smallAmountRule], [3, 'raised']); // 2.5만원
  assert.deepEqual([run(2195, 0).finalAmount, run(2195, 0).smallAmountRule], [0, 'dropped']); // 0.6만원
});

test('퇴직금: 평균임금 기간은 고용노동부 계산기의 날짜 규칙을 따른다', () => {
  const days = (leaveDate) =>
    calcSeverance({ joinDate: '2020-01-01', leaveDate, threeMonthWages: 9_000_000 }).periodDays;
  assert.equal(days('2027-01-01'), 92);
  assert.equal(days('2027-05-28'), 89);
  assert.equal(days('2027-05-29'), 89);
  assert.equal(days('2027-05-30'), 90);
  assert.equal(days('2027-05-31'), 91);
  assert.equal(days('2027-07-31'), 92);
  assert.equal(days('2027-12-31'), 92);
  assert.equal(days('2028-05-29'), 90); // 윤년
  assert.equal(days('2028-05-31'), 91);
});

test('퇴직금: 금액과 1년 조건', () => {
  const run = (joinDate, leaveDate) =>
    calcSeverance({ joinDate, leaveDate, threeMonthWages: 9_000_000 });
  assert.equal(run('2025-05-31', '2026-05-31').avgDailyWage, 98_901.1);
  assert.equal(run('2025-05-31', '2026-05-31').severance, 2_967_033);
  assert.equal(run('2025-06-01', '2026-05-31').eligible, false);
  assert.equal(run('2023-03-01', '2024-02-29').eligible, false); // 365일이지만 1년이 안 된다
  assert.equal(run('2023-03-01', '2024-03-01').eligible, true);
  assert.equal(run('2026-05-31', '2025-05-31'), null);
  assert.equal(run('2026-02-31', '2027-05-31'), null);
});
