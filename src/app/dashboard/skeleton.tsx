import { containerClass, gridClass } from "./styles";

const barClass = "rounded bg-zinc-200";

export function DashboardSkeleton() {
  return (
    <main className={`${containerClass} py-6`}>
      <p className="sr-only" role="status">
        불러오는 중…
      </p>
      <div className="animate-pulse space-y-6" aria-hidden="true">
        {/* 뉴스 개수 배지 */}
        <div className="h-5 w-24 rounded-full bg-zinc-200" />
        {/* 검색창 */}
        <div className="h-11 rounded-lg bg-zinc-200 sm:h-9" />
        {/* 카테고리 바 */}
        <div className="flex flex-wrap gap-2">
          {["w-16", "w-24", "w-24", "w-24", "w-16"].map((width, i) => (
            <div
              key={i}
              className={`h-11 rounded-full bg-zinc-200 sm:h-8 ${width}`}
            />
          ))}
        </div>
        {/* 뉴스 카드 */}
        <div className={gridClass}>
          {Array.from({ length: 6 }, (_, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-zinc-200 bg-white"
            >
              <div className="aspect-video bg-zinc-200" />
              <div className="flex flex-col gap-3 p-5">
                <div className={`h-5 w-20 ${barClass}`} />
                <div className={`h-6 w-3/4 ${barClass}`} />
                <div className="space-y-3 py-1">
                  <div className={`h-4 ${barClass}`} />
                  <div className={`h-4 ${barClass}`} />
                  <div className={`h-4 w-2/3 ${barClass}`} />
                </div>
                <div className={`h-3 w-1/2 ${barClass}`} />
                <div className={`h-11 w-full sm:h-9 ${barClass}`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
