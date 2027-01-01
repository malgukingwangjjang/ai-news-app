"use client";

import { useState, useTransition } from "react";

import {
  createCategoryAction,
  deleteCategoryAction,
  renameCategoryAction,
} from "./category-actions";
import type { CategoryItem } from "./queries";
import { dangerButtonClass, secondaryButtonClass } from "./styles";

const chipClass =
  "min-h-11 sm:min-h-0 rounded-full border px-3.5 py-1.5 text-sm font-medium cursor-pointer transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50";

export function CategoryBar({
  categories,
  selectedId,
  onSelect,
}: {
  categories: CategoryItem[];
  selectedId: number | null;
  onSelect: (id: number | null) => void;
}) {
  // 입력칸을 연 상태. null이면 닫혀 있습니다.
  const [editing, setEditing] = useState<"add" | "rename" | null>(null);
  const [name, setName] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const selected = categories.find((category) => category.id === selectedId);

  function open(mode: "add" | "rename") {
    setEditing(mode);
    setName(mode === "rename" ? (selected?.name ?? "") : "");
    setError(null);
  }

  function close() {
    setEditing(null);
    setError(null);
  }

  function select(id: number | null) {
    close();
    onSelect(id);
  }

  function save(event: React.FormEvent) {
    event.preventDefault();
    if (pending) return;

    startTransition(async () => {
      const failure =
        editing === "rename" && selected
          ? await renameCategoryAction(selected.id, name)
          : await createCategoryAction(name);
      if (failure) {
        setError(failure);
      } else {
        close();
      }
    });
  }

  function remove() {
    if (!selected) return;
    if (!window.confirm("이 카테고리의 뉴스는 '기타'로 옮겨집니다.")) return;

    startTransition(async () => {
      const failure = await deleteCategoryAction(selected.id);
      if (failure) {
        setError(failure);
      } else {
        select(null);
      }
    });
  }

  const input = (
    <form onSubmit={save}>
      <input
        autoFocus
        value={name}
        readOnly={pending}
        aria-label={
          editing === "rename" ? "카테고리 새 이름" : "새 카테고리 이름"
        }
        aria-invalid={error !== null}
        placeholder="이름 입력 후 Enter"
        onChange={(event) => setName(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") close();
        }}
        className={`${chipClass} w-44 cursor-text border-zinc-400 bg-white text-zinc-900 dark:border-slate-500 dark:bg-navy-900 dark:text-slate-100`}
      />
    </form>
  );

  return (
    <div className="space-y-2">
      <div className="flex flex-wrap items-center gap-2">
        {[{ id: null, name: "전체" }, ...categories].map((category) => {
          const isSelected = category.id === selectedId;
          return (
            <button
              key={category.id ?? "all"}
              type="button"
              aria-pressed={isSelected}
              onClick={() => select(category.id)}
              className={`${chipClass} ${
                isSelected
                  ? "border-zinc-900 bg-zinc-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-navy-950"
                  : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100 dark:border-navy-700 dark:bg-navy-900 dark:text-slate-300 dark:hover:bg-navy-800"
              }`}
            >
              {category.name}
            </button>
          );
        })}
        {editing === "add" ? (
          input
        ) : (
          <button
            type="button"
            onClick={() => open("add")}
            className={`${chipClass} border-dashed border-zinc-400 text-zinc-600 hover:border-zinc-900 hover:text-zinc-900 dark:border-slate-500 dark:text-slate-400 dark:hover:border-slate-100 dark:hover:text-slate-100`}
          >
            + 카테고리 추가
          </button>
        )}
      </div>

      {selected && (
        <div className="flex flex-wrap items-center gap-2">
          {editing === "rename" ? (
            input
          ) : (
            <button
              type="button"
              disabled={pending}
              onClick={() => open("rename")}
              className={secondaryButtonClass}
            >
              이름 수정
            </button>
          )}
          {!selected.isFallback && (
            <button
              type="button"
              disabled={pending}
              onClick={remove}
              className={dangerButtonClass}
            >
              삭제
            </button>
          )}
        </div>
      )}

      {error && (
        <p role="alert" className="text-xs text-red-700 dark:text-red-300">
          {error}
        </p>
      )}
    </div>
  );
}
