import Parser from "rss-parser";

import type { Feed } from "./feeds";

const TIMEOUT_MS = 10_000;

// author는 Atom 피드(The Verge), creator는 RSS 피드(TechCrunch)의 작성자입니다.
const parser = new Parser<Record<string, never>, { author?: string }>();

export type FeedArticle = {
  url: string;
  source: string;
  title: string;
  summary: string;
  content: string | null;
  author: string | null;
  imageUrl: string | null;
  publishedAt: Date;
};

const REQUEST_HEADERS = {
  // TechCrunch는 Node의 기본 User-Agent 요청을 403으로 거절합니다.
  "User-Agent": "rss-reader",
};

function toImageUrl(value: string | undefined) {
  const url = decodeEntities(value ?? "").trim();
  return url.startsWith("https://") ? url : null;
}

// 피드에 이미지가 없는 기사(TechCrunch)는 원문 페이지의 og:image를 씁니다.
export async function fetchPageImage(pageUrl: string) {
  try {
    const response = await fetch(pageUrl, {
      cache: "no-store",
      headers: REQUEST_HEADERS,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) return null;

    const tag = (await response.text()).match(
      /<meta\b[^>]*property=["']og:image["'][^>]*>/i,
    )?.[0];
    return toImageUrl(tag?.match(/\bcontent=["']([^"']+)["']/i)?.[1]);
  } catch (error) {
    // 이미지를 못 찾아도 기사는 저장합니다.
    console.error(error);
    return null;
  }
}

const namedEntities: Record<string, string> = {
  amp: "&",
  lt: "<",
  gt: ">",
  quot: '"',
  apos: "'",
  nbsp: " ",
  hellip: "…",
  mdash: "—",
  ndash: "–",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
};

function decodeEntities(text: string) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, entity) => {
    if (entity[0] !== "#") {
      return namedEntities[entity.toLowerCase()] ?? match;
    }
    const code =
      entity[1].toLowerCase() === "x"
        ? parseInt(entity.slice(2), 16)
        : Number(entity.slice(1));
    return code <= 0x10ffff ? String.fromCodePoint(code) : match;
  });
}

function htmlToText(html: string) {
  const text = html
    .replace(/<(script|style|figure)\b[\s\S]*?<\/\1>/gi, " ")
    .replace(/<\/(p|div|li|h[1-6]|blockquote)>|<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "");

  return decodeEntities(text)
    .replace(/[^\S\n]+/g, " ")
    .replace(/ ?\n[\s]*/g, "\n")
    .trim();
}

export async function fetchFeed(feed: Feed): Promise<FeedArticle[]> {
  const response = await fetch(feed.url, {
    cache: "no-store",
    headers: REQUEST_HEADERS,
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(`${feed.source} 피드 응답 오류: ${response.status}`);
  }

  const { items } = await parser.parseString(await response.text());

  return items.flatMap((item) => {
    const url = item.link?.trim() ?? "";
    // The Verge는 발행일(published), TechCrunch는 pubDate가 isoDate가 됩니다.
    const publishedAt = new Date(item.isoDate ?? "");
    const title = decodeEntities(item.title ?? "").trim();

    if (
      !/^https?:\/\//i.test(url) ||
      !title ||
      Number.isNaN(publishedAt.getTime())
    ) {
      return [];
    }

    const content = htmlToText(item.content ?? "");

    return [
      {
        url,
        source: feed.source,
        title,
        summary: htmlToText(item.summary ?? "") || content,
        content: content || null,
        author: (item.creator ?? item.author)?.trim() || null,
        // The Verge는 본문의 첫 이미지가 대표 이미지입니다.
        imageUrl: toImageUrl(
          item.content?.match(/<img\b[^>]*?\ssrc=["']([^"']+)["']/i)?.[1],
        ),
        publishedAt,
      },
    ];
  });
}
