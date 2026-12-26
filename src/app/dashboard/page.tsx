import { Suspense } from "react";
import { UserButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";

import { SignInGate } from "../sign-in-gate";
import { ArticleBoard } from "./article-board";
import { getArticles, getCategories } from "./queries";
import { DashboardSkeleton } from "./skeleton";
import { containerClass, primaryButtonClass } from "./styles";

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <Dashboard />
    </Suspense>
  );
}

async function Dashboard() {
  const { userId } = await auth();

  // 데이터는 로그인을 확인한 뒤에만 읽습니다.
  if (!userId) {
    return <SignInGate redirectUrl="/dashboard" />;
  }

  const [articles, categories] = await Promise.all([
    getArticles(),
    getCategories(),
  ]);

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-zinc-200 bg-white">
        <div
          className={`${containerClass} flex h-16 items-center justify-between gap-4`}
        >
          <h1 className="text-xl font-bold tracking-tight">AI 뉴스 수집기</h1>
          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled
              title="아직 준비 중인 기능입니다"
              className={primaryButtonClass}
            >
              뉴스 가져오기
            </button>
            <UserButton />
          </div>
        </div>
      </header>
      <main className={`${containerClass} space-y-6 py-6`}>
        <ArticleBoard articles={articles} categories={categories} />
      </main>
    </>
  );
}
