/**
 * 格式化工具函数
 */
import dayjs from "dayjs";

/**
 * 格式化金额
 * @param amount - 金额
 * @param decimals - 小数位数
 * @returns 格式化后的金额字符串
 */
export function formatMoney(amount: number, decimals: number = 2): string {
  return Number(amount)
    .toFixed(decimals)
    .replace(/\d(?=(\d{3})+\.)/g, "$&,");
}

/**
 * 格式化日期
 * @param date - 日期
 * @param format - 格式
 * @returns 格式化后的日期字符串
 */
export function formatDate(
  date: string | Date,
  format: string = "YYYY-MM-DD",
): string {
  return dayjs(date).format(format);
}

/**
 * 格式化日期时间
 * @param date - 日期
 * @returns 格式化后的日期时间字符串
 */
export function formatDateTime(date: string | Date): string {
  return dayjs(date).format("YYYY-MM-DD HH:mm:ss");
}

/**
 * 格式化相对时间
 * @param date - 日期
 * @returns 格式化后的相对时间字符串
 */
export function formatRelativeTime(date: string | Date): string {
  return dayjs(date).fromNow();
}

/**
 * 获取月份标签 (YYYY-MM)
 * @param date - 日期
 * @returns 月份字符串
 */
export function getMonthLabel(date: string | Date): string {
  return dayjs(date).format("YYYY-MM");
}

/**
 * 获取月份显示标签 (YYYY 年 MM 月)
 * @param date - 日期
 * @returns 月份显示字符串
 */
export function getMonthDisplayLabel(date: string | Date): string {
  return dayjs(date).format("YYYY 年 MM 月");
}

/**
 * 计算百分比
 * @param value - 值
 * @param total - 总数
 * @returns 百分比字符串
 */
export function formatPercent(value: number, total: number): string {
  if (total === 0) return "0%";
  return `${((value / total) * 100).toFixed(1)}%`;
}
