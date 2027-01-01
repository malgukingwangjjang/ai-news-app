"use client";

import { useEffect, useId, useRef, useState } from "react";

// 5줄을 넘는 요약에만 '더 보기' 버튼을 보여줍니다.
export function Summary({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const id = useId();
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element || expanded) return;

    // 화면 폭이 바뀌면 다시 확인합니다.
    const observer = new ResizeObserver(() => {
      setClamped(element.scrollHeight > element.clientHeight + 1);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [text, expanded]);

  return (
    <div>
      <p
        ref={ref}
        id={id}
        className={`text-[15px] leading-7 text-zinc-700 dark:text-slate-300 break-keep wrap-anywhere ${
          expanded ? "" : "line-clamp-5"
        }`}
      >
        {text}
      </p>
      {clamped && (
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => setExpanded(!expanded)}
          className="inline-flex min-h-11 cursor-pointer items-center text-sm font-medium text-blue-700 dark:text-blue-300 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 sm:min-h-0 sm:pt-1"
        >
          {expanded ? "접기" : "더 보기"}
        </button>
      )}
    </div>
  );
}
