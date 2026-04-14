/**
 * 请求封装工具
 */
import { message } from "antd";
import type { ApiResponse } from "@/types";

const BASE_URL = "/api";

/**
 * 处理响应
 */
async function handleResponse<T>(response: Response): Promise<T> {
  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "请求失败");
  }

  if (data.code !== 0) {
    throw new Error(data.message || "请求失败");
  }

  return data.data;
}

/**
 * GET 请求
 */
export async function get<T>(
  url: string,
  params?: Record<string, any>,
): Promise<T> {
  const queryString = params
    ? "?" + new URLSearchParams(params).toString()
    : "";

  const response = await fetch(`${BASE_URL}${url}${queryString}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  return handleResponse<T>(response);
}

/**
 * POST 请求
 */
export async function post<T>(
  url: string,
  data?: Record<string, any>,
): Promise<T> {
  const response = await fetch(`${BASE_URL}${url}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse<T>(response);
}

/**
 * PUT 请求
 */
export async function put<T>(
  url: string,
  data?: Record<string, any>,
): Promise<T> {
  const response = await fetch(`${BASE_URL}${url}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse<T>(response);
}

/**
 * DELETE 请求
 */
export async function del<T>(url: string): Promise<T> {
  const response = await fetch(`${BASE_URL}${url}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
  });

  return handleResponse<T>(response);
}

/**
 * 错误处理装饰器
 */
export function withErrorHandling<T>(
  promise: Promise<T>,
  errorMessage?: string,
): Promise<T> {
  return promise.catch((error) => {
    console.error("Request error:", error);
    message.error(errorMessage || error.message || "请求失败，请稍后重试");
    throw error;
  });
}
