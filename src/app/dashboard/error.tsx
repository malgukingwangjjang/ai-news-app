"use client";

import { useEffect } from "react";

import { containerClass, secondaryButtonClass } from "./styles";

export default function DashboardError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className={`${containerClass} py-6`}>
      <div
        role="alert"
        className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-red-50 dark:bg-red-950 p-4 text-sm text-red-700 dark:text-red-300"
      >
        <p>뉴스를 불러오지 못했습니다.</p>
        <button
          type="button"
          onClick={() => retry()}
          className={secondaryButtonClass}
        >
          다시 시도
        </button>
      </div>
    </main>
  );
}
