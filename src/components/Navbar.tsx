import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenInquiry: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Programs', href: '#programs' },
  { label: 'Frame', href: '#frame' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Insight', href: '#insight' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ onOpenInquiry }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 16);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#F7F5F0]/95 backdrop-blur-md border-b border-[#231F20]/12'
          : 'bg-[#F7F5F0]/85 backdrop-blur-sm border-b border-[#231F20]/8'
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 h-16 md:h-[72px] flex items-center justify-between gap-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="font-sans-ui text-[15px] md:text-base font-semibold tracking-[0.08em] text-[#231F20] whitespace-nowrap shrink-0"
        >
          PARTNER IN THINKING
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="주요 메뉴"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#4A4442]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="relative py-1 hover:text-[#231F20] transition-colors duration-150 whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-px after:bg-[#3A4F41] hover:after:w-full after:transition-all after:duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenInquiry}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium bg-[#231F20] text-[#F7F5F0] hover:bg-[#3A4F41] transition-colors duration-150 rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            문의하기
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-[#231F20] hover:bg-[#EFECE4] rounded-sm transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#F7F5F0] border-b border-[#231F20]/12 px-5 py-5">
          <nav aria-label="모바일 메뉴" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href);
                }}
                className="py-3 px-2 text-base font-medium text-[#231F20] border-b border-[#231F20]/8 last:border-b-0 hover:text-[#3A4F41] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-4">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenInquiry();
                }}
                className="w-full py-3.5 px-5 text-sm font-medium bg-[#231F20] text-[#F7F5F0] hover:bg-[#3A4F41] transition-colors rounded-sm cursor-pointer"
              >
                문의하기
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
