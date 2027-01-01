"use client";

import { useState } from "react";

import { primaryButtonClass, secondaryButtonClass } from "./styles";

// 입력 중인 값은 여기서만 들고, '검색' 버튼이나 Enter를 눌렀을 때 검색어를 넘깁니다.
export function SearchBar({
  query,
  onSearch,
}: {
  query: string;
  onSearch: (query: string) => void;
}) {
  const [value, setValue] = useState(query);

  function submit(event: React.FormEvent) {
    event.preventDefault();
    onSearch(value.trim());
  }

  function reset() {
    setValue("");
    onSearch("");
  }

  return (
    <form role="search" onSubmit={submit} className="flex items-center gap-2">
      <input
        type="search"
        value={value}
        aria-label="뉴스 검색어"
        placeholder="키워드로 뉴스 검색"
        onChange={(event) => setValue(event.target.value)}
        className="min-h-11 min-w-0 flex-1 rounded-lg border border-zinc-200 dark:border-navy-700 bg-white dark:bg-navy-900 px-3 py-2 text-sm text-zinc-900 dark:text-slate-100 placeholder:text-zinc-500 dark:placeholder:text-slate-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-h-0"
      />
      <button
        type="submit"
        className={`${primaryButtonClass} whitespace-nowrap`}
      >
        검색
      </button>
      {query && (
        <button
          type="button"
          onClick={reset}
          className={`${secondaryButtonClass} whitespace-nowrap`}
        >
          초기화
        </button>
      )}
    </form>
  );
}
