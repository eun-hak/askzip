import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/ui/Breadcrumb';
import ArticleTable from '@/components/article/ArticleTable';
import { formatRate, INSURANCE_PERIODS, todayInSeoul } from '@/lib/calculators';
import InsuranceCalculator from './InsuranceCalculator';

export const metadata: Metadata = {
  title: '4대보험 계산기 (2026년·2027년 요율)',
  description:
    '월급을 입력하면 국민연금·건강보험·장기요양·고용보험 근로자 부담분을 계산합니다. 2026년 요율과 2027년 요율(국민연금 근로자 부담 5%, 장기요양 13.90%)을 골라 비교할 수 있습니다.',
  alternates: { canonical: '/tools/insurance-calculator' },
};

/** 설명 표도 계산에 쓰는 요율 표에서 읽는다. 앞에서부터 오래된 순서로 두 시기를 보여 준다. */
const shownPeriods = INSURANCE_PERIODS.slice(0, 2).reverse();

const rateRows: string[][] = [
  ['국민연금', ...shownPeriods.map((p) => formatRate(p.pension))],
  ['건강보험', ...shownPeriods.map((p) => formatRate(p.health))],
  ['장기요양', ...shownPeriods.map((p) => formatRate(p.longTermCare))],
  [
    '고용보험',
    ...shownPeriods.map((p) => formatRate(p.employment) + (p.pendingNote ? ' (예정)' : '')),
  ],
  ['연금 하한', ...shownPeriods.map((p) => `${p.pensionMinBase / 10_000}만원`)],
  ['연금 상한', ...shownPeriods.map((p) => `${p.pensionMaxBase / 10_000}만원`)],
];

export default function InsuranceCalculatorPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-[120px] py-8">
      <div className="max-w-[780px] mx-auto flex flex-col gap-6">
        <Breadcrumb items={[{ label: '계산기', href: '/tools' }, { label: '4대보험 계산기' }]} />

        <div className="flex flex-col gap-2">
          <h1 className="text-primary text-[24px] font-bold">4대보험 계산기</h1>
          <p className="text-secondary text-[14px] leading-[1.8]">
            세전 월급을 입력하면 매달 급여에서 공제되는 4대보험 근로자 부담분을 계산합니다. 회사
            몫까지 더한 국민연금 보험료율이 2026년 9.5%, 2027년 10%로 해마다 0.5%p씩 올라 2033년
            13%가 되므로, 같은 월급이어도 1월부터 공제액이 달라집니다. 어느 때 월급인지 고른 뒤
            계산하세요.
          </p>
        </div>

        <InsuranceCalculator initialDate={todayInSeoul()} />

        <div className="flex flex-col gap-3">
          <h2 className="text-secondary text-[15px] font-semibold">계산 기준 (근로자 부담분)</h2>
          <ArticleTable headers={['구분', ...shownPeriods.map((p) => p.label)]} rows={rateRows} />
          <ul className="flex flex-col gap-1">
            {[
              '국민연금·건강보험은 회사가 같은 금액을 따로 냅니다. 산재보험은 전액 회사가 부담합니다.',
              '식대(월 20만원까지) 같은 비과세 근로소득에는 보험료를 매기지 않습니다. 월급에서 빼고 입력해야 공제액이 맞습니다.',
              '장기요양보험료는 월급이 아니라 건강보험료에 표의 비율을 곱해 계산합니다.',
              '연금 하한·상한은 국민연금 보험료를 매기는 월 소득의 범위입니다. 해마다 7월에 바뀌므로 2027년 7월부터는 새로 고시되는 금액이 적용됩니다.',
              '2027년 고용보험 요율은 2026년 9월에 입법예고된 안입니다. 2026년 12월 23일 현재 공포되지 않았으므로 1월 급여명세서로 확인하세요.',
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
            <Link href="/articles/four-major-insurance-history" className="text-accent text-[14px] hover:underline">
              4대보험 가입내역 확인서 발급 방법 →
            </Link>
            <Link href="/articles/national-pension-history" className="text-accent text-[14px] hover:underline">
              국민연금 가입·납부 내역 조회 →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
