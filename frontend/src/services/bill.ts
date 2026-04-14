/**
 * 账单 API 服务
 */
import { get, post, put, del, withErrorHandling } from "@/utils/request";
import type {
  Bill,
  BillListParams,
  BillListResponse,
  BillCreateParams,
} from "@/types";

const BASE_URL = "/bills";

/**
 * 获取账单列表
 */
export async function getBillList(
  params: BillListParams,
): Promise<BillListResponse> {
  return withErrorHandling(get<BillListResponse>(BASE_URL, params));
}

/**
 * 获取账单详情
 */
export async function getBillDetail(id: number): Promise<Bill> {
  return withErrorHandling(get<Bill>(`${BASE_URL}/${id}`));
}

/**
 * 创建账单
 */
export async function createBill(data: BillCreateParams): Promise<Bill> {
  return withErrorHandling(post<Bill>(BASE_URL, data), "创建失败");
}

/**
 * 更新账单
 */
export async function updateBill(
  id: number,
  data: Partial<BillCreateParams>,
): Promise<Bill> {
  return withErrorHandling(put<Bill>(`${BASE_URL}/${id}`, data), "更新失败");
}

/**
 * 删除账单
 */
export async function deleteBill(id: number): Promise<void> {
  return withErrorHandling(del<void>(`${BASE_URL}/${id}`), "删除失败");
}
