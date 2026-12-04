interface FooterProps {
  onOpenAdmin?: () => void;
}

export function Footer({ onOpenAdmin }: FooterProps) {
  return (
    <footer className="bg-[#EFECE4] border-t border-[#231F20]/12 py-12 md:py-16">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-8 pb-10 border-b border-[#231F20]/10">
          <div className="space-y-2.5 max-w-sm">
            <p className="font-sans-ui text-sm font-semibold tracking-[0.08em] text-[#231F20]">
              PARTNER IN THINKING · 생각 파트너
            </p>
            <p className="font-editorial italic text-base text-[#3A4F41]">
              Complexity to Clarity
            </p>
            <p className="text-xs leading-[1.65] text-[#6E6763]">
              커리어의 기로와 복잡한 직장 내 관계 속에서 지금 상황을 냉철하게 진단하고, 흔들리지 않는 선택 기준과 실행 전략을 설계하는 1:1 전략 파트너입니다.
            </p>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-3 text-xs font-medium text-[#4A4442]">
            <a href="#home" className="hover:text-[#231F20] transition-colors">
              Home
            </a>
            <a href="#programs" className="hover:text-[#231F20] transition-colors">
              Programs
            </a>
            <a href="#frame" className="hover:text-[#231F20] transition-colors">
              Frame
            </a>
            <a href="#credentials" className="hover:text-[#231F20] transition-colors">
              Credentials
            </a>
            <a href="#insight" className="hover:text-[#231F20] transition-colors">
              Insight
            </a>
            <a href="#contact" className="hover:text-[#231F20] transition-colors">
              Contact
            </a>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#6E6763]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>© 2026 PARTNER IN THINKING (생각 파트너). All rights reserved.</p>
            {onOpenAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                className="text-[11px] text-[#6E6763]/80 hover:text-[#231F20] underline underline-offset-4 transition-colors cursor-pointer"
              >
                관리자
              </button>
            )}
          </div>
          <p>철저한 비밀 보장 · 1:1 전략 파트너십</p>
        </div>
      </div>
    </footer>
  );
}
