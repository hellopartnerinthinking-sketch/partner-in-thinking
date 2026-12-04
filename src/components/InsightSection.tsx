import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  BLOG_MAIN_URL,
  INSIGHT_ARTICLES,
  InsightCategory,
} from '../data/content';

type FilterTab = '전체' | InsightCategory;

const CATEGORIES: FilterTab[] = [
  '전체',
  '커리어·전환',
  '상사·조직 관계',
  '의사결정·실행 전략',
];

export function InsightSection() {
  const [selectedCategory, setSelectedCategory] = useState<FilterTab>('전체');

  const filteredArticles =
    selectedCategory === '전체'
      ? INSIGHT_ARTICLES.filter((article) => article.featuredInAll).sort(
          (a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99)
        )
      : INSIGHT_ARTICLES.filter((article) => article.category === selectedCategory);

  return (
    <section id="insight" className="py-20 md:py-28 bg-[#EFECE4]/45 border-b border-[#231F20]/10">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        {/* Section Header + Category Tabs */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-[0.14em] text-[#3A4F41] mb-3">
              INSIGHT
            </p>
            <h2 className="font-editorial text-[clamp(1.75rem,3vw,2.45rem)] font-semibold leading-[1.3] text-[#231F20]">
              현장에서 바로 꺼내 쓰는
              <br />
              커리어·관계·의사결정 전략 노트
            </h2>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="인사이트 카테고리 필터"
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#EFECE4] border border-[#231F20]/10 rounded-sm self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 text-xs sm:text-[13px] font-medium rounded-sm transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#231F20] text-[#F7F5F0]'
                      : 'text-[#4A4442] hover:text-[#231F20]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2-Column Editorial Article Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {filteredArticles.map((article) => {
            const isComingSoon = Boolean(article.isComingSoon);
            return (
              <article
                key={article.id}
                className={`group bg-[#F7F5F0] border rounded-sm p-7 sm:p-8 flex flex-col justify-between transition-colors duration-200 ${
                  isComingSoon
                    ? 'border-[#231F20]/10'
                    : 'border-[#231F20]/12 hover:border-[#3A4F41]/55'
                }`}
              >
                <div>
                  {/* Unboxed Metadata: Category only */}
                  <p className="text-xs font-medium text-[#3A4F41] mb-4">
                    {article.category}
                  </p>

                  <h3
                    className={`font-sans-ui text-lg sm:text-[19px] font-semibold leading-[1.45] md:min-h-[3.45rem] ${
                      isComingSoon
                        ? 'text-[#231F20]'
                        : 'text-[#231F20] group-hover:text-[#3A4F41] transition-colors'
                    }`}
                  >
                    {isComingSoon ? (
                      <span>{article.title}</span>
                    ) : (
                      <a
                        href={article.blogUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block"
                      >
                        {article.title}
                      </a>
                    )}
                  </h3>

                  <p className="mt-3.5 text-sm leading-[1.72] text-[#4A4442]">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#231F20]/10">
                  {isComingSoon ? (
                    <span className="inline-flex items-center text-sm font-medium text-[#6E6763] select-none">
                      발행 예정
                    </span>
                  ) : (
                    <a
                      href={article.blogUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#231F20] hover:text-[#3A4F41] transition-colors"
                    >
                      <span>원문 읽기</span>
                      <ArrowRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        {/* Generously Spaced Centered Standalone External Blog CTA */}
        <div className="mt-14 md:mt-16 flex justify-center">
          <a
            href={BLOG_MAIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-medium bg-[#FAF9F5] text-[#231F20] border border-[#231F20]/25 hover:border-[#3A4F41] hover:bg-[#3A4F41] hover:text-[#F7F5F0] transition-colors duration-150 rounded-sm whitespace-nowrap"
          >
            <span>더 많은 전략 노트 보기 (네이버 블로그 바로가기)</span>
            <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
