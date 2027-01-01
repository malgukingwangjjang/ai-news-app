import { secondaryButtonClass } from "./styles";

// 현재 페이지 앞뒤로 보여줄 번호 수
const SIBLINGS = 2;

const numberClass =
  "min-h-11 min-w-11 cursor-pointer rounded-lg border px-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-h-9 sm:min-w-9";

// 1, 현재 페이지 주변, 마지막 페이지를 고르고 끊긴 곳에 "..."을 넣습니다.
function getPageItems(page: number, pageCount: number) {
  const start = Math.max(2, page - SIBLINGS);
  const end = Math.min(pageCount - 1, page + SIBLINGS);
  const items: (number | "start-ellipsis" | "end-ellipsis")[] = [1];

  if (start > 2) items.push("start-ellipsis");
  for (let number = start; number <= end; number++) items.push(number);
  if (end < pageCount - 1) items.push("end-ellipsis");
  if (pageCount > 1) items.push(pageCount);

  return items;
}

export function Pagination({
  page,
  pageCount,
  onChange,
}: {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
}) {
  const items = getPageItems(page, pageCount);

  return (
    <nav
      aria-label="페이지"
      className="flex flex-wrap items-center justify-center gap-2"
    >
      <button
        type="button"
        disabled={page === 1}
        onClick={() => onChange(1)}
        className={secondaryButtonClass}
      >
        처음
      </button>
      <button
        type="button"
        disabled={page === 1}
        onClick={() => onChange(page - 1)}
        className={secondaryButtonClass}
      >
        이전
      </button>
      {items.map((item) =>
        typeof item === "number" ? (
          <button
            key={item}
            type="button"
            aria-current={item === page ? "page" : undefined}
            aria-label={`${item}페이지`}
            onClick={() => onChange(item)}
            className={`${numberClass} ${
              item === page
                ? "border-zinc-900 bg-zinc-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-navy-950"
                : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-navy-700 dark:bg-navy-900 dark:text-slate-300 dark:hover:bg-navy-800"
            }`}
          >
            {item}
          </button>
        ) : (
          <span
            key={item}
            className="px-1 text-sm text-zinc-500 dark:text-slate-400"
          >
            ...
          </span>
        ),
      )}
      <button
        type="button"
        disabled={page === pageCount}
        onClick={() => onChange(page + 1)}
        className={secondaryButtonClass}
      >
        다음
      </button>
      <button
        type="button"
        disabled={page === pageCount}
        onClick={() => onChange(pageCount)}
        className={secondaryButtonClass}
      >
        끝
      </button>
    </nav>
  );
}
