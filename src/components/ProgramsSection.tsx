import { ArrowRight } from 'lucide-react';
import { PROGRAMS, TopicOption } from '../data/content';

interface ProgramsSectionProps {
  onSelectTopic: (topic: TopicOption) => void;
}

export function ProgramsSection({ onSelectTopic }: ProgramsSectionProps) {
  return (
    <section id="programs" className="py-20 md:py-28 border-b border-[#231F20]/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header */}
        <div className="max-w-[880px] mb-12 md:mb-14">
          <p className="text-xs font-medium tracking-[0.14em] text-[#3A4F41] mb-3">
            PROGRAMS
          </p>
          <h2 className="font-editorial text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.3] text-[#231F20]">
            추상적인 조언이 아닌,
            <br className="hidden sm:inline" /> 지금 직면한 과제에 바로 대입하는 전략
          </h2>
          <p className="mt-4 text-[15px] leading-[1.75] text-[#4A4442]">
            모든 세션은 지금 일터에서 맞닥뜨린 현실과 당면 과제를 기준으로 맞춤 설계됩니다.
            <br className="hidden sm:inline" /> 세션을 마치고 나면 선택 기준표, 대화·협상 순서, 90일 실행 우선순위처럼 바로 꺼내 쓸 수 있는 결과가 손에 남습니다.
          </p>
        </div>

        {/* 3 Scenario-Driven Strategy Cards (Text-only, Subgrid Horizontal Alignment) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 lg:grid-rows-[auto_auto_auto_auto_auto] gap-6 lg:gap-y-0 items-stretch">
          {PROGRAMS.map((program) => (
            <article
              id={`scenario-${program.id}`}
              key={program.id}
              className="group bg-[#FAF9F5] border border-[#231F20]/12 hover:border-[#3A4F41]/50 rounded-sm p-6 sm:p-7 grid grid-cols-1 lg:row-span-5 lg:grid-rows-subgrid transition-colors duration-200"
            >
              {/* Row 1: Header Metadata + Title + Summary */}
              <div className="pb-6">
                <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#231F20]/10">
                  <span className="font-sans-ui text-xs font-semibold tracking-[0.12em] text-[#3A4F41] tabular-nums">
                    SCENARIO {program.number}
                  </span>
                  <span className="text-xs text-[#6E6763]">{program.topicValue}</span>
                </div>

                <h3 className="mt-5 font-sans-ui text-[18px] font-semibold text-[#231F20] leading-[1.4]">
                  {program.title}
                </h3>
                <p className="mt-3 text-sm leading-[1.68] text-[#4A4442]">
                  {program.summary}
                </p>
              </div>

              {/* Row 2: Target & Immediate Challenge */}
              <div className="pt-5 pb-5 border-t border-[#231F20]/10">
                <p className="text-xs font-semibold text-[#231F20] mb-1.5">대상 및 직면 과제</p>
                <p className="text-[13.5px] leading-[1.65] text-[#4A4442]">{program.target}</p>
              </div>

              {/* Row 3: Core Questions */}
              <div className="pb-5">
                <p className="text-xs font-semibold text-[#231F20] mb-2">핵심 질문</p>
                <ul className="space-y-2">
                  {program.coreQuestions.map((question, idx) => (
                    <li
                      key={idx}
                      className="text-[13.5px] leading-[1.6] text-[#4A4442] flex items-start gap-2"
                    >
                      <span className="text-xs font-medium text-[#3A4F41] tabular-nums mt-0.5 shrink-0">
                        {idx + 1}.
                      </span>
                      <span>{question}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Row 4: Expected Outcome */}
              <div className="pt-4 pb-6 border-t border-[#231F20]/10">
                <p className="text-xs font-semibold text-[#231F20] mb-1.5">기대 결과</p>
                <p className="text-[13.5px] leading-[1.65] text-[#231F20] font-medium">
                  {program.outcome}
                </p>
              </div>

              {/* Row 5: Action CTA */}
              <div className="pt-1 self-end">
                <button
                  type="button"
                  onClick={() => onSelectTopic(program.topicValue)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-[#3A4F41] hover:text-[#231F20] transition-colors cursor-pointer"
                >
                  <span>이 주제로 사전 대화 신청하기</span>
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-5 text-xs sm:text-[13px] leading-[1.6] text-[#6E6763]">
          ※ 실제 세션 결과물은 현재 상황과 목표에 따라 달라질 수 있습니다.
        </p>
      </div>
    </section>
  );
}
