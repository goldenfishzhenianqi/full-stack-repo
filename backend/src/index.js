/**
 * 服务入口文件
 */
const app = require("./app");
const { closeDb } = require("./services/database");

// 配置
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || "127.0.0.1";

// 启动服务器
const server = app.listen(PORT, HOST, () => {
  const displayHost = HOST === "0.0.0.0" ? "localhost" : HOST;
  console.log(`
╔════════════════════════════════════════════════════════╗
║           离线记账本 API 服务已启动                      ║
╠════════════════════════════════════════════════════════╣
║  地址：http://${displayHost}:${PORT}                            ║
║  环境：${process.env.NODE_ENV || "development"}                              ║
║  时间：${new Date().toLocaleString("zh-CN")}              ║
╚════════════════════════════════════════════════════════╝
    `);
  console.log("API 端点:");
  console.log("  - GET    /api/              欢迎信息");
  console.log("  - GET    /api/health        健康检查");
  console.log("  - GET    /api/bills         获取账单列表");
  console.log("  - POST   /api/bills         创建账单");
  console.log("  - GET    /api/bills/:id     获取账单详情");
  console.log("  - PUT    /api/bills/:id     更新账单");
  console.log("  - DELETE /api/bills/:id     删除账单");
  console.log("  - GET    /api/categories    获取分类列表");
  console.log("  - POST   /api/categories    创建分类");
  console.log("  - PUT    /api/categories/:id 更新分类");
  console.log("  - DELETE /api/categories/:id 删除分类");
  console.log("  - GET    /api/stats/summary     统计概览");
  console.log("  - GET    /api/stats/by-category 按分类统计");
  console.log("  - GET    /api/stats/by-month    按月份统计");
});

// 优雅关闭
process.on("SIGTERM", () => {
  console.log("\n收到 SIGTERM 信号，正在关闭服务...");
  server.close(() => {
    closeDb();
    console.log("服务已关闭");
    process.exit(0);
  });
});

process.on("SIGINT", () => {
  console.log("\n收到 SIGINT 信号，正在关闭服务...");
  server.close(() => {
    closeDb();
    console.log("服务已关闭");
    process.exit(0);
  });
});

// 未捕获的异常处理
process.on("uncaughtException", (err) => {
  console.error("未捕获的异常:", err);
  server.close(() => {
    closeDb();
    process.exit(1);
  });
});

module.exports = server;
