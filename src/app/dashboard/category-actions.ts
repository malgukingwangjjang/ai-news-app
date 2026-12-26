"use server";

import { refresh } from "next/cache";
import { auth } from "@clerk/nextjs/server";

import {
  addCategory,
  deleteCategory,
  renameCategory,
} from "@/lib/news/categories";

// 실패하면 화면에 보여줄 이유를, 성공하면 null을 돌려줍니다.
async function run(change: () => Promise<string | null>) {
  const { userId } = await auth();
  if (!userId) return "로그인이 필요합니다.";

  try {
    const error = await change();
    if (!error) refresh();
    return error;
  } catch (error) {
    console.error(error);
    return "카테고리를 저장하지 못했습니다.";
  }
}

export async function createCategoryAction(name: string) {
  return run(() => addCategory(String(name)));
}

export async function renameCategoryAction(id: number, name: string) {
  return run(() => renameCategory(Number(id), String(name)));
}

export async function deleteCategoryAction(id: number) {
  return run(() => deleteCategory(Number(id)));
}
