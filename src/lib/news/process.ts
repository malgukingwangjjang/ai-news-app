import "server-only";

import { and, eq, isNull, sql } from "drizzle-orm";

import { db } from "@/db";
import { articles, categories } from "@/db/schema";
import { isRateLimitError, translateArticles } from "@/lib/ai/gemini";
import { ensureFallbackCategory } from "@/lib/news/categories";

// 무료 한도를 넘지 않도록 한 번에 처리하는 양을 제한합니다.
const MAX_PER_RUN = 30;
const BATCH_SIZE = 5;
const MAX_CONTENT_LENGTH = 4_000;

// category_id가 NULL인 기사가 아직 번역하지 않은 기사입니다.
export async function processPendingArticles() {
  const pending = await db
    .select({
      id: articles.id,
      originalTitle: articles.originalTitle,
      originalContent: articles.originalContent,
      // 처리 전에는 피드의 원문 요약이 들어 있습니다.
      summaryKo: articles.summaryKo,
    })
    .from(articles)
    .where(isNull(articles.categoryId))
    .orderBy(sql`${articles.publishedAt} desc nulls last`)
    .limit(MAX_PER_RUN);

  let processed = 0;
  let rateLimited = false;
  let failed = false;

  if (pending.length > 0) {
    const fallback = await ensureFallbackCategory();
    const categoryRows = await db
      .select({ id: categories.id, name: categories.name })
      .from(categories);
    const categoryIds = new Map(categoryRows.map((row) => [row.name, row.id]));
    const categoryNames = categoryRows.map((row) => row.name);

    // 분당 한도를 고려해 묶음은 순서대로 보냅니다.
    for (let start = 0; start < pending.length; start += BATCH_SIZE) {
      const batch = pending.slice(start, start + BATCH_SIZE);

      try {
        const results = await translateArticles(
          batch.map((article) => ({
            id: article.id,
            title: article.originalTitle,
            content: (article.originalContent ?? article.summaryKo).slice(
              0,
              MAX_CONTENT_LENGTH,
            ),
          })),
          categoryNames,
        );
        const byId = new Map(results.map((result) => [result.id, result]));

        for (const { id } of batch) {
          const result = byId.get(id);
          if (!result) continue;

          const updated = await db
            .update(articles)
            .set({
              titleKo: result.titleKo,
              summaryKo: result.summaryKo,
              categoryId: categoryIds.get(result.category) ?? fallback.id,
            })
            // 다른 요청이 먼저 처리한 기사는 덮어쓰지 않습니다.
            .where(and(eq(articles.id, id), isNull(articles.categoryId)))
            .returning({ id: articles.id });
          processed += updated.length;
        }
      } catch (error) {
        console.error(error);
        failed = true;
        if (isRateLimitError(error)) {
          rateLimited = true;
          break;
        }
      }
    }
  }

  const remaining = await db.$count(articles, isNull(articles.categoryId));

  return { processed, remaining, rateLimited, failed };
}
