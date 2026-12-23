'use client';

import { useState } from 'react';
import { calcEitc, EITC_DUAL_MIN, EITC_PERIODS, type HouseholdType } from '@/lib/calculators';

const HOUSEHOLD_LABELS: Record<HouseholdType, string> = {
  single: '단독 가구',
  singleIncome: '홑벌이 가구',
  dualIncome: '맞벌이 가구',
};

/** 가구 유형의 뜻 (조세특례제한법 제100조의3 제5항) */
const HOUSEHOLD_NOTES: Record<HouseholdType, string> = {
  single: '배우자, 18세 미만 부양자녀, 함께 사는 70세 이상 부모·조부모가 모두 없는 가구',
  singleIncome:
    '배우자의 총급여액 등이 300만원 미만인 가구. 배우자가 없으면 18세 미만 부양자녀나 함께 사는 70세 이상 부모·조부모(각자 연 소득 100만원 이하)가 있는 가구',
  dualIncome: '부부가 각각 총급여액 등 300만원 이상인 가구',
};

const ZONE_LABELS: Record<string, string> = {
  rise: '점증 구간 (소득이 늘수록 장려금도 증가)',
  flat: '평탄 구간 (최대 지급액 구간)',
  phaseOut: '점감 구간 (소득이 늘수록 장려금 감소)',
  over: '소득 기준 초과 (지급 대상 아님)',
};

/** 만원 단위 입력. 소수점은 남긴다 (1500.5를 15005로 읽지 않게) */
function parseManwon(value: string): number {
  return Number(value.replace(/[^0-9.]/g, '')) || 0;
}

export default function EitcCalculator() {
  const [periodId, setPeriodId] = useState(EITC_PERIODS[0].id);
  const [household, setHousehold] = useState<HouseholdType>('single');
  const [salary, setSalary] = useState('1500');
  const [assets, setAssets] = useState('10000');

  const salaryNum = parseManwon(salary);
  const assetsNum = parseManwon(assets);
  const period = EITC_PERIODS.find((p) => p.id === periodId) ?? EITC_PERIODS[0];
  const result = calcEitc({ period, household, totalSalary: salaryNum, assets: assetsNum });
  const bracket = period.brackets[household];

  return (
    <div className="bg-surface border border-site-border rounded-xl p-5 md:p-6 flex flex-col gap-5">
      <label className="flex flex-col gap-1.5">
        <span className="text-secondary text-[13px] font-medium">어느 해 소득으로 신청하나요</span>
        <select
          value={period.id}
          onChange={(e) => setPeriodId(e.target.value)}
          className="h-11 px-3 rounded-lg border border-site-border bg-site-white text-primary text-[15px] focus:outline-none focus:border-accent"
        >
          {EITC_PERIODS.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
        </select>
      </label>

      <div className="flex flex-col gap-1.5">
        <span className="text-secondary text-[13px] font-medium">가구 유형</span>
        <div className="grid grid-cols-3 gap-2">
          {(Object.keys(HOUSEHOLD_LABELS) as HouseholdType[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setHousehold(k)}
              className={`h-11 rounded-lg border text-[14px] font-medium transition-colors ${
                household === k
                  ? 'border-accent bg-accent-light text-accent-text'
                  : 'border-site-border bg-site-white text-secondary hover:text-primary'
              }`}
            >
              {HOUSEHOLD_LABELS[k]}
            </button>
          ))}
        </div>
        <p className="text-muted text-[12px] leading-[1.7]">
          {HOUSEHOLD_NOTES[household]}
          <br />
          최대 {bracket.maxAmount}만원 · 총소득 기준 {bracket.phaseOutEnd.toLocaleString()}만원 미만
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-secondary text-[13px] font-medium">
            연간 총급여액 등 (만원, 부부 합산)
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={salary}
            onChange={(e) => setSalary(e.target.value)}
            placeholder="예: 1500"
            className="h-11 px-3 rounded-lg border border-site-border bg-site-white text-primary text-[15px] focus:outline-none focus:border-accent"
          />
          <span className="text-muted text-[12px] leading-[1.7]">
            입력한 금액 {salaryNum.toLocaleString()}만원. 근로·사업·종교인소득을 더한 금액입니다.
            이자·배당·연금·기타소득까지 더한 총소득이 기준 금액 이상이면 받을 수 없습니다.
          </span>
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-secondary text-[13px] font-medium">
            가구원 재산 합계 (만원, {period.assetDate} 기준)
          </span>
          <input
            type="text"
            inputMode="numeric"
            value={assets}
            onChange={(e) => setAssets(e.target.value)}
            placeholder="예: 10000 (= 1억원)"
            className="h-11 px-3 rounded-lg border border-site-border bg-site-white text-primary text-[15px] focus:outline-none focus:border-accent"
          />
          <span className="text-muted text-[12px] leading-[1.7]">
            입력한 금액 {assetsNum.toLocaleString()}만원. 집과 승용차는 시가표준액, 주택 전세금은 실제
            보증금과 기준시가의 55% 중 적은 금액으로 넣으세요. 3월·9월 반기 신청은 그 전해 6월 1일
            재산으로 먼저 심사합니다.
          </span>
        </label>
      </div>

      {result.zone === 'notDual' ? (
        <p className="bg-site-white border border-site-border rounded-lg p-5 text-secondary text-[14px] leading-[1.7]">
          맞벌이 가구는 부부가 각각 300만원 이상이어야 하므로 합산이 {EITC_DUAL_MIN}만원보다 적을 수
          없습니다. 배우자의 총급여액 등이 300만원 미만이면 홑벌이 가구를 고르세요.
        </p>
      ) : (
        <div className="bg-site-white border border-site-border rounded-lg p-5 flex flex-col gap-2.5">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-secondary text-[14px] shrink-0">적용 구간</span>
            <span className="text-primary text-[14px] font-medium text-right">
              {ZONE_LABELS[result.zone]}
            </span>
          </div>
          <div className="flex items-baseline justify-between">
            <span className="text-secondary text-[14px]">산정액</span>
            <span className="text-primary text-[15px] font-medium">
              약 {result.baseAmount.toLocaleString()}만원
            </span>
          </div>
          {result.assetHalved && (
            <p className="text-[13px] text-secondary bg-surface rounded px-3 py-2">
              재산 1억 7,000만원 이상 → 산정액의 <strong>50%만</strong> 지급됩니다.
            </p>
          )}
          {result.assetExcluded && (
            <p className="text-[13px] text-secondary bg-surface rounded px-3 py-2">
              재산 2억 4,000만원 이상 → 지급 대상에서 <strong>제외</strong>됩니다.
            </p>
          )}
          {result.smallAmountRule === 'raised' && (
            <p className="text-[13px] text-secondary bg-surface rounded px-3 py-2">
              계산한 금액이 적어 <strong>{result.finalAmount}만원으로 올려</strong> 지급되는 구간입니다.
            </p>
          )}
          {result.smallAmountRule === 'dropped' && (
            <p className="text-[13px] text-secondary bg-surface rounded px-3 py-2">
              계산한 금액이 1만 5천원 미만이면 <strong>지급되지 않습니다</strong>.
            </p>
          )}
          <div className="w-full h-px bg-border-light my-1" />
          <div className="flex items-baseline justify-between">
            <span className="text-primary text-[15px] font-semibold">예상 지급액</span>
            <span className="text-accent text-[22px] font-bold">
              약 {result.finalAmount.toLocaleString()}만원
            </span>
          </div>
        </div>
      )}

      <p className="text-muted text-[12px] leading-[1.7]">
        조세특례제한법 산식 기준의 참고용 추정치입니다. 실제 지급액은 국세청 산정표로 정해 이 계산과
        몇만원까지 차이 날 수 있고, 소득 종류별 조정과 체납액 충당에 따라서도 달라집니다. 정확한
        모의계산은 홈택스 「장려금 미리보기」에서 확인할 수 있습니다.
      </p>
    </div>
  );
}
