import type { Metadata } from 'next';
import Link from 'next/link';
import Breadcrumb from '@/components/ui/Breadcrumb';
import { CALCULATORS, LOOKUP_TOOLS, type ToolInfo } from '@/lib/tools-list';

export const metadata: Metadata = {
  title: '생활 행정 계산기와 요금·서류 찾기',
  description:
    '자동차세 연납 공제액, 근로장려금 예상 지급액, 4대보험 공제액, 퇴직금을 계산하고, 우리 동네 종량제봉투 가격과 대형폐기물 수수료, 상황별 필요 서류를 찾아볼 수 있습니다.',
  alternates: { canonical: '/tools' },
};

function ToolSection({
  title,
  description,
  tools,
}: {
  title: string;
  description: string;
  tools: ToolInfo[];
}) {
  return (
    <section className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <h2 className="text-primary text-[17px] font-semibold">{title}</h2>
        <p className="text-muted text-[13px] leading-[1.7]">{description}</p>
      </div>
      {tools.map((tool) => (
        <Link
          key={tool.href}
          href={tool.href}
          className="bg-site-white border border-site-border rounded-xl p-5 flex items-start gap-4 hover:border-accent transition-colors"
        >
          <div className="w-10 h-10 rounded-lg bg-accent-light flex items-center justify-center shrink-0">
            <tool.icon size={20} className="text-accent-text" />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-primary text-[16px] font-semibold">{tool.title}</span>
            <span className="text-secondary text-[13px] leading-[1.7]">{tool.description}</span>
          </div>
        </Link>
      ))}
    </section>
  );
}

export default function ToolsPage() {
  return (
    <div className="max-w-[1440px] mx-auto px-6 md:px-[120px] py-8">
      <div className="max-w-[780px] mx-auto flex flex-col gap-6">
        <Breadcrumb items={[{ label: '계산기' }]} />

        <div className="flex flex-col gap-2">
          <h1 className="text-primary text-[24px] font-bold">계산기와 요금·서류 찾기</h1>
          <p className="text-secondary text-[14px] leading-[1.8]">
            신청 전에 금액을 먼저 보고 싶을 때 쓰는 계산기 {CALCULATORS.length}종과, 우리 동네
            요금이나 필요한 서류를 찾는 도구 {LOOKUP_TOOLS.length}종을 모았습니다.
          </p>
        </div>

        <ToolSection
          title="금액 계산하기"
          description="해가 바뀌면 기준이 달라지는 계산기는 적용 시기를 골라 계산할 수 있고, 각 페이지에 계산 근거를 함께 적습니다."
          tools={CALCULATORS}
        />
        <ToolSection
          title="요금·서류 찾기"
          description="봉투 가격과 폐기물 수수료는 공공데이터포털에 지자체가 등록한 값이며, 지역마다 자료 기준일이 다릅니다."
          tools={LOOKUP_TOOLS}
        />

        <p className="text-muted text-[12px] leading-[1.7]">
          계산 결과는 참고용 추정치이며 실제 고지·지급액과 다를 수 있습니다. 자세한 내용은{' '}
          <Link href="/disclaimer" className="text-accent hover:underline">
            면책조항
          </Link>
          을 확인해 주세요.
        </p>
      </div>
    </div>
  );
}
