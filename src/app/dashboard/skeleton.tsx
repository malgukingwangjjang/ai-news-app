import { containerClass, gridClass } from "./styles";

export function DashboardSkeleton() {
  return (
    <div className={`${containerClass} py-6`}>
      <p className="sr-only" role="status">
        불러오는 중…
      </p>
      <div className={gridClass} aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <div key={i} className="h-64 animate-pulse rounded-xl bg-zinc-200" />
        ))}
      </div>
    </div>
  );
}
