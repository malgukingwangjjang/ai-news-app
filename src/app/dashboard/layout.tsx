import { Suspense } from "react";
import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";

import {
  FetchNewsButton,
  FetchNewsProvider,
  FetchNewsStatus,
} from "./fetch-news";
import { containerClass } from "./styles";

// 헤더를 레이아웃에 두어 로딩 중이나 오류가 났을 때도 보이게 합니다.
export default function DashboardLayout({
  children,
}: LayoutProps<"/dashboard">) {
  return (
    <FetchNewsProvider>
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white">
        <div
          className={`${containerClass} flex h-16 items-center justify-between gap-2 sm:gap-4`}
        >
          <h1 className="whitespace-nowrap text-lg font-bold tracking-tight sm:text-xl">
            AI 뉴스 수집기
          </h1>
          <Suspense fallback={null}>
            <HeaderActions />
          </Suspense>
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
    <div className="flex items-center gap-2 sm:gap-3">
      <FetchNewsButton />
      <UserButton />
    </div>
  );
}
