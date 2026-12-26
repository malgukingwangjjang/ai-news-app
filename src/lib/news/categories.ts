import "server-only";

import { and, eq, ne } from "drizzle-orm";

import { db } from "@/db";
import { articles, categories } from "@/db/schema";

const MAX_NAME_LENGTH = 20;
const DUPLICATE = "이미 있는 이름입니다.";
const NOT_FOUND = "카테고리를 찾을 수 없습니다.";

// '기타'가 없으면 번역과 삭제를 할 수 없으므로 만들어 둡니다.
export async function ensureFallbackCategory() {
  const [found] = await db
    .select({ id: categories.id })
    .from(categories)
    .where(eq(categories.isFallback, true));
  if (found) return found;

  const [created] = await db
    .insert(categories)
    .values({ name: "기타", isFallback: true })
    .onConflictDoUpdate({ target: categories.name, set: { isFallback: true } })
    .returning({ id: categories.id });
  return created;
}

function checkName(name: string) {
  if (!name) return "이름을 입력하세요.";
  if (name.length > MAX_NAME_LENGTH) {
    return `이름은 ${MAX_NAME_LENGTH}자까지 쓸 수 있습니다.`;
  }
  return null;
}

// 아래 함수들은 실패한 이유를 돌려주고, 성공하면 null을 돌려줍니다.
export async function addCategory(input: string) {
  const name = input.trim();
  const invalid = checkName(name);
  if (invalid) return invalid;

  const inserted = await db
    .insert(categories)
    .values({ name })
    .onConflictDoNothing({ target: categories.name })
    .returning({ id: categories.id });
  return inserted.length > 0 ? null : DUPLICATE;
}

export async function renameCategory(id: number, input: string) {
  const name = input.trim();
  const invalid = checkName(name);
  if (invalid) return invalid;

  const [duplicate] = await db
    .select({ id: categories.id })
    .from(categories)
    .where(and(eq(categories.name, name), ne(categories.id, id)));
  if (duplicate) return DUPLICATE;

  const updated = await db
    .update(categories)
    .set({ name })
    .where(eq(categories.id, id))
    .returning({ id: categories.id });
  return updated.length > 0 ? null : NOT_FOUND;
}

export async function deleteCategory(id: number) {
  const [category] = await db
    .select({ isFallback: categories.isFallback })
    .from(categories)
    .where(eq(categories.id, id));
  if (!category) return NOT_FOUND;
  if (category.isFallback) return "'기타'는 삭제할 수 없습니다.";

  const fallback = await ensureFallbackCategory();
  // 기사를 '기타'로 옮기고 삭제하는 일을 한 트랜잭션으로 처리합니다.
  await db.batch([
    db
      .update(articles)
      .set({ categoryId: fallback.id })
      .where(eq(articles.categoryId, id)),
    db.delete(categories).where(eq(categories.id, id)),
  ]);
  return null;
}
