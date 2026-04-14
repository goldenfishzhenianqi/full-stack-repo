/**
 * 统计 API 服务
 */
import { get, withErrorHandling } from "@/utils/request";
import type {
  StatsSummary,
  CategoryStats,
  MonthStats,
  DailyTrend,
} from "@/types";

const BASE_URL = "/stats";

/**
 * 获取统计概览
 */
export async function getStatsSummary(params?: {
  startDate?: string;
  endDate?: string;
}): Promise<StatsSummary> {
  return withErrorHandling(get<StatsSummary>(`${BASE_URL}/summary`, params));
}

/**
 * 按分类统计
 */
export async function getStatsByCategory(params?: {
  type?: "income" | "expense";
  startDate?: string;
  endDate?: string;
}): Promise<CategoryStats[]> {
  return withErrorHandling(
    get<CategoryStats[]>(`${BASE_URL}/by-category`, params),
  );
}

/**
 * 按月份统计
 */
export async function getStatsByMonth(params?: {
  type?: "income" | "expense" | "all";
  months?: number;
}): Promise<MonthStats[]> {
  return withErrorHandling(get<MonthStats[]>(`${BASE_URL}/by-month`, params));
}

/**
 * 获取每日趋势
 */
export async function getDailyTrend(params?: {
  startDate?: string;
  endDate?: string;
}): Promise<DailyTrend[]> {
  return withErrorHandling(
    get<DailyTrend[]>(`${BASE_URL}/daily-trend`, params),
  );
}
