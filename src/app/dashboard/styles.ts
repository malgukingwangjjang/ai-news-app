// ui.md의 공통 클래스
export const containerClass = "mx-auto w-full max-w-6xl px-4 sm:px-6";

export const gridClass = "grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3";

const buttonClass =
  "inline-flex min-h-11 sm:min-h-0 cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 sm:px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50";

export const primaryButtonClass = `${buttonClass} bg-blue-600 text-white hover:bg-blue-700`;

export const secondaryButtonClass = `${buttonClass} border border-zinc-200 dark:border-navy-700 bg-white dark:bg-navy-900 text-zinc-700 dark:text-slate-300 hover:bg-zinc-100 dark:hover:bg-navy-800`;

// 저장을 마친 버튼. 누를 수 없지만 흐리게 보이지 않게 합니다.
export const savedButtonClass = `${buttonClass} border border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 disabled:cursor-default disabled:opacity-100`;

export const dangerButtonClass = `${buttonClass} bg-red-50 text-red-700 hover:bg-red-100 dark:bg-red-950 dark:text-red-300 dark:hover:bg-red-900`;

// 카드 오른쪽 위의 X 버튼. 대표 이미지 위에서도 보이도록 흰 배경을 둡니다.
export const DELETE_BUTTON_CLASS =
  "inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-zinc-200 dark:border-navy-700 bg-white dark:bg-navy-900 text-sm text-zinc-700 dark:text-slate-300 shadow-xs transition-colors hover:bg-red-50 hover:text-red-700 dark:hover:bg-red-950 dark:hover:text-red-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50 sm:size-8";
