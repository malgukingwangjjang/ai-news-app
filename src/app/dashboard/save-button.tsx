"use client";

import { useState, useTransition } from "react";

import { saveNewsAction, type SaveNewsState } from "./notion-actions";
import { savedButtonClass, secondaryButtonClass } from "./styles";

export function SaveButton({
  articleId,
  saved,
}: {
  articleId: number;
  saved: boolean;
}) {
  const [state, setState] = useState<SaveNewsState>({ saved: false });
  const [pending, startTransition] = useTransition();

  if (saved || state.saved) {
    return (
      <button type="button" disabled className={savedButtonClass}>
        ✓ 저장됨
      </button>
    );
  }

  function save() {
    setState({ saved: false });
    startTransition(async () => {
      try {
        const result = await saveNewsAction(articleId);
        startTransition(() => setState(result));
      } catch {
        startTransition(() =>
          setState({ saved: false, error: "Notion에 저장하지 못했습니다." }),
        );
      }
    });
  }

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        disabled={pending}
        onClick={save}
        className={secondaryButtonClass}
      >
        {pending ? "저장 중…" : state.error ? "다시 시도" : "뉴스 저장"}
      </button>
      {state.error && !pending && (
        <p
          role="alert"
          className="text-right text-xs text-red-700 dark:text-red-300 break-keep"
        >
          {state.error}
        </p>
      )}
    </div>
  );
}
