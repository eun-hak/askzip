import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/ui/Breadcrumb';
import ArticleTable from '@/components/article/ArticleTable';
import { EITC_PERIODS, type HouseholdType } from '@/lib/calculators';
import EitcCalculator from './EitcCalculator';

export const metadata: Metadata = {
  title: '근로장려금 모의계산기 (2027년 신청 기준)',
  description:
    '가구 유형과 연간 총급여, 재산을 입력하면 2027년에 신청하는 근로장려금 예상 지급액을 계산합니다. 점증·평탄·점감 구간과 재산 감액(1.7억 50%, 2.4억 제외), 9월 신청부터 오르는 새 기준까지 반영합니다.',
  alternates: { canonical: '/tools/eitc-calculator' },
};

const householdRows: [string, HouseholdType][] = [
  ['단독', 'single'],
  ['홑벌이', 'singleIncome'],
  ['맞벌이', 'dualIncome'],
];

/** 기준 표도 계산에 쓰는 값에서 읽는다 */
const criteriaRows: string[][] = householdRows.map(([label, key]) => [
  label,
  ...EITC_PERIODS.map((p) => {
    const b = p.brackets[key];
    return `${b.phaseOutEnd.toLocaleString('ko-KR')}만원 미만, 최대 ${b.maxAmount}만원`;
  }),
]);

export default function EitcCalculatorPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-[120px] py-8">
      <div className="max-w-[780px] mx-auto flex flex-col gap-6">
        <Breadcrumb items={[{ label: '계산기', href: '/tools' }, { label: '근로장려금 모의계산기' }]} />

        <div className="flex flex-col gap-2">
          <h1 className="text-primary text-[24px] font-bold">근로장려금 모의계산기</h1>
          <p className="text-secondary text-[14px] leading-[1.8]">
            가구 유형, 연간 총급여액, 가구원 재산 합계를 입력하면 예상 지급액을 계산합니다.
            근로장려금은 소득 구간에 따라 지급액이 늘어나는 점증 구간, 최대 지급액이 유지되는 평탄
            구간, 줄어드는 점감 구간으로 나뉘고, 재산이 많으면 감액되거나 제외됩니다 — 이 계산기가
            그 구조를 그대로 반영합니다.
          </p>
        </div>

        <EitcCalculator />

        <div className="flex flex-col gap-3">
          <h2 className="text-secondary text-[15px] font-semibold">계산 기준</h2>
          <ArticleTable
            headers={['가구', '2026년 소득', '2027년 소득']}
            rows={criteriaRows}
          />
          <ul className="flex flex-col gap-1">
            {[
              '신청 시기: 2026년 소득은 2027년 3월·5월에, 2027년 소득은 2027년 9월과 2028년 3월·5월에 신청. 3월·9월 신청은 본인과 배우자 모두 근로소득만 있을 때 가능',
              '최대 금액을 받는 구간(2026년 소득): 단독 400만~900만원, 홑벌이 700만~1,400만원, 맞벌이 800만~1,700만원. 2027년 소득은 맞벌이만 1,800만원까지로 늘어남',
              '재산: 1.7억원 이상이면 50% 감액, 2.4억원 이상이면 지급 제외 (부채 차감 없음). 5월 신청과 최종 정산은 소득이 생긴 해의 6월 1일 재산으로, 3월·9월 신청은 그 전해 6월 1일 재산으로 먼저 판단',
              '재산 계산: 집·토지·건축물과 승용차(영업용 제외)는 시가표준액, 주택 전세금은 실제 보증금과 기준시가의 55% 중 적은 금액. 본인이나 배우자의 부모·자녀 집을 빌렸다면 기준시가의 100%',
              '적은 금액: 계산한 금액이 1만 5천원 미만이면 지급 없음. 점증 구간의 10만원 미만은 10만원, 점감 구간의 3만원 미만은 3만원으로 올려 지급',
              '5월 정기 신청을 놓치고 기한 후에 신청하면 계산한 금액의 95%만 지급',
              '9월 신청(상반기 소득분)은 한 해 예상액의 35%를 12월에 먼저 받고 나머지는 다음 해 6월에 정산. 먼저 받을 금액이 15만원 미만이거나 환수가 예상되면 6월에 한꺼번에 결정',
            ].map((t, i) => (
              <li key={i} className="text-muted text-[12px] leading-[1.7]">
                · {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-2">
          <h2 className="text-secondary text-[15px] font-semibold">함께 보면 좋은 안내글</h2>
          <div className="flex flex-col gap-1.5">
            <Link href="/articles/earned-income-credit" className="text-accent text-[14px] hover:underline">
              근로장려금 신청 방법·기간·주의사항 →
            </Link>
            <Link href="/articles/child-tax-credit" className="text-accent text-[14px] hover:underline">
              자녀장려금 신청 안내 →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
