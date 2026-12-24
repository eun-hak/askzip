'use client';

import { useState } from 'react';
import {
  calcInsurance,
  formatKrw,
  formatRate,
  INSURANCE_PERIODS,
  insurancePeriodAt,
} from '@/lib/calculators';
import { useToday } from '@/lib/use-today';

export default function InsuranceCalculator({ initialDate }: { initialDate: string }) {
  const today = useToday(initialDate);
  const [salary, setSalary] = useState('3000000');
  const [periodId, setPeriodId] = useState<string | null>(null);

  // 고르기 전에는 오늘 적용되는 요율을 쓴다.
  const period = INSURANCE_PERIODS.find((p) => p.id === periodId) ?? insurancePeriodAt(today);
  const salaryNum = Number(salary.replace(/[^0-9]/g, '')) || 0;
  const result = salaryNum > 0 ? calcInsurance(salaryNum, period) : null;

  return (
    <div className="bg-surface border border-site-border rounded-xl p-5 md:p-6 flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-secondary text-[13px] font-medium">월급 (세전, 원)</span>
          <input
            type="text"
            inputMode="numeric"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            placeholder="예: 3000000"
            className="h-11 px-3 rounded-lg border border-site-border bg-site-white text-primary text-[15px] focus:outline-none focus:border-accent"
          />
          <span className="text-muted text-[12px] leading-[1.7]">
            {salaryNum > 0 && `${formatKrw(salaryNum)}원. `}식대 등 비과세 수당은 빼고 입력하세요.
          </span>
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-secondary text-[13px] font-medium">어느 때 월급인가요</span>
          <select
            value={period.id}
            onChange={(e) => setPeriodId(e.target.value)}
            className="h-11 px-3 rounded-lg border border-site-border bg-site-white text-primary text-[15px] focus:outline-none focus:border-accent"
          >
            {INSURANCE_PERIODS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {result && (
        <div className="bg-site-white border border-site-border rounded-lg p-5 flex flex-col gap-2.5">
          <Row label={`국민연금 (${formatRate(period.pension)})`} value={result.pension} />
          <Row label={`건강보험 (${formatRate(period.health)})`} value={result.health} />
          <Row
            label={`장기요양보험 (건보료의 ${formatRate(period.longTermCare)})`}
            value={result.longTermCare}
          />
          <Row
            label={`고용보험 (${formatRate(period.employment)}${period.pendingNote ? ' 예정' : ''})`}
            value={result.employment}
          />
          <div className="w-full h-px bg-border-light my-1" />
          <div className="flex items-baseline justify-between">
            <span className="text-primary text-[15px] font-semibold">공제 합계</span>
            <span className="text-accent text-[22px] font-bold">
              {formatKrw(result.total)}원
            </span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-secondary text-[14px]">4대보험 공제 후 금액</span>
            <span className="text-primary text-[15px] font-medium">
              {formatKrw(result.netPay)}원
            </span>
          </div>
          {period.pendingNote && (
            <p className="text-[13px] text-secondary bg-surface rounded px-3 py-2">
              {period.pendingNote}
            </p>
          )}
        </div>
      )}

      <p className="text-muted text-[12px] leading-[1.7]">
        근로자 부담분 기준 참고용 추정치입니다. 소득세·지방소득세는 포함되지 않으며, 국민연금은
        기준소득월액 상·하한({period.pensionMinBase / 10000}만~{period.pensionMaxBase / 10000}
        만원)이 적용됩니다. 건강보험료의 상한·하한은 반영하지 않으며, 2026년 기준으로 월급이 약
        28만원보다 적거나 약 1억 2,772만원보다 많을 때만 차이가 납니다. 실제 공제액은 보수월액 산정
        방식과 정산에 따라 달라질 수 있습니다.
      </p>
    </div>
  );
}

function Row({ label, value }: { label: string; value: number }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="text-secondary text-[14px]">{label}</span>
      <span className="text-primary text-[15px] font-medium shrink-0">{formatKrw(value)}원</span>
    </div>
  );
}
