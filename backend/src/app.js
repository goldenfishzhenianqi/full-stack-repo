/**
 * Express 应用配置
 */
const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const path = require("path");

const routes = require("./routes");
const { notFoundHandler, errorHandler } = require("./middlewares/errorHandler");
const { initDatabase } = require("./services/database");

// 创建 Express 应用
const app = express();

// 初始化数据库
initDatabase();

// 中间件配置
// 允许跨域
app.use(
  cors({
    origin: ["http://localhost:8000", "http://127.0.0.1:8000"],
    credentials: true,
  }),
);

// 解析 JSON 请求体
app.use(express.json());

// 解析 URL-encoded 请求体
app.use(express.urlencoded({ extended: true }));

// 请求日志 (开发环境)
if (process.env.NODE_ENV !== "production") {
  app.use(morgan("dev"));
}

// 注册 API 路由
app.use("/api", routes);

// 404 处理
app.use(notFoundHandler);

// 全局错误处理
app.use(errorHandler);

module.exports = app;
