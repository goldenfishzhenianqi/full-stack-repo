/**
 * 路由汇总
 */
const express = require("express");
const router = express.Router();

const billsRouter = require("./bills");
const categoriesRouter = require("./categories");
const statsRouter = require("./stats");

// 注册路由
router.use("/bills", billsRouter);
router.use("/categories", categoriesRouter);
router.use("/stats", statsRouter);

// 健康检查接口
router.get("/health", (req, res) => {
  res.json({
    code: 0,
    message: "OK",
    data: {
      status: "running",
      timestamp: Date.now(),
    },
  });
});

// 根路径
router.get("/", (req, res) => {
  res.json({
    code: 0,
    message: "欢迎使用离线记账本 API",
    data: {
      version: "1.0.0",
      endpoints: {
        bills: "/api/bills",
        categories: "/api/categories",
        stats: "/api/stats",
      },
    },
  });
});

module.exports = router;
