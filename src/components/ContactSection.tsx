import { TopicOption } from '../data/content';
import { InquiryForm } from './InquiryForm';

interface ContactSectionProps {
  selectedTopic: TopicOption;
}

export function ContactSection({ selectedTopic }: ContactSectionProps) {
  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Context & Reassurance Column */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-medium tracking-[0.14em] text-[#3A4F41] mb-3">
                CONTACT
              </p>
              <h2 className="font-editorial text-[clamp(1.75rem,3vw,2.45rem)] font-semibold leading-[1.3] text-[#231F20]">
                혼자 고민하던
                <br />
                시간에서 벗어나,
                <br />
                객관적인 전략의
                <br />
                첫 단추를 점검하세요.
              </h2>
            </div>

            <p className="text-[15px] leading-[1.75] text-[#4A4442]">
              프로그램 신청을 먼저 결정하실 필요가 없습니다. 다만 결정을 미루거나 어긋난 대응을 이어가는 동안 현업의 주도권과 쓸 수 있는 선택지는 조금씩 줄어듭니다. 20~30분간의 사전 대화를 통해 지금 겪고 있는 문제의 핵심을 정확히 짚어내고, 1+3 전략 세션으로 풀어낼 사안인지 전문가의 의견을 확인해 보세요.
            </p>

            <div className="pt-6 border-t border-[#231F20]/12 space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#231F20] mb-1">사전 대화 진행 방식</p>
                <p className="text-sm text-[#4A4442] leading-[1.6]">
                  전화, 카카오톡 또는 온라인 화상 미팅
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-[#231F20] mb-1">비밀 유지 원칙</p>
                <p className="text-sm text-[#4A4442] leading-[1.6]">
                  신청서에 남겨주신 내용과 대화 기록은 대표 파트너 본인 외에 누구에게도 공유되지 않습니다.
                </p>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 pt-0.5">
                <span className="text-xs font-semibold text-[#231F20] shrink-0">
                  직접 이메일 문의
                </span>
                <span className="text-xs text-[#6E6763]" aria-hidden="true">
                  ·
                </span>
                <a
                  href="mailto:hello.partnerinthinking@gmail.com"
                  className="text-sm font-medium text-[#3A4F41] hover:underline"
                >
                  hello.partnerinthinking@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-[#FAF9F5] border border-[#231F20]/12 rounded-sm p-6 sm:p-9">
            <InquiryForm initialTopic={selectedTopic} idPrefix="section-contact" />
          </div>
        </div>
      </div>
    </section>
  );
}
