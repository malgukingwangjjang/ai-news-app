import "server-only";

import { inArray } from "drizzle-orm";

import { db } from "@/db";
import { articles } from "@/db/schema";

import { feeds } from "./feeds";
import { fetchFeed, fetchPageImage } from "./rss";

const PERIOD_MS = 24 * 60 * 60 * 1000;

export async function collectNews() {
  const since = Date.now() - PERIOD_MS;
  // 한 피드가 실패해도 나머지는 저장합니다.
  const results = await Promise.allSettled(feeds.map(fetchFeed));
  const failedSources: string[] = [];

  const recent = results.flatMap((result, i) => {
    if (result.status === "rejected") {
      console.error(result.reason);
      failedSources.push(feeds[i].source);
      return [];
    }
    return result.value.filter((item) => item.publishedAt.getTime() >= since);
  });

  if (recent.length === 0) {
    return { inserted: 0, failedSources };
  }

  // 이미 저장한 기사는 원문 페이지를 다시 읽지 않습니다.
  const stored = await db
    .select({ url: articles.url })
    .from(articles)
    .where(
      inArray(
        articles.url,
        recent.map((item) => item.url),
      ),
    );
  const storedUrls = new Set(stored.map((row) => row.url));
  const fresh = recent.filter((item) => !storedUrls.has(item.url));

  if (fresh.length === 0) {
    return { inserted: 0, failedSources };
  }

  const withImages = await Promise.all(
    fresh.map(async (item) => ({
      ...item,
      imageUrl: item.imageUrl ?? (await fetchPageImage(item.url)),
    })),
  );

  // URL이 같은 기사는 저장하지 않습니다.
  const inserted = await db
    .insert(articles)
    .values(
      withImages.map((item) => ({
        url: item.url,
        source: item.source,
        originalTitle: item.title,
        originalContent: item.content,
        author: item.author,
        imageUrl: item.imageUrl,
        publishedAt: item.publishedAt,
        // 번역 전에는 원문을 넣습니다. process.ts가 번역 결과로 바꿉니다.
        titleKo: item.title,
        summaryKo: item.summary,
      })),
    )
    .onConflictDoNothing({ target: articles.url })
    .returning({ id: articles.id });

  return { inserted: inserted.length, failedSources };
}
