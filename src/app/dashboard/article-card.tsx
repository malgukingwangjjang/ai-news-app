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
    <article className="relative flex h-full flex-col overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-xs transition-shadow hover:shadow-md">
      <ArticleImage src={article.imageUrl} />
      {/* 이미지 위에 겹치도록 이미지 뒤에 둡니다. */}
      <DeleteButton articleId={article.id} title={article.titleKo} />
      <div className="flex flex-1 flex-col gap-3 p-5">
        {article.categoryName && (
          <span className="self-start rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700">
            {article.categoryName}
          </span>
        )}
        <h2 className="text-lg font-semibold leading-snug break-keep wrap-anywhere">
          {article.titleKo}
        </h2>
        <Summary text={article.summaryKo} />
        <p className="mt-auto text-xs text-zinc-500">
          {article.source}
          {article.publishedAt && ` · ${formatDate(article.publishedAt)}`}
        </p>
        <div className="flex items-center justify-between border-t border-zinc-100 pt-3">
          {isWebUrl ? (
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center text-sm font-medium text-blue-700 hover:underline sm:min-h-0"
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
    </article>
  );
}
