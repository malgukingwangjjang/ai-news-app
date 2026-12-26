"use client";

import { useState } from "react";

import { ArticleCard } from "./article-card";
import { CategoryBar } from "./category-bar";
import { Pagination } from "./pagination";
import type { ArticleItem, CategoryItem } from "./queries";
import { gridClass, secondaryButtonClass } from "./styles";

const PAGE_SIZE = 9;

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

  const visible =
    selectedId === null
      ? articles
      : articles.filter((article) => article.categoryId === selectedId);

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

  function changePage(next: number) {
    setPage(next);
    window.scrollTo({ top: 0 });
  }

  return (
    <>
      <CategoryBar
        categories={categories}
        selectedId={selectedId}
        onSelect={selectCategory}
      />

      {visible.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-zinc-300 bg-white px-4 py-16 text-center break-keep">
          {articles.length === 0 ? (
            <>
              <p className="font-semibold text-zinc-900">아직 뉴스가 없습니다.</p>
              <p className="text-sm text-zinc-500">
                &apos;뉴스 가져오기&apos;를 눌러 보세요.
              </p>
            </>
          ) : (
            <>
              <p className="text-zinc-500">이 카테고리에는 뉴스가 없습니다.</p>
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
