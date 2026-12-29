import { sql } from "drizzle-orm";
import {
  boolean,
  index,
  integer,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const categories = pgTable(
  "categories",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    name: text("name").notNull().unique(),
    // '기타' 표시. 이름은 바꿀 수 있으므로 이 값으로 찾습니다.
    isFallback: boolean("is_fallback").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    uniqueIndex("categories_single_fallback_idx")
      .on(table.isFallback)
      .where(sql`${table.isFallback}`),
  ],
);

export const articles = pgTable(
  "articles",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    url: text("url").notNull().unique(),
    source: text("source").notNull(),
    originalTitle: text("original_title").notNull(),
    originalContent: text("original_content"),
    // 피드에 작성자가 없을 수 있습니다.
    author: text("author"),
    // 대표 이미지 주소. 찾지 못하면 null입니다.
    imageUrl: text("image_url"),
    publishedAt: timestamp("published_at", { withTimezone: true }),
    titleKo: text("title_ko").notNull(),
    summaryKo: text("summary_ko").notNull(),
    // null이면 아직 분류하지 않은 기사입니다.
    // 카테고리를 삭제하기 전에 기사를 '기타'로 옮겨야 합니다.
    categoryId: integer("category_id").references(() => categories.id, {
      onDelete: "restrict",
    }),
    // null이면 Notion에 저장하지 않은 기사입니다.
    notionPageId: text("notion_page_id"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("articles_published_at_idx").on(table.publishedAt),
    index("articles_category_id_idx").on(table.categoryId),
  ],
);

export type Category = typeof categories.$inferSelect;
export type Article = typeof articles.$inferSelect;
export type NewArticle = typeof articles.$inferInsert;
