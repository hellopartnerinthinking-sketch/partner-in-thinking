import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { BRAND_ASSETS, HERO_CONTENT, VALUE_PILLARS } from '../data/content';

interface HeroSectionProps {
  onOpenInquiry: () => void;
}

export function HeroSection({ onOpenInquiry }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="home" className="pt-28 md:pt-36 pb-16 md:pb-24 border-b border-[#231F20]/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Main Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Narrative Column */}
          <div className="lg:col-span-7 py-4 lg:py-8">
            <p className="font-editorial italic text-lg md:text-xl text-[#3A4F41] tracking-wide mb-4">
              {HERO_CONTENT.subLabel}
            </p>

            <h1 className="font-sans-ui text-[clamp(1.75rem,2.75vw,2.45rem)] font-semibold leading-[1.36] tracking-[-0.025em] text-[#231F20] whitespace-pre-line">
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-6 text-[15px] md:text-base leading-[1.78] text-[#4A4442] max-w-[54ch]">
              {HERO_CONTENT.lead}
            </p>
          </div>

          {/* Right Editorial Photography */}
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] lg:aspect-[5/4] rounded-sm overflow-hidden border border-[#231F20]/10 bg-[#EFECE4]">
              {!imgError ? (
                <img
                  src={BRAND_ASSETS.heroImage}
                  alt="차분한 자연광이 들어오는 1:1 전략 대화 공간과 원목 테이블"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EFECE4] to-[#E4DFD3]">
                  <span className="font-editorial text-2xl text-[#231F20]">PARTNER IN THINKING</span>
                  <span className="mt-2 text-sm text-[#4A4442]">Complexity to Clarity</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 3-Column Core Value Strip */}
        <div className="mt-14 md:mt-16 pt-10 border-t border-[#231F20]/12 grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {VALUE_PILLARS.map((pillar) => (
            <div key={pillar.index} className="space-y-2.5">
              <div className="flex items-baseline gap-2.5">
                <span className="text-xs font-medium text-[#3A4F41] tabular-nums tracking-wider">
                  {pillar.index}.
                </span>
                <h2 className="font-sans-ui text-base font-semibold text-[#231F20]">
                  {pillar.title}
                </h2>
              </div>
              <p className="text-sm leading-[1.7] text-[#4A4442]">{pillar.description}</p>
            </div>
          ))}
        </div>

        {/* Dark Strategic Banner with Single Right-Aligned CTA */}
        <div className="mt-12 md:mt-14 p-8 sm:p-10 lg:p-11 bg-[#231F20] text-[#F7F5F0] rounded-sm grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3.5">
              <p className="text-[11px] font-medium tracking-[0.14em] text-[#F7F5F0]/65">
                {HERO_CONTENT.messageBanner.eyebrow}
              </p>
              <p className="font-sans-ui text-xl sm:text-[22px] font-semibold leading-[1.48] tracking-[-0.015em] text-[#F7F5F0]">
                {HERO_CONTENT.messageBanner.urgencyLine1}
                <br className="hidden sm:inline" />{' '}
                {HERO_CONTENT.messageBanner.urgencyLine2}
              </p>
            </div>
            <p className="text-sm sm:text-[15px] text-[#F7F5F0]/80 leading-[1.7] max-w-[48ch]">
              {HERO_CONTENT.messageBanner.prompt}
            </p>
          </div>

          <div className="lg:col-span-6 lg:pl-10 lg:border-l lg:border-[#F7F5F0]/15 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-medium tracking-wide text-[#F7F5F0]/70">
                첫 대화에서 짚어보는 세 가지
              </p>
              <ul className="space-y-2">
                {HERO_CONTENT.messageBanner.checkpoints.map((point, idx) => (
                  <li
                    key={point}
                    className="text-sm text-[#F7F5F0]/90 flex items-baseline gap-3 leading-[1.55]"
                  >
                    <span className="text-xs font-medium text-[#F7F5F0]/55 tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[#F7F5F0] text-[#231F20] hover:bg-[#EFECE4] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
              >
                <span>{HERO_CONTENT.messageBanner.ctaLabel}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <p className="text-xs text-[#F7F5F0]/65 leading-[1.5]">
                {HERO_CONTENT.messageBanner.reassurance}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
