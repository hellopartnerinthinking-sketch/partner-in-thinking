import { useState } from 'react';
import { BRAND_ASSETS, CREDENTIALS_PROFILE } from '../data/content';

export function CredentialsSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="credentials" className="py-16 md:py-24 border-b border-[#231F20]/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-x-12 items-start">
          {/* Eyebrow: Top of section on mobile, top of right column (Row 1) on desktop */}
          <p className="text-xs font-medium tracking-[0.14em] text-[#3A4F41] leading-none mb-5 lg:mb-3 lg:col-start-2 lg:row-start-1">
            {CREDENTIALS_PROFILE.eyebrow}
          </p>

          {/* Left Column Group (Row 2: Portrait aligned with headline top; Row 3: Name aligned with stats) */}
          <div className="mb-10 lg:mb-0 lg:contents">
            {/* Row 2, Col 1: Slightly smaller portrait aligned optically with "20년 이상의 다국적..." */}
            <div className="lg:col-start-1 lg:row-start-2 lg:h-full lg:pt-1 lg:pb-6 lg:border-b lg:border-[#231F20]/12 flex flex-col justify-start">
              <div className="w-full max-w-[208px] p-1.5 bg-[#FAF9F5] border border-[#231F20]/12 rounded-sm">
                <div className="aspect-square rounded-[2px] overflow-hidden bg-[#EAE6DE] relative">
                  {!imgError ? (
                    <>
                      <img
                        src={BRAND_ASSETS.partnerPortrait}
                        alt="박원영 생각 파트너 프로필 사진"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="w-full h-full object-cover object-top sepia-[0.05] contrast-[0.98]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#231F20]/8 bg-[#F7F5F0]/[0.04]"
                      />
                    </>
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center">
                      <span className="font-sans-ui text-sm font-semibold text-[#231F20]">
                        {CREDENTIALS_PROFILE.name}
                      </span>
                      <span className="mt-1 text-xs text-[#4A4442]">
                        {CREDENTIALS_PROFILE.role}
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Row 3, Col 1: Name & Partner In Thinking aligned directly below the divider */}
            <div className="mt-3.5 pt-3.5 border-t border-[#231F20]/12 max-w-[208px] lg:max-w-none lg:mt-0 lg:pt-5 lg:border-t-0 lg:col-start-1 lg:row-start-3">
              <p className="font-sans-ui text-[15px] font-semibold text-[#231F20]">
                {CREDENTIALS_PROFILE.name}
              </p>
              <p className="text-xs font-medium text-[#3A4F41] mt-1 tracking-wide">
                {CREDENTIALS_PROFILE.role}
              </p>
            </div>
          </div>

          {/* Right Column Group (Row 2: Headline & Summary; Row 3: Summary Stats & Details) */}
          <div className="lg:contents">
            {/* Row 2, Col 2: Headline & Summary */}
            <div className="pb-6 border-b border-[#231F20]/12 lg:col-start-2 lg:row-start-2 lg:h-full min-w-0">
              <h2 className="font-sans-ui text-[clamp(1.65rem,2.6vw,2.2rem)] font-semibold leading-[1.34] tracking-[-0.02em] text-[#231F20] whitespace-pre-line">
                {CREDENTIALS_PROFILE.headline}
              </h2>
              <p className="mt-4 text-[15px] leading-[1.72] text-[#4A4442] whitespace-pre-line">
                {CREDENTIALS_PROFILE.summary}
              </p>
            </div>

            {/* Row 3, Col 2: 3-Column Summary Stats + Detailed Credentials */}
            <div className="pt-5 lg:col-start-2 lg:row-start-3 min-w-0">
              <div className="pb-5 border-b border-[#231F20]/12 grid grid-cols-1 sm:grid-cols-3 gap-5">
                {CREDENTIALS_PROFILE.highlightStats.map((stat) => (
                  <div key={stat.label}>
                    <p className="text-xs text-[#6E6763] mb-1">{stat.label}</p>
                    <p className="font-sans-ui text-[15px] font-semibold leading-[1.45] text-[#231F20] tabular-nums whitespace-pre-line">
                      {stat.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Field Experience & Grouped Certifications */}
              <div className="mt-7 space-y-7">
                {CREDENTIALS_PROFILE.credentialGroups.map((group) => (
                  <div key={group.category} className="space-y-2.5">
                    <h3 className="font-sans-ui text-sm font-semibold text-[#3A4F41] tracking-wide">
                      {group.category}
                    </h3>
                    <ul className="space-y-2.5">
                      {group.items.map((item, idx) => (
                        <li
                          key={idx}
                          className="text-sm leading-[1.62] text-[#231F20] flex items-start gap-2.5"
                        >
                          <span className="text-xs font-medium text-[#6E6763] tabular-nums mt-0.5 shrink-0">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="whitespace-pre-line [text-wrap:pretty]">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}

                {/* Academic Background (Compact, No Subtitle/Description) */}
                <div className="pt-6 border-t border-[#231F20]/12 space-y-2.5">
                  <h3 className="font-sans-ui text-sm font-semibold text-[#3A4F41] tracking-wide">
                    {CREDENTIALS_PROFILE.academicSection.category}
                  </h3>

                  <div className="space-y-2.5">
                    {CREDENTIALS_PROFILE.academicSection.items.map((record) => (
                      <div
                        key={record.degree}
                        className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 sm:gap-6"
                      >
                        <span className="text-sm font-normal text-[#231F20]">
                          {record.degree}
                        </span>
                        <span className="text-sm font-normal text-[#4A4442] shrink-0">
                          {record.institution}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
