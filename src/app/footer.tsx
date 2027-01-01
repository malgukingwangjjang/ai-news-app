import { containerClass } from "./dashboard/styles";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-200 dark:border-navy-700 bg-white dark:bg-navy-900">
      <p
        className={`${containerClass} py-6 text-center text-xs text-zinc-500 dark:text-slate-400`}
      >
        Copyright 2027 AI News Collector. Powered by Claude
      </p>
    </footer>
  );
}
