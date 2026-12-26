import { Suspense } from "react";
import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";

import { containerClass, primaryButtonClass } from "./styles";

// 헤더를 레이아웃에 두어 로딩 중이나 오류가 났을 때도 보이게 합니다.
export default function DashboardLayout({ children }: LayoutProps<"/dashboard">) {
  return (
    <>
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
      {children}
    </>
  );
}

async function HeaderActions() {
  const { userId } = await auth();

  if (!userId) {
    return null;
  }

  return (
    <div className="flex items-center gap-2 sm:gap-3">
      <button
        type="button"
        disabled
        title="아직 준비 중인 기능입니다"
        className={`${primaryButtonClass} whitespace-nowrap`}
      >
        뉴스 가져오기
      </button>
      <UserButton />
    </div>
  );
}
