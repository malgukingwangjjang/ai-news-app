"use client";

import { useState, useTransition } from "react";

import { deleteArticleAction } from "./article-actions";
import { DELETE_BUTTON_CLASS } from "./styles";

export function DeleteButton({
  articleId,
  title,
}: {
  articleId: number;
  title: string;
}) {
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  function remove() {
    setError(null);
    startTransition(async () => {
      try {
        const result = await deleteArticleAction(articleId);
        startTransition(() => setError(result));
      } catch {
        startTransition(() => setError("뉴스를 삭제하지 못했습니다."));
      }
    });
  }

  return (
    <div className="absolute top-2 right-2 flex flex-col items-end gap-1">
      <button
        type="button"
        disabled={pending}
        onClick={remove}
        aria-label={`뉴스 삭제: ${title}`}
        title="삭제"
        className={DELETE_BUTTON_CLASS}
      >
        <span aria-hidden="true">✕</span>
      </button>
      {error && !pending && (
        <p
          role="alert"
          className="rounded-lg bg-red-50 dark:bg-red-950 px-2 py-1 text-xs text-red-700 dark:text-red-300 break-keep"
        >
          {error}
        </p>
      )}
    </div>
  );
}
