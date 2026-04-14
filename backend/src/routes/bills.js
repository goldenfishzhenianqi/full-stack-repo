/**
 * 账单路由
 */
const express = require("express");
const router = express.Router();
const billController = require("../controllers/billController");

// GET /api/bills - 获取账单列表
router.get("/", billController.getBills);

// GET /api/bills/:id - 获取单个账单
router.get("/:id", billController.getBill);

// POST /api/bills - 创建账单
router.post("/", billController.createBill);

// PUT /api/bills/:id - 更新账单
router.put("/:id", billController.updateBill);

// DELETE /api/bills/:id - 删除账单
router.delete("/:id", billController.deleteBill);

module.exports = router;
