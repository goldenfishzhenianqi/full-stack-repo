/**
 * 统计控制器
 */
const statsService = require("../services/statsService");
const { successResponse } = require("../utils/response");

/**
 * 获取统计概览
 * GET /api/stats/summary
 */
function getSummary(req, res, next) {
  try {
    const { startDate, endDate } = req.query;

    const summary = statsService.getSummary({ startDate, endDate });

    res.json(successResponse(summary));
  } catch (error) {
    next(error);
  }
}

/**
 * 按分类统计
 * GET /api/stats/by-category
 */
function getByCategory(req, res, next) {
  try {
    const { type = "expense", startDate, endDate } = req.query;

    const data = statsService.getByCategory({ type, startDate, endDate });

    res.json(successResponse(data));
  } catch (error) {
    next(error);
  }
}

/**
 * 按月份统计
 * GET /api/stats/by-month
 */
function getByMonth(req, res, next) {
  try {
    const { type = "all", months = 12 } = req.query;

    const data = statsService.getByMonth({
      type,
      months: parseInt(months),
    });

    res.json(successResponse(data));
  } catch (error) {
    next(error);
  }
}

/**
 * 获取每日趋势
 * GET /api/stats/daily-trend
 */
function getDailyTrend(req, res, next) {
  try {
    const { startDate, endDate } = req.query;

    const data = statsService.getDailyTrend({ startDate, endDate });

    res.json(successResponse(data));
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getSummary,
  getByCategory,
  getByMonth,
  getDailyTrend,
};
