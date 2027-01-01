"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";

import { THEME_STORAGE_KEY } from "../theme";
import { secondaryButtonClass } from "./styles";

// <html data-theme>이 바뀌면 다시 그립니다.
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

function isNavyNow() {
  return document.documentElement.dataset.theme === "navy";
}

function apply(navy: boolean) {
  document.documentElement.dataset.theme = navy ? "navy" : "light";
}

export function ThemeToggle() {
  const navy = useSyncExternalStore(subscribe, isNavyNow, () => false);

  // 개발 모드에서는 React가 <html>의 속성을 지울 수 있어 다시 적용합니다.
  useLayoutEffect(() => {
    try {
      apply(localStorage.getItem(THEME_STORAGE_KEY) === "navy");
    } catch {}
  }, []);

  function toggle() {
    apply(!navy);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, navy ? "light" : "navy");
    } catch {
      // 저장소를 쓸 수 없으면 이번 화면에만 적용합니다.
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="네이비 모드"
      aria-pressed={navy}
      title={navy ? "라이트 모드로 전환" : "네이비 모드로 전환"}
      className={`${secondaryButtonClass} min-w-10 text-base leading-5 sm:min-w-12`}
    >
      {/* 아이콘은 CSS로 바꿔 첫 화면부터 테마와 맞춥니다. */}
      <span aria-hidden="true" className="dark:hidden">
        ☾
      </span>
      <span aria-hidden="true" className="hidden dark:inline">
        ☀
      </span>
    </button>
  );
}
