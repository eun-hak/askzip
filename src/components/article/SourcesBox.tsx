import { ExternalLink } from 'lucide-react';
import type { ArticleSource } from '@/data/sources';

interface SourcesBoxProps {
  sources: ArticleSource[];
  /** 글 전체를 공식 자료와 다시 대조한 날. 없으면 표시하지 않는다 */
  checkedAt?: string;
}

/** 기관 첫 화면 주소인지. 첫 화면은 참고 자료가 아니라 신청·조회하러 가는 곳으로 나눠 보여 준다 */
function isHomepage(url: string): boolean {
  const { pathname, search } = new URL(url);
  return pathname === '/' && search === '';
}

function SourceList({ title, sources }: { title: string; sources: ArticleSource[] }) {
  if (sources.length === 0) return null;
  return (
    <div className="flex flex-col gap-2">
      <p className="text-primary text-[13px] font-semibold">{title}</p>
      <ul className="flex flex-col gap-2">
        {sources.map((source) => (
          <li key={source.url}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-start gap-1.5 text-accent text-[13px] leading-[1.6] hover:underline"
            >
              <ExternalLink size={13} className="shrink-0 mt-1" />
              {source.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SourcesBox({ sources, checkedAt }: SourcesBoxProps) {
  return (
    <div className="rounded-lg border border-site-border bg-surface p-4 flex flex-col gap-4">
      <SourceList title="공식 참고 자료" sources={sources.filter((s) => !isHomepage(s.url))} />
      <SourceList title="신청·조회하는 곳" sources={sources.filter((s) => isHomepage(s.url))} />
      {checkedAt && (
        <p className="text-muted text-[12px] border-t border-border-light pt-2.5">
          공식 자료 확인일: {checkedAt}
        </p>
      )}
    </div>
  );
}
