"use client";

import { useState } from "react";

import { ArticleCard } from "./article-card";
import type { ArticleItem, CategoryItem } from "./queries";
import { gridClass } from "./styles";

const chipClass =
  "rounded-full border px-3.5 py-1.5 text-sm font-medium cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50";

export function ArticleBoard({
  articles,
  categories,
}: {
  articles: ArticleItem[];
  categories: CategoryItem[];
}) {
  // null은 '전체'
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const visible =
    selectedId === null
      ? articles
      : articles.filter((article) => article.categoryId === selectedId);

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        {[{ id: null, name: "전체" }, ...categories].map((category) => {
          const selected = category.id === selectedId;
          return (
            <button
              key={category.id ?? "all"}
              type="button"
              aria-pressed={selected}
              onClick={() => setSelectedId(category.id)}
              className={`${chipClass} ${
                selected
                  ? "border-zinc-900 bg-zinc-900 text-white"
                  : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100"
              }`}
            >
              {category.name}
            </button>
          );
        })}
        <button
          type="button"
          disabled
          title="아직 준비 중인 기능입니다"
          className={`${chipClass} border-dashed border-zinc-400 text-zinc-600`}
        >
          + 카테고리 추가
        </button>
      </div>

      {visible.length === 0 ? (
        <p className="py-16 text-center text-zinc-500">
          {articles.length === 0
            ? "아직 뉴스가 없습니다. '뉴스 가져오기'를 눌러 보세요."
            : "이 카테고리에는 뉴스가 없습니다."}
        </p>
      ) : (
        <ul className={gridClass}>
          {visible.map((article) => (
            <li key={article.id}>
              <ArticleCard article={article} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
