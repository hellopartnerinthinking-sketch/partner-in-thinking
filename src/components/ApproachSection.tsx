import { useState } from 'react';
import { ShieldCheck, Scale, Compass } from 'lucide-react';
import {
  APPROACH_OPTIONAL_EXTENSIONS,
  APPROACH_PREWORK,
  APPROACH_STEPS,
  BRAND_ASSETS,
  CLIENT_OUTCOME_CASES,
  PARTNER_PRINCIPLES,
} from '../data/content';

export function ApproachSection() {
  const [imgError, setImgError] = useState(false);

  const principleIcons = [Scale, Compass, ShieldCheck];

  return (
    <section id="frame" className="py-20 md:py-28 bg-[#EFECE4]/55 border-b border-[#231F20]/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Top Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12 md:mb-14">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium tracking-[0.14em] text-[#3A4F41] mb-3">
              FRAME
            </p>
            <h2 className="font-editorial text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-[1.3] text-[#231F20]">
              막연한 대화가 아닌,
              <br />
              명료한 1+3 전략 설계 과정
            </h2>
            <p className="mt-4 text-[15px] leading-[1.72] text-[#4A4442]">
              사전 맥락 정리(1)로 현황을 먼저 짚은 뒤, 상황 진단·선택지 압축(90분) → 실행 전략 확정(60분) → 실행 점검 및 계획 수정(60분)으로 이어지는 1+3 전략 설계 프레임으로 진행합니다.
            </p>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/9] rounded-sm overflow-hidden border border-[#231F20]/10 bg-[#EFECE4]">
              {!imgError ? (
                <img
                  src={BRAND_ASSETS.approachImage}
                  alt="복잡한 요소들이 명료한 질서로 정돈되는 과정을 상징하는 건축적 정물"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center p-6 text-center">
                  <span className="font-editorial text-lg text-[#4A4442]">
                    Structured Thinking · Complexity to Clarity
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4-Card Process Grid: PRE-WORK + 01~03 (Label, Title, Description only) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {/* Card 0: PRE-WORK */}
          <div className="bg-[#FAF9F5] border border-[#231F20]/12 rounded-sm p-6 sm:p-7">
            <div className="min-h-[34px] flex items-baseline justify-between mb-5 pb-3 border-b border-[#231F20]/10">
              <span className="font-sans-ui text-xs font-semibold tracking-[0.12em] text-[#3A4F41]">
                {APPROACH_PREWORK.badge}
              </span>
              <span className="text-[11px] font-medium tracking-wider text-[#6E6763]">
                {APPROACH_PREWORK.subtitle}
              </span>
            </div>
            <h3 className="font-sans-ui text-[17px] font-semibold text-[#231F20] mb-3">
              {APPROACH_PREWORK.title}
            </h3>
            <p className="text-sm leading-[1.68] text-[#4A4442]">
              {APPROACH_PREWORK.description}
            </p>
          </div>

          {/* Cards 01~03: Core 3 Sessions */}
          {APPROACH_STEPS.map((step) => (
            <div
              key={step.number}
              className="bg-[#F7F5F0] border border-[#231F20]/12 rounded-sm p-6 sm:p-7"
            >
              <div className="min-h-[34px] flex items-baseline justify-between mb-5 pb-3 border-b border-[#231F20]/10">
                <span className="font-editorial text-2xl font-semibold leading-none text-[#3A4F41] tabular-nums">
                  {step.number}
                </span>
                <span className="text-xs font-semibold text-[#3A4F41] tabular-nums">
                  {step.duration}
                </span>
              </div>
              <h3 className="font-sans-ui text-[17px] font-semibold text-[#231F20] mb-3">
                {step.title}
              </h3>
              <p className="text-sm leading-[1.68] text-[#4A4442]">{step.description}</p>
            </div>
          ))}
        </div>

        {/* Standalone Core Program & Pricing Summary + Terms */}
        <div className="mt-6 space-y-1.5">
          <p className="text-sm sm:text-[15px] font-semibold text-[#231F20] tabular-nums">
            기본 구성: Pre-Work + 본 세션 3회 (90분 · 60분 · 60분) · 300,000원 (VAT 포함)
          </p>
          <p className="text-xs sm:text-[13px] leading-[1.65] text-[#231F20]/85 font-medium">
            세션 간 1~2주 간격 권장(상황에 따라 조율 가능) · 대면·화상·전화 중 선택 진행
          </p>
          <p className="text-xs sm:text-[13px] leading-[1.6] text-[#4A4442]">
            세션은 생각과 현장 실행을 점검할 시간을 확보하기 위해 개별 진행을 권장하나, 시급한 일정에 맞춰 세션을 조율해 진행할 수도 있습니다.
          </p>
        </div>

        {/* Optional Extensions: Clean Whitespace Stack without Horizontal Lines */}
        <div className="mt-10 md:mt-12">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 mb-5">
            <p className="text-sm font-semibold tracking-wide text-[#3A4F41]">
              추가 옵션 (필요 시 선택)
            </p>
            <p className="text-xs text-[#6E6763]">
              1+3 전략 설계 과정 이후 지속적인 변화와 심화 탐색이 필요할 때 연계하실 수 있습니다.
            </p>
          </div>

          <div className="space-y-4">
            {APPROACH_OPTIONAL_EXTENSIONS.map((option) => (
              <div
                key={option.title}
                className="flex flex-col md:flex-row md:items-baseline gap-1.5 md:gap-8"
              >
                <h4 className="font-sans-ui text-[17px] font-semibold text-[#231F20] md:w-48 shrink-0">
                  {option.title}
                </h4>
                <p className="text-sm leading-[1.68] text-[#4A4442]">{option.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Anonymous Client Outcome Cases (BEFORE -> AFTER) */}
        <div className="mt-12 md:mt-14 pt-10 border-t border-[#231F20]/10">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 mb-6">
            <h3 className="font-sans-ui text-base font-semibold text-[#231F20]">
              실제 변화 사례
            </h3>
            <p className="text-[11px] font-medium tracking-[0.12em] text-[#6E6763]">
              BEFORE → AFTER
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 md:grid-rows-[auto_auto_auto] gap-6 md:gap-y-0 items-stretch">
            {CLIENT_OUTCOME_CASES.map((item) => (
              <article
                key={`${item.context}-${item.role}`}
                className="bg-[#FAF9F5] border border-[#231F20]/12 rounded-sm p-6 sm:p-8 grid grid-cols-1 md:row-span-3 md:grid-rows-subgrid"
              >
                {/* Row 1: Header Metadata */}
                <div className="flex items-baseline justify-between gap-3 pb-4 border-b border-[#231F20]/10">
                  <span className="text-xs font-semibold tracking-wide text-[#3A4F41]">
                    {item.context}
                  </span>
                  <span className="text-xs text-[#6E6763]">{item.role}</span>
                </div>

                {/* Row 2: BEFORE */}
                <div className="pt-5 pb-5">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#6E6763] mb-2">
                    BEFORE
                  </p>
                  <p className="text-sm leading-[1.7] text-[#4A4442]">
                    &ldquo;{item.before}&rdquo;
                  </p>
                </div>

                {/* Row 3: AFTER */}
                <div className="pt-5 border-t border-[#231F20]/10">
                  <p className="text-[11px] font-semibold tracking-[0.12em] text-[#3A4F41] mb-2">
                    AFTER
                  </p>
                  <p className="text-sm sm:text-[15px] leading-[1.72] text-[#231F20] font-medium">
                    &ldquo;{item.after}&rdquo;
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Confidentiality & Partnership Principles Box */}
        <div className="mt-12 md:mt-14 bg-[#3A4F41] text-[#F7F5F0] rounded-sm p-7 sm:p-10">
          <div className="mb-8 pb-6 border-b border-[#F7F5F0]/15">
            <p className="text-xs tracking-[0.14em] text-[#F7F5F0]/75 mb-2">
              CORE PRINCIPLES
            </p>
            <h3 className="font-editorial text-2xl sm:text-[26px] font-medium tracking-wide">
              안전하고 객관적인 전략 설계를 위한 세 가지 약속
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {PARTNER_PRINCIPLES.map((principle, idx) => {
              const IconComponent = principleIcons[idx] || ShieldCheck;
              return (
                <div key={principle.title} className="space-y-3">
                  <IconComponent className="w-5 h-5 text-[#F7F5F0]/85" aria-hidden="true" />
                  <h4 className="font-sans-ui text-base font-semibold text-[#F7F5F0]">
                    {principle.title}
                  </h4>
                  <p className="text-sm leading-[1.7] text-[#F7F5F0]/85">
                    {principle.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
