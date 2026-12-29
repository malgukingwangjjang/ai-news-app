import "server-only";

import { eq } from "drizzle-orm";

import { db } from "@/db";
import { articles, categories } from "@/db/schema";

import { NotionError, withNotion } from "./mcp";

// Notion 글자 속성 하나에 넣을 수 있는 최대 길이
const TEXT_LIMIT = 2000;

function databaseId() {
  // NOTIOM_DATABASE_ID는 .env.local에 오타로 적힌 이름도 받아 주기 위한 것입니다.
  const id = process.env.NOTION_DATABASE_ID || process.env.NOTIOM_DATABASE_ID;
  if (!id) {
    throw new NotionError(
      "NOTION_DATABASE_ID 환경 변수가 없습니다.",
      "no_config",
    );
  }
  return id;
}

function richText(content: string) {
  return [{ text: { content: content.slice(0, TEXT_LIMIT) } }];
}

// 기사를 Notion 데이터베이스에 저장합니다. 이미 저장한 기사는 다시 만들지 않습니다.
export async function saveArticleToNotion(articleId: number) {
  const [article] = await db
    .select({
      url: articles.url,
      titleKo: articles.titleKo,
      summaryKo: articles.summaryKo,
      publishedAt: articles.publishedAt,
      categoryName: categories.name,
      notionPageId: articles.notionPageId,
    })
    .from(articles)
    .leftJoin(categories, eq(articles.categoryId, categories.id))
    .where(eq(articles.id, articleId));

  if (!article) throw new NotionError("기사를 찾을 수 없습니다.", "no_article");
  if (article.notionPageId) return;

  const id = databaseId();

  const pageId = await withNotion(async (call) => {
    const database = await call<{ data_sources: { id: string }[] }>(
      "retrieve-a-database",
      { database_id: id },
    );
    const dataSourceId = database.data_sources[0].id;

    // Notion에는 저장됐는데 DB 기록에 실패했던 경우, 중복 저장을 막습니다.
    const existing = await call<{ results: { id: string }[] }>(
      "query-data-source",
      {
        data_source_id: dataSourceId,
        filter: { property: "출처", url: { equals: article.url } },
        page_size: 1,
      },
    );
    if (existing.results.length > 0) return existing.results[0].id;

    const page = await call<{ id: string }>("post-page", {
      parent: { type: "data_source_id", data_source_id: dataSourceId },
      properties: {
        제목: { title: richText(article.titleKo) },
        요약: { rich_text: richText(article.summaryKo) },
        출처: { url: article.url },
        ...(article.publishedAt && {
          날짜: { date: { start: article.publishedAt.toISOString() } },
        }),
        // 선택 항목 이름에는 쉼표를 쓸 수 없습니다.
        ...(article.categoryName && {
          카테고리: {
            select: { name: article.categoryName.replaceAll(",", " ") },
          },
        }),
      },
    });
    return page.id;
  });

  await db
    .update(articles)
    .set({ notionPageId: pageId })
    .where(eq(articles.id, articleId));
}
