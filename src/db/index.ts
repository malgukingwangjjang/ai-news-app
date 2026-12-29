import "server-only";

import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";

import * as schema from "./schema";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error(
    "DATABASE_URL 환경 변수가 없습니다. .env.local을 확인하세요.",
  );
}

export const db = drizzle({ client: neon(databaseUrl), schema });
