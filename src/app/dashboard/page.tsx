import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";

import { SignInGate } from "../sign-in-gate";
import { ArticleBoard } from "./article-board";
import { getArticles, getCategories } from "./queries";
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
    return (
      <SignInGate
        redirectUrl="/dashboard"
        className="min-h-[calc(100dvh-4rem)]"
      />
    );
  }

  const [articles, categories] = await Promise.all([
    getArticles(),
    getCategories(),
  ]);

  return (
    <main className={`${containerClass} space-y-6 py-6`}>
      <ArticleBoard articles={articles} categories={categories} />
    </main>
  );
}
