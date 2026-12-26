import type { ArticleItem } from "./queries";
import { secondaryButtonClass } from "./styles";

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
    <article className="flex h-full flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-5 shadow-xs transition-shadow hover:shadow-md">
      <span className="self-start rounded-full bg-zinc-100 px-2.5 py-0.5 text-xs font-medium text-zinc-700">
        {article.categoryName}
      </span>
      <h2 className="text-lg font-semibold leading-snug break-keep wrap-anywhere">
        {article.titleKo}
      </h2>
      <p className="line-clamp-5 text-[15px] leading-7 text-zinc-700 break-keep wrap-anywhere">
        {article.summaryKo}
      </p>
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
            className="text-sm font-medium text-blue-700 hover:underline"
          >
            원문 보기 ↗
          </a>
        ) : (
          <span />
        )}
        {article.notionPageId ? (
          <span className="text-sm text-emerald-700">✓ 저장됨</span>
        ) : (
          <button
            type="button"
            disabled
            title="아직 준비 중인 기능입니다"
            className={secondaryButtonClass}
          >
            Notion 저장
          </button>
        )}
      </div>
    </article>
  );
}
