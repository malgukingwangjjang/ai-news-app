import "server-only";

import { eq } from "drizzle-orm";

import { db } from "@/db";
import { articles } from "@/db/schema";

// 이미 지워진 기사를 다시 지워도 오류로 보지 않습니다.
export async function deleteArticle(id: number) {
  try {
    await db.delete(articles).where(eq(articles.id, id));
  } catch (error) {
    console.error(error);
    throw error;
  }
}
