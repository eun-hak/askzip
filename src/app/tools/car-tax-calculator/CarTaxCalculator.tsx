'use client';

import { useState } from 'react';
import { calcCarTax, formatKrw, type PrepayMonth, type RegisteredHalf } from '@/lib/calculators';
import { useToday } from '@/lib/use-today';

const PREPAY_LABELS: Record<PrepayMonth, string> = {
  jan: '1월 (2~12월분 공제, 실효 약 4.58%)',
  mar: '3월 (4~12월분 공제)',
  jun: '6월 (7~12월분 공제)',
  sep: '9월 (10~12월분 공제)',
};

const FIELD_CLASS =
  'h-11 px-3 rounded-lg border border-site-border bg-site-white text-primary text-[15px] focus:outline-none focus:border-accent disabled:opacity-40';

export default function CarTaxCalculator({ initialDate }: { initialDate: string }) {
  const today = useToday(initialDate);
  const thisYear = Number(today.slice(0, 4));
  // 9월 연납이 끝난 10월부터는 다음 해 세금을 먼저 보여 준다.
  const defaultTaxYear = Number(today.slice(5, 7)) >= 10 ? thisYear + 1 : thisYear;

  const [cc, setCc] = useState('1598');
  const [isEv, setIsEv] = useState(false);
  const [taxYearInput, setTaxYearInput] = useState<number | null>(null);
  const [registeredYearInput, setRegisteredYearInput] = useState<number | null>(null);
  const [registeredHalf, setRegisteredHalf] = useState<RegisteredHalf>('first');
  const [prepayMonth, setPrepayMonth] = useState<PrepayMonth>('jan');

  const taxYear = taxYearInput ?? defaultTaxYear;
  // 그해에 등록한 차는 날짜로 나눠 계산되므로 전해에 등록한 차부터 고르게 한다.
  const newestYear = taxYear - 1;
  // 이 해보다 먼저 등록한 차는 경감률이 모두 50%로 같다.
  const oldestYear = taxYear - 12;
  const registeredYear = Math.max(
    Math.min(registeredYearInput ?? newestYear, newestYear),
    oldestYear
  );

  const ccNum = Number(cc.replace(/[^0-9]/g, '')) || 0;
  const valid = isEv || ccNum > 0;

  const result = valid
    ? calcCarTax({
        cc: isEv ? 0 : ccNum,
        taxYear,
        registeredYear,
        registeredHalf,
        prepayMonth,
      })
    : null;

  return (
    <div className="bg-surface border border-site-border rounded-xl p-5 md:p-6 flex flex-col gap-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-secondary text-[13px] font-medium">배기량 (cc)</span>
          <input
            type="text"
            inputMode="numeric"
            value={isEv ? '' : cc}
            disabled={isEv}
            onChange={(e) => setCc(e.target.value)}
            placeholder="예: 1598"
            className={FIELD_CLASS}
          />
        </label>
        <label className="flex items-center gap-2 sm:mt-7">
          <input
            type="checkbox"
            checked={isEv}
            onChange={(e) => setIsEv(e.target.checked)}
            className="w-4 h-4 accent-[var(--color-accent,#2563eb)]"
          />
          <span className="text-secondary text-[14px]">전기차·수소차 (배기량 없음)</span>
        </label>
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="text-secondary text-[13px] font-medium">처음 등록한 해</span>
            <select
              value={registeredYear}
              disabled={isEv}
              onChange={(e) => setRegisteredYearInput(Number(e.target.value))}
              className={FIELD_CLASS}
            >
              {Array.from({ length: newestYear - oldestYear + 1 }, (_, i) => newestYear - i).map(
                (y) => (
                  <option key={y} value={y}>
                    {y}년{y === oldestYear ? ' 이전' : ''}
                  </option>
                )
              )}
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-secondary text-[13px] font-medium">처음 등록한 달</span>
            <select
              value={registeredHalf}
              disabled={isEv}
              onChange={(e) => setRegisteredHalf(e.target.value as RegisteredHalf)}
              className={FIELD_CLASS}
            >
              <option value="first">1~6월</option>
              <option value="second">7~12월</option>
            </select>
          </label>
        </div>
        <p className="text-muted text-[12px] leading-[1.7]">
          자동차등록증의 최초등록일을 보고 고르세요. 만든 해와 등록한 해가 다르면 만든 해의
          7~12월을 고르면 됩니다.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <label className="flex flex-col gap-1.5">
          <span className="text-secondary text-[13px] font-medium">어느 해 세금인가요</span>
          <select
            value={taxYear}
            onChange={(e) => setTaxYearInput(Number(e.target.value))}
            className={FIELD_CLASS}
          >
            {[thisYear, thisYear + 1].map((y) => (
              <option key={y} value={y}>
                {y}년
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5">
          <span className="text-secondary text-[13px] font-medium">연납 신청 시기</span>
          <select
            value={prepayMonth}
            onChange={(e) => setPrepayMonth(e.target.value as PrepayMonth)}
            className={FIELD_CLASS}
          >
            {(Object.keys(PREPAY_LABELS) as PrepayMonth[]).map((k) => (
              <option key={k} value={k}>
                {PREPAY_LABELS[k]}
              </option>
            ))}
          </select>
        </label>
      </div>

      {result && (
        <div className="bg-site-white border border-site-border rounded-lg p-5 flex flex-col gap-2.5">
          {!isEv && (
            <Row
              label="차령 경감률"
              value={
                result.reductionPercent.first === result.reductionPercent.second
                  ? `${result.reductionPercent.first}%`
                  : `상반기분 ${result.reductionPercent.first}% · 하반기분 ${result.reductionPercent.second}%`
              }
            />
          )}
          <Row
            label={isEv ? '자동차세 본세' : '자동차세 본세 (차령 경감 반영)'}
            value={`${formatKrw(result.baseTax)}원`}
          />
          <Row label="지방교육세 (본세의 30%)" value={`${formatKrw(result.educationTax)}원`} />
          <Row label={`${taxYear}년 연세액 합계`} value={`${formatKrw(result.yearlyTotal)}원`} />
          <div className="w-full h-px bg-border-light my-1" />
          <Row label="연납 공제액" value={`-${formatKrw(result.prepayDiscount)}원`} accent />
          {prepayMonth === 'sep' && (
            <Row label="6월에 내는 상반기분" value={`${formatKrw(result.firstHalfTotal)}원`} />
          )}
          <div className="flex items-baseline justify-between">
            <span className="text-primary text-[15px] font-semibold">
              {prepayMonth === 'sep' ? '9월에 낼 하반기분' : '연납 시 납부액'}
            </span>
            <span className="text-accent text-[22px] font-bold">
              {formatKrw(result.prepayTotal)}원
            </span>
          </div>
        </div>
      )}

      <p className="text-muted text-[12px] leading-[1.7]">
        비영업용 승용차 기준 참고용 추정치입니다. 그해에 새로 등록했거나 사고판 차는 날짜로 나눠
        계산되어 금액이 다릅니다. 실제 고지액은 끝수 처리와 감면 조건에 따라 달라질 수 있으며,
        정확한 금액은 위택스(wetax.go.kr) 연납 신청 화면에서 확인됩니다.
      </p>
    </div>
  );
}

function Row({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <span className="text-secondary text-[14px]">{label}</span>
      <span
        className={`text-[15px] font-medium text-right ${accent ? 'text-accent' : 'text-primary'}`}
      >
        {value}
      </span>
    </div>
  );
}
