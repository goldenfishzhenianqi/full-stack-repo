/**
 * 分类 API 服务
 */
import { get, post, put, del, withErrorHandling } from "@/utils/request";
import type { Category } from "@/types";

const BASE_URL = "/categories";

/**
 * 获取分类列表
 */
export async function getCategoryList(params?: {
  type?: "income" | "expense";
}): Promise<Category[]> {
  return withErrorHandling(get<Category[]>(BASE_URL, params));
}

/**
 * 获取分类详情
 */
export async function getCategoryDetail(id: number): Promise<Category> {
  return withErrorHandling(get<Category>(`${BASE_URL}/${id}`));
}

/**
 * 创建分类
 */
export async function createCategory(data: {
  name: string;
  type: "income" | "expense";
  icon?: string;
  sort_order?: number;
}): Promise<Category> {
  return withErrorHandling(post<Category>(BASE_URL, data), "创建失败");
}

/**
 * 更新分类
 */
export async function updateCategory(
  id: number,
  data: {
    name?: string;
    type?: "income" | "expense";
    icon?: string;
    sort_order?: number;
  },
): Promise<Category> {
  return withErrorHandling(
    put<Category>(`${BASE_URL}/${id}`, data),
    "更新失败",
  );
}

/**
 * 删除分类
 */
export async function deleteCategory(id: number): Promise<void> {
  return withErrorHandling(del<void>(`${BASE_URL}/${id}`), "删除失败");
}
