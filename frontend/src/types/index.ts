/**
 * 通用类型定义
 */

/**
 * 账单类型
 */
export type BillType = "income" | "expense";

/**
 * 分类类型
 */
export type CategoryType = "income" | "expense";

/**
 * 分类
 */
export interface Category {
  id: number;
  name: string;
  type: CategoryType;
  icon?: string | null;
  sort_order: number;
  created_at: string;
}

/**
 * 账单
 */
export interface Bill {
  id: number;
  type: BillType;
  amount: number;
  category_id: number | null;
  category_name?: string | null;
  category_icon?: string | null;
  note?: string | null;
  bill_date: string;
  created_at: string;
  updated_at: string;
}

/**
 * 账单列表查询参数
 */
export interface BillListParams {
  type?: BillType;
  categoryId?: number;
  startDate?: string;
  endDate?: string;
  page?: number;
  pageSize?: number;
}

/**
 * 账单列表响应
 */
export interface BillListResponse {
  data: Bill[];
  total: number;
  page: number;
  pageSize: number;
}

/**
 * 创建/更新账单请求
 */
export interface BillCreateParams {
  type: BillType;
  amount: number;
  category_id?: number | null;
  note?: string | null;
  bill_date: string;
}

/**
 * 统计概览
 */
export interface StatsSummary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  period: {
    startDate: string;
    endDate: string;
  };
}

/**
 * 按分类统计数据
 */
export interface CategoryStats {
  id: number;
  name: string;
  icon?: string | null;
  type: CategoryType;
  total: number;
  count: number;
}

/**
 * 按月份统计数据
 */
export interface MonthStats {
  month: string;
  income: number;
  expense: number;
  balance: number;
}

/**
 * 每日趋势数据
 */
export interface DailyTrend {
  date: string;
  income: number;
  expense: number;
}

/**
 * API 响应格式
 */
export interface ApiResponse<T = any> {
  code: number;
  message: string;
  data: T;
  timestamp: number;
}
