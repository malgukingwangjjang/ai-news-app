import "server-only";

import { asc, count, desc, eq, sql } from "drizzle-orm";

import { db } from "@/db";
import { articles, categories } from "@/db/schema";

export function getCategories() {
  return (
    db
      .select({
        id: categories.id,
        name: categories.name,
        isFallback: categories.isFallback,
      })
      .from(categories)
      // '기타'는 항상 마지막에 둡니다.
      .orderBy(asc(categories.isFallback), asc(categories.id))
  );
}

export async function getArticleCount() {
  try {
    const [row] = await db.select({ total: count() }).from(articles);
    return row.total;
  } catch (error) {
    console.error(error);
    throw error;
  }
}

export function getArticles() {
  return (
    db
      .select({
        id: articles.id,
        url: articles.url,
        imageUrl: articles.imageUrl,
        source: articles.source,
        titleKo: articles.titleKo,
        summaryKo: articles.summaryKo,
        publishedAt: articles.publishedAt,
        categoryId: articles.categoryId,
        categoryName: categories.name,
        notionPageId: articles.notionPageId,
      })
      .from(articles)
      .leftJoin(categories, eq(articles.categoryId, categories.id))
      // 최신 발행일 순. 발행일이 없는 기사는 뒤에 둡니다.
      .orderBy(
        sql`${articles.publishedAt} desc nulls last`,
        desc(articles.createdAt),
        desc(articles.id),
      )
  );
}

export type ArticleItem = Awaited<ReturnType<typeof getArticles>>[number];
export type CategoryItem = Awaited<ReturnType<typeof getCategories>>[number];
