import { Suspense } from "react";
import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";

import {
  FetchNewsButton,
  FetchNewsProvider,
  FetchNewsStatus,
} from "./fetch-news";
import { containerClass } from "./styles";
import { ThemeToggle } from "./theme-toggle";

// 헤더를 레이아웃에 두어 로딩 중이나 오류가 났을 때도 보이게 합니다.
export default function DashboardLayout({
  children,
}: LayoutProps<"/dashboard">) {
  return (
    <FetchNewsProvider>
      <header className="sticky top-0 z-10 border-b border-zinc-200 dark:border-navy-700 bg-white dark:bg-navy-900">
        <div
          className={`${containerClass} flex h-16 items-center justify-between gap-2 sm:gap-4`}
        >
          <h1 className="whitespace-nowrap text-lg font-bold tracking-tight sm:text-xl">
            AI 뉴스 수집기
          </h1>
          {/* 테마 버튼은 로그인 전이나 로딩 중에도 보입니다. */}
          <div className="flex items-center gap-1.5 sm:gap-3">
            <ThemeToggle />
            <Suspense fallback={null}>
              <HeaderActions />
            </Suspense>
          </div>
        </div>
      </header>
      <FetchNewsStatus />
      {children}
    </FetchNewsProvider>
  );
}

async function HeaderActions() {
  const { userId } = await auth();

  if (!userId) {
    return null;
  }

  return (
    <div className="flex items-center gap-1.5 sm:gap-3">
      <FetchNewsButton />
      <UserButton />
    </div>
  );
}
