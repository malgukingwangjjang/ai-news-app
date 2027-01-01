import { ArticleImage } from "./article-image";
import { DeleteButton } from "./delete-button";
import type { ArticleItem } from "./queries";
import { SaveButton } from "./save-button";
import { Summary } from "./summary";

// 2026.12.26 형식 (한국 시간 기준)
const dateFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Seoul",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function formatDate(date: Date) {
  return dateFormat.format(date).replaceAll("-", ".");
}

export function ArticleCard({ article }: { article: ArticleItem }) {
  // 피드에서 온 주소이므로 http(s)만 링크로 만듭니다.
  const isWebUrl = /^https?:\/\//i.test(article.url);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 dark:border-navy-700 bg-white dark:bg-navy-900 shadow-xs transition-[translate,box-shadow,border-color] duration-200 focus-within:border-zinc-400 dark:focus-within:border-slate-400 hover:-translate-y-0.5 hover:border-zinc-400 dark:hover:border-slate-400 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      <ArticleImage src={article.imageUrl} />
      {/* 이미지 위에 겹치도록 이미지 뒤에 둡니다. */}
      <DeleteButton articleId={article.id} title={article.titleKo} />
      <div className="flex flex-1 flex-col p-5">
        {/* 출처와 발행일 */}
        <p className="flex items-baseline justify-between gap-3 text-xs">
          <span className="font-semibold text-zinc-900 dark:text-slate-100 wrap-anywhere">
            {article.source}
          </span>
          {article.publishedAt && (
            <time
              dateTime={article.publishedAt.toISOString()}
              className="shrink-0 text-zinc-500 dark:text-slate-400 tabular-nums"
            >
              {formatDate(article.publishedAt)}
            </time>
          )}
        </p>
        <h2 className="mt-2 mb-3 text-[19px] leading-[1.45] font-bold tracking-tight break-keep wrap-anywhere">
          {isWebUrl ? (
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="decoration-2 underline-offset-4 hover:text-blue-700 dark:hover:text-blue-300 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              {article.titleKo}
            </a>
          ) : (
            article.titleKo
          )}
        </h2>
        <Summary text={article.summaryKo} />
        <div className="mt-auto pt-4">
          {article.categoryName && (
            <span className="mb-3 inline-block rounded-md bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-700 dark:bg-navy-800 dark:text-slate-300">
              {article.categoryName}
            </span>
          )}
          <div className="flex items-center justify-between gap-3 border-t border-zinc-200 dark:border-navy-700 pt-3">
            {isWebUrl ? (
              <a
                href={article.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-sm font-medium text-blue-700 hover:underline dark:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-h-0"
              >
                원문 보기 ↗
              </a>
            ) : (
              <span />
            )}
            <SaveButton
              articleId={article.id}
              saved={article.notionPageId !== null}
            />
          </div>
        </div>
      </div>
    </article>
  );
}
