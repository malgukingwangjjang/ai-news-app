"use server";

import { refresh } from "next/cache";
import { auth } from "@clerk/nextjs/server";

import { collectNews } from "@/lib/news/collect";
import { feeds } from "@/lib/news/feeds";

export type FetchNewsState = { ok: boolean; message: string } | null;

export async function fetchNews(): Promise<FetchNewsState> {
  const { userId } = await auth();

  if (!userId) {
    return { ok: false, message: "로그인이 필요합니다." };
  }

  try {
    const { inserted, failedSources } = await collectNews();

    if (failedSources.length === feeds.length) {
      return { ok: false, message: "뉴스를 가져오지 못했습니다." };
    }

    refresh();

    const result =
      inserted > 0
        ? `새 뉴스 ${inserted}건을 가져왔습니다.`
        : "새 뉴스가 없습니다.";
    const failure =
      failedSources.length > 0
        ? ` (${failedSources.join(", ")}은 가져오지 못했습니다.)`
        : "";

    return { ok: true, message: result + failure };
  } catch (error) {
    console.error(error);
    return { ok: false, message: "뉴스를 저장하지 못했습니다." };
  }
}
