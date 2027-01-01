"use client";

import { useState } from "react";

import { ArticleCard } from "./article-card";
import { CategoryBar } from "./category-bar";
import { useFetchNews } from "./fetch-news";
import { Pagination } from "./pagination";
import type { ArticleItem, CategoryItem } from "./queries";
import { SearchBar } from "./search-bar";
import { CardSkeleton } from "./skeleton";
import { gridClass, secondaryButtonClass } from "./styles";

const PAGE_SIZE = 9;
const FETCHING_SKELETON_COUNT = 3;

export function ArticleBoard({
  articles,
  categories,
}: {
  articles: ArticleItem[];
  categories: CategoryItem[];
}) {
  // null은 '전체'
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const [page, setPage] = useState(1);

  // 검색을 실행한 검색어. 빈 문자열이면 검색하지 않은 상태입니다.
  const [query, setQuery] = useState("");

  const { pending: fetching } = useFetchNews();

  const inCategory =
    selectedId === null
      ? articles
      : articles.filter((article) => article.categoryId === selectedId);

  // 선택한 카테고리 안에서 한국어 제목과 요약을 대소문자 구분 없이 검색합니다.
  const keyword = query.toLowerCase();
  const visible = keyword
    ? inCategory.filter((article) =>
        [article.titleKo, article.summaryKo].some((text) =>
          text?.toLowerCase().includes(keyword),
        ),
      )
    : inCategory;

  // 기사 수가 줄어도 없는 페이지를 가리키지 않게 합니다.
  const pageCount = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageArticles = visible.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE,
  );

  // 카테고리를 바꾸면 첫 페이지부터 보여줍니다.
  function selectCategory(id: number | null) {
    setSelectedId(id);
    setPage(1);
  }

  function search(next: string) {
    setQuery(next);
    setPage(1);
  }

  // 새 뉴스는 최신순 목록의 앞에 들어오므로 첫 페이지에만 자리를 보여줍니다.
  const showSkeletons = fetching && currentPage === 1;

  function changePage(next: number) {
    setPage(next);
    window.scrollTo({ top: 0 });
  }

  return (
    <>
      <SearchBar query={query} onSearch={search} />

      <CategoryBar
        categories={categories}
        selectedId={selectedId}
        onSelect={selectCategory}
      />

      {/* 스크린 리더가 바뀐 문구를 읽도록 영역은 항상 둡니다. */}
      <p role="status" className="sr-only">
        {showSkeletons && "새 뉴스를 가져오는 중…"}
      </p>

      {visible.length === 0 && !showSkeletons ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-zinc-300 dark:border-navy-700 bg-white dark:bg-navy-900 px-4 py-16 text-center break-keep">
          {articles.length === 0 ? (
            <>
              <p className="font-semibold text-zinc-900 dark:text-slate-100">
                아직 뉴스가 없습니다.
              </p>
              <p className="text-sm text-zinc-500 dark:text-slate-400">
                &apos;뉴스 가져오기&apos;를 눌러 보세요.
              </p>
            </>
          ) : query ? (
            <p
              role="status"
              className="text-zinc-500 dark:text-slate-400 wrap-anywhere"
            >
              &apos;{query}&apos; 검색 결과가 없습니다.
            </p>
          ) : (
            <>
              <p className="text-zinc-500 dark:text-slate-400">
                이 카테고리에는 뉴스가 없습니다.
              </p>
              <button
                type="button"
                onClick={() => selectCategory(null)}
                className={secondaryButtonClass}
              >
                전체 보기
              </button>
            </>
          )}
        </div>
      ) : (
        <>
          <ul className={gridClass}>
            {showSkeletons &&
              Array.from({ length: FETCHING_SKELETON_COUNT }, (_, i) => (
                <li
                  key={`skeleton-${i}`}
                  aria-hidden="true"
                  className="animate-pulse"
                >
                  <CardSkeleton />
                </li>
              ))}
            {pageArticles.map((article) => (
              <li key={article.id}>
                <ArticleCard article={article} />
              </li>
            ))}
          </ul>
          {pageCount > 1 && (
            <Pagination
              page={currentPage}
              pageCount={pageCount}
              onChange={changePage}
            />
          )}
        </>
      )}
    </>
  );
}
