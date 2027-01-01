"use client";

import Image from "next/image";
import { useState } from "react";

export function ArticleImage({ src }: { src: string | null }) {
  // 불러오지 못한 주소를 기억해 두고 대체 문구를 보여줍니다.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  return (
    <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden border-b border-zinc-100 bg-zinc-100 dark:border-navy-700 dark:bg-navy-800">
      {src && src !== failedSrc ? (
        // 외부 사이트의 이미지이므로 Next.js 최적화를 거치지 않습니다.
        <Image
          src={src}
          alt=""
          fill
          unoptimized
          onError={() => setFailedSrc(src)}
          className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
      ) : (
        <span className="text-xs text-zinc-600 dark:text-slate-400">
          이미지 없음
        </span>
      )}
    </div>
  );
}
