'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  documents,
  situations,
  type ChannelType,
  type OtherDocument,
  type SituationDocRef,
} from '@/data/document-map';
import { RotateCcw, Clock, AlertCircle, ExternalLink } from 'lucide-react';

const CHANNEL_LABELS: Record<ChannelType, string> = {
  online: '온라인',
  app: '모바일 앱',
  kiosk: '무인발급기',
  counter: '창구 방문',
  phone: '전화',
};

const VISIT_LABELS = {
  only: '이 용도는 방문 발급만 가능',
  submit: '제출용은 방문 신청',
} as const;

const docBySlug = new Map(documents.map((d) => [d.slug, d]));

const isOnline = (type: ChannelType) => type === 'online' || type === 'app';

export default function DocumentFinder() {
  const [situationId, setSituationId] = useState<string | null>(null);
  const [optionId, setOptionId] = useState<string | null>(null);

  const situation = situations.find((s) => s.id === situationId) ?? null;
  const option = situation?.options?.find((o) => o.id === optionId) ?? null;
  const hasOptions = (situation?.options?.length ?? 0) > 0;
  /** 공통 서류가 없는 상황은 세부 상황을 골라야 결과가 나온다 */
  const mustChoose = situation !== null && hasOptions && situation.documents.length === 0;
  const waiting = mustChoose && !option;

  const docRefs: SituationDocRef[] = useMemo(() => {
    if (!situation) return [];
    const base = [...situation.documents];
    if (option) {
      for (const extra of option.extraDocuments) {
        if (!base.some((d) => d.slug === extra.slug)) base.push(extra);
      }
    }
    return base;
  }, [situation, option]);

  const others: OtherDocument[] = [...(situation?.others ?? []), ...(option?.extraOthers ?? [])];

  const onlineCount = docRefs.filter(
    (ref) => !ref.visit && docBySlug.get(ref.slug)?.channels.some((c) => isOnline(c.type)),
  ).length;
  const visitNames = docRefs
    .filter((ref) => ref.visit)
    .map((ref) => docBySlug.get(ref.slug)?.name)
    .filter(Boolean);

  return (
    <div className="flex flex-col gap-5">
      {/* 1단계: 상황 선택 */}
      <div className="bg-surface border border-site-border rounded-xl p-5 md:p-6 flex flex-col gap-3">
        <p className="text-secondary text-[13px] font-medium">
          1. 어떤 일로 서류가 필요하세요?
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
          {situations.map((s) => (
            <button
              key={s.id}
              type="button"
              aria-pressed={situationId === s.id}
              onClick={() => {
                setSituationId(s.id);
                setOptionId(null);
              }}
              className={`text-left rounded-lg border px-4 py-3 transition-colors ${
                situationId === s.id
                  ? 'border-accent bg-accent-light'
                  : 'border-site-border bg-site-white hover:border-accent'
              }`}
            >
              <span
                className={`block text-[14px] font-semibold ${
                  situationId === s.id ? 'text-accent-text' : 'text-primary'
                }`}
              >
                {s.label}
              </span>
              <span className="block text-muted text-[12px] leading-[1.5] mt-0.5">
                {s.description}
              </span>
            </button>
          ))}
        </div>

        {/* 2단계: 세부 옵션 */}
        {situation?.options && hasOptions && (
          <div className="flex flex-col gap-2 pt-1">
            <p className="text-secondary text-[13px] font-medium">
              2. {situation.optionPrompt ?? '해당하는 것이 있으면 골라 주세요 (없으면 넘어가도 됩니다)'}
            </p>
            <div className="flex flex-wrap gap-2">
              {situation.options.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  aria-pressed={optionId === o.id}
                  onClick={() => setOptionId(optionId === o.id ? null : o.id)}
                  className={`rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors ${
                    optionId === o.id
                      ? 'border-accent bg-accent text-white'
                      : 'border-site-border bg-site-white text-secondary hover:text-primary'
                  }`}
                >
                  {o.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* 결과 */}
      {situation && (
        <div className="flex flex-col gap-4">
          <div className="flex items-baseline justify-between gap-3">
            {waiting ? (
              <p className="text-primary text-[15px] font-semibold">
                위 2번에서 하나를 고르면 필요한 서류가 나옵니다.
              </p>
            ) : (
              <div>
                <p className="text-primary text-[16px] font-semibold">
                  발급받을 서류 {docRefs.length}종
                </p>
                <p className="text-muted text-[13px] leading-[1.7] mt-1">
                  {onlineCount > 0 && `${onlineCount}종은 온라인이나 앱으로 발급받을 수 있습니다. `}
                  {visitNames.length > 0 && `방문해야 하는 서류: ${visitNames.join(', ')}`}
                </p>
              </div>
            )}
            <button
              type="button"
              onClick={() => {
                setSituationId(null);
                setOptionId(null);
              }}
              className="flex shrink-0 items-center gap-1 whitespace-nowrap text-muted text-[13px] hover:text-primary"
            >
              <RotateCcw size={13} /> 다시 선택
            </button>
          </div>

          {docRefs.map((ref) => {
            const doc = docBySlug.get(ref.slug);
            if (!doc) return null;
            const channels =
              ref.visit === 'only' ? doc.channels.filter((c) => !isOnline(c.type)) : doc.channels;
            return (
              <div
                key={ref.slug}
                className="bg-site-white border border-site-border rounded-xl p-5 flex flex-col gap-3"
              >
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <Link
                    href={`/articles/${doc.slug}`}
                    className="text-primary text-[15px] font-semibold hover:text-accent"
                  >
                    {doc.name} →
                  </Link>
                  {ref.visit && (
                    <span className="rounded bg-accent-light px-2 py-0.5 text-accent-text text-[12px] font-medium">
                      {VISIT_LABELS[ref.visit]}
                    </span>
                  )}
                  {doc.validityNote && (
                    <span className="flex items-start gap-1 text-muted text-[12px] leading-[1.6]">
                      <Clock size={12} className="shrink-0 mt-[3px]" /> {doc.validityNote}
                    </span>
                  )}
                </div>

                {ref.note && (
                  <p className="text-secondary text-[13px] leading-[1.7] bg-surface rounded-lg px-3 py-2">
                    {ref.note}
                  </p>
                )}

                <ul className="flex flex-col text-[13px] leading-[1.6]">
                  {channels.map((c, i) => (
                    <li
                      key={i}
                      className="grid grid-cols-[76px_1fr] gap-x-3 border-t border-border-light py-2 first:border-t-0"
                    >
                      <span className="text-muted">{CHANNEL_LABELS[c.type]}</span>
                      <div className="flex min-w-0 flex-col gap-0.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
                          <span className="text-secondary">{c.name}</span>
                          <span className="text-primary font-medium">{c.fee ?? '기관 확인'}</span>
                        </div>
                        {c.note && <span className="text-secondary text-[12px]">{c.note}</span>}
                      </div>
                    </li>
                  ))}
                </ul>

                {doc.optionNote && (
                  <p className="flex gap-1.5 text-muted text-[12px] leading-[1.7]">
                    <AlertCircle size={13} className="shrink-0 mt-0.5" />
                    <span>{doc.optionNote}</span>
                  </p>
                )}
              </div>
            );
          })}

          {others.length > 0 && (
            <div className="bg-site-white border border-site-border rounded-xl p-5 flex flex-col gap-3">
              <p className="text-primary text-[15px] font-semibold">함께 준비할 서류</p>
              <ul className="flex flex-col gap-3">
                {others.map((o) => (
                  <li key={o.name} className="flex flex-col gap-0.5">
                    <span className="text-secondary text-[14px] font-medium">{o.name}</span>
                    <span className="text-secondary text-[13px] leading-[1.7]">{o.note}</span>
                    <a
                      href={o.basis.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-fit items-center gap-1 text-accent text-[12px] hover:underline"
                    >
                      <ExternalLink size={11} className="shrink-0" /> {o.basis.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {situation.notes && situation.notes.length > 0 && (
            <div className="bg-surface border border-site-border rounded-xl p-5 flex flex-col gap-2">
              <p className="text-secondary text-[13px] font-semibold">
                서류 외에 챙길 것
              </p>
              {situation.notes.map((n, i) => (
                <p key={i} className="text-secondary text-[13px] leading-[1.7]">
                  · {n.text}
                </p>
              ))}
            </div>
          )}

          <p className="text-muted text-[12px] leading-[1.7]">
            같은 상황이라도 제출처(은행 지점·회사·기관)마다 요구 서류와 옵션이 다를 수 있습니다.
            이 목록은 일반적인 조합이며, 최종 목록은 제출처 안내를 기준으로 확정하세요. 서류 이름
            옆에 화살표(→)가 있으면 눌러서 발급 방법을 볼 수 있습니다.
          </p>
        </div>
      )}
    </div>
  );
}
