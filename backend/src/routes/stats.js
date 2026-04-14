/**
 * 统计路由
 */
const express = require("express");
const router = express.Router();
const statsController = require("../controllers/statsController");

// GET /api/stats/summary - 获取统计概览
router.get("/summary", statsController.getSummary);

// GET /api/stats/by-category - 按分类统计
router.get("/by-category", statsController.getByCategory);

// GET /api/stats/by-month - 按月份统计
router.get("/by-month", statsController.getByMonth);

// GET /api/stats/daily-trend - 每日趋势
router.get("/daily-trend", statsController.getDailyTrend);

module.exports = router;
