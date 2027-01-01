"use client";

import {
  createContext,
  startTransition,
  useActionState,
  useContext,
} from "react";

import { fetchNews, type FetchNewsState } from "./actions";
import {
  containerClass,
  primaryButtonClass,
  secondaryButtonClass,
} from "./styles";

// 버튼은 헤더에, 결과 문구는 목록 위에 있어 상태를 함께 씁니다.
const FetchNewsContext = createContext<{
  state: FetchNewsState;
  pending: boolean;
  run: () => void;
} | null>(null);

export function useFetchNews() {
  const value = useContext(FetchNewsContext);
  if (!value) {
    throw new Error("FetchNewsProvider 안에서 사용해야 합니다.");
  }
  return value;
}

export function FetchNewsProvider({ children }: { children: React.ReactNode }) {
  const [state, action, pending] = useActionState<FetchNewsState>(
    fetchNews,
    null,
  );

  return (
    <FetchNewsContext
      value={{ state, pending, run: () => startTransition(action) }}
    >
      {children}
    </FetchNewsContext>
  );
}

export function FetchNewsButton() {
  const { pending, run } = useFetchNews();

  return (
    <button
      type="button"
      disabled={pending}
      onClick={run}
      className={`${primaryButtonClass} whitespace-nowrap`}
    >
      {pending ? (
        "가져오는 중…"
      ) : (
        <span>
          {/* 좁은 화면에서는 헤더가 넘치지 않게 '가져오기'만 보여줍니다. */}
          <span className="max-[399px]:hidden">뉴스 </span>가져오기
        </span>
      )}
    </button>
  );
}

export function FetchNewsStatus() {
  const { state, pending, run } = useFetchNews();

  if (pending || !state) {
    return null;
  }

  return (
    <div className={`${containerClass} pt-6`}>
      {state.ok ? (
        <p
          role="status"
          className="text-sm text-zinc-700 dark:text-slate-300 break-keep"
        >
          {state.message}
        </p>
      ) : (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-red-50 dark:bg-red-950 p-4 text-sm text-red-700 dark:text-red-300"
        >
          <p>{state.message}</p>
          <button type="button" onClick={run} className={secondaryButtonClass}>
            다시 시도
          </button>
        </div>
      )}
    </div>
  );
}
