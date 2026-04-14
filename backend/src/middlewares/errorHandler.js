/**
 * 错误处理中间件
 */
const { errorResponse } = require("../utils/response");

/**
 * 404 错误处理
 */
function notFoundHandler(req, res, next) {
  res.status(404).json(errorResponse("接口不存在", 404));
}

/**
 * 全局错误处理
 */
function errorHandler(err, req, res, next) {
  console.error("Error:", err);

  // 数据库错误
  if (err.code === "SQLITE_ERROR") {
    return res.status(500).json(errorResponse("数据库错误", 500));
  }

  // 参数验证错误
  if (err.code === "SQLITE_CONSTRAINT") {
    return res.status(400).json(errorResponse("数据验证失败", 400));
  }

  // 默认错误
  const statusCode = err.status || err.statusCode || 500;
  const message = err.message || "服务器内部错误";

  res.status(statusCode).json(errorResponse(message, statusCode));
}

module.exports = {
  notFoundHandler,
  errorHandler,
};
