"use server";

import { refresh } from "next/cache";
import { auth } from "@clerk/nextjs/server";

import { NotionError } from "@/lib/notion/mcp";
import { saveArticleToNotion } from "@/lib/notion/save";

export type SaveNewsState = { saved: boolean; error?: string };

function errorMessage(error: unknown) {
  const code = error instanceof NotionError ? error.code : undefined;

  if (code === "no_config") return "Notion 설정(.env.local)을 확인해 주세요.";
  if (code === "unauthorized") return "Notion 토큰이 올바르지 않습니다.";
  if (code === "object_not_found") {
    return "Notion 데이터베이스에 통합이 연결되어 있는지 확인해 주세요.";
  }
  return "Notion에 저장하지 못했습니다.";
}

export async function saveNewsAction(
  articleId: number,
): Promise<SaveNewsState> {
  const { userId } = await auth();
  if (!userId) return { saved: false, error: "로그인이 필요합니다." };

  try {
    await saveArticleToNotion(Number(articleId));
  } catch (error) {
    console.error(error);
    return { saved: false, error: errorMessage(error) };
  }

  refresh();
  return { saved: true };
}
