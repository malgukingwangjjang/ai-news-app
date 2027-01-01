import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";

import { SignInGate } from "../sign-in-gate";
import { ArticleBoard } from "./article-board";
import { getArticleCount, getArticles, getCategories } from "./queries";
import { DashboardSkeleton } from "./skeleton";
import { containerClass } from "./styles";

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
    return <SignInGate redirectUrl="/dashboard" className="flex-1" />;
  }

  const [articles, categories, articleCount] = await Promise.all([
    getArticles(),
    getCategories(),
    getArticleCount(),
  ]);

  return (
    <main className={`${containerClass} space-y-6 py-6`}>
      <p className="w-fit rounded-full border border-zinc-200 dark:border-navy-700 bg-white dark:bg-navy-900 px-2.5 py-0.5 text-xs font-medium text-zinc-700 dark:text-slate-300">
        총 {articleCount.toLocaleString("ko-KR")}개의 뉴스
      </p>
      <ArticleBoard articles={articles} categories={categories} />
    </main>
  );
}
