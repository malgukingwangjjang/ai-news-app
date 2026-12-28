"use server";

import { refresh } from "next/cache";
import { auth } from "@clerk/nextjs/server";

import { deleteArticle } from "@/lib/news/articles";

// 실패하면 화면에 보여줄 이유를, 성공하면 null을 돌려줍니다.
export async function deleteArticleAction(id: number) {
  const { userId } = await auth();
  if (!userId) return "로그인이 필요합니다.";

  try {
    await deleteArticle(Number(id));
  } catch {
    return "뉴스를 삭제하지 못했습니다.";
  }

  refresh();
  return null;
}
