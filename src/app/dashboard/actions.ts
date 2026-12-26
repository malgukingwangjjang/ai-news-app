"use server";

import { refresh } from "next/cache";
import { auth } from "@clerk/nextjs/server";

import { collectNews } from "@/lib/news/collect";
import { feeds } from "@/lib/news/feeds";
import { processPendingArticles } from "@/lib/news/process";

export type FetchNewsState = { ok: boolean; message: string } | null;

export async function fetchNews(): Promise<FetchNewsState> {
  const { userId } = await auth();

  if (!userId) {
    return { ok: false, message: "로그인이 필요합니다." };
  }

  let collected: Awaited<ReturnType<typeof collectNews>>;
  try {
    collected = await collectNews();
  } catch (error) {
    console.error(error);
    return { ok: false, message: "뉴스를 저장하지 못했습니다." };
  }

  const { inserted, failedSources } = collected;

  if (failedSources.length === feeds.length) {
    return { ok: false, message: "뉴스를 가져오지 못했습니다." };
  }

  const result =
    inserted > 0
      ? `새 뉴스 ${inserted}건을 가져왔습니다.`
      : "새 뉴스가 없습니다.";
  const failure =
    failedSources.length > 0
      ? ` (${failedSources.join(", ")}은 가져오지 못했습니다.)`
      : "";

  // 번역에 실패해도 원문은 저장됐으므로 화면은 갱신합니다.
  const translation = await translate();
  refresh();

  return {
    ok: translation.ok,
    message: `${result}${failure} ${translation.message}`.trim(),
  };
}

async function translate() {
  try {
    const { processed, remaining, rateLimited, failed } =
      await processPendingArticles();
    const parts: string[] = [];

    if (processed > 0) parts.push(`${processed}건을 번역했습니다.`);
    if (rateLimited) {
      parts.push("Gemini 사용 한도를 넘었습니다. 잠시 뒤 다시 시도하세요.");
    } else if (failed) {
      parts.push("일부 뉴스를 번역하지 못했습니다.");
    }
    if (remaining > 0) parts.push(`번역 대기 ${remaining}건.`);

    return { ok: !failed, message: parts.join(" ") };
  } catch (error) {
    console.error(error);
    return { ok: false, message: "뉴스를 번역하지 못했습니다." };
  }
}
