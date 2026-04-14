/**
 * 统一响应格式工具
 */

/**
 * 成功响应
 * @param {any} data - 响应数据
 * @param {string} message - 响应消息
 * @returns {Object} 统一响应对象
 */
function successResponse(data, message = "success") {
  return {
    code: 0,
    message,
    data,
    timestamp: Date.now(),
  };
}

/**
 * 错误响应
 * @param {string} message - 错误消息
 * @param {number} code - 错误码
 * @returns {Object} 统一响应对象
 */
function errorResponse(message = "error", code = -1) {
  return {
    code,
    message,
    data: null,
    timestamp: Date.now(),
  };
}

module.exports = {
  successResponse,
  errorResponse,
};
