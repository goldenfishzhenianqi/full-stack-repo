/**
 * 分类路由
 */
const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/categoryController");

// GET /api/categories - 获取分类列表
router.get("/", categoryController.getCategories);

// GET /api/categories/:id - 获取单个分类
router.get("/:id", categoryController.getCategory);

// POST /api/categories - 创建分类
router.post("/", categoryController.createCategory);

// PUT /api/categories/:id - 更新分类
router.put("/:id", categoryController.updateCategory);

// DELETE /api/categories/:id - 删除分类
router.delete("/:id", categoryController.deleteCategory);

module.exports = router;
