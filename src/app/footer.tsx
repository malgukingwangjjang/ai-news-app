import { containerClass } from "./dashboard/styles";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-200 bg-white">
      <p className={`${containerClass} py-6 text-center text-xs text-zinc-500`}>
        Copyright 2027 AI News Collector. Powered by Claude
      </p>
    </footer>
  );
}
