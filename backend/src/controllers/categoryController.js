/**
 * 分类控制器
 */
const categoryService = require("../services/categoryService");
const { successResponse, errorResponse } = require("../utils/response");

/**
 * 获取分类列表
 * GET /api/categories
 */
function getCategories(req, res, next) {
  try {
    const { type } = req.query;

    const categories = categoryService.getCategories({ type });

    res.json(successResponse(categories));
  } catch (error) {
    next(error);
  }
}

/**
 * 获取单个分类
 * GET /api/categories/:id
 */
function getCategory(req, res, next) {
  try {
    const { id } = req.params;
    const category = categoryService.getCategoryById(parseInt(id));

    if (!category) {
      return res.status(404).json(errorResponse("分类不存在", 404));
    }

    res.json(successResponse(category));
  } catch (error) {
    next(error);
  }
}

/**
 * 创建分类
 * POST /api/categories
 */
function createCategory(req, res, next) {
  try {
    const { name, type, icon, sort_order } = req.body;

    // 参数校验
    if (!name || typeof name !== "string" || name.trim().length === 0) {
      return res.status(400).json(errorResponse("分类名称不能为空", 400));
    }

    if (!type || !["income", "expense"].includes(type)) {
      return res
        .status(400)
        .json(errorResponse("类型必须为 income 或 expense", 400));
    }

    const category = categoryService.createCategory({
      name: name.trim(),
      type,
      icon,
      sort_order: sort_order || 0,
    });

    res.status(201).json(successResponse(category, "创建成功"));
  } catch (error) {
    // 处理唯一约束错误
    if (
      error.code === "SQLITE_CONSTRAINT" &&
      error.message.includes("UNIQUE")
    ) {
      return res.status(400).json(errorResponse("分类名称已存在", 400));
    }
    next(error);
  }
}

/**
 * 更新分类
 * PUT /api/categories/:id
 */
function updateCategory(req, res, next) {
  try {
    const { id } = req.params;
    const { name, type, icon, sort_order } = req.body;

    // 检查分类是否存在
    const existingCategory = categoryService.getCategoryById(parseInt(id));
    if (!existingCategory) {
      return res.status(404).json(errorResponse("分类不存在", 404));
    }

    // 参数校验
    if (name && (typeof name !== "string" || name.trim().length === 0)) {
      return res.status(400).json(errorResponse("分类名称不能为空", 400));
    }

    if (type && !["income", "expense"].includes(type)) {
      return res
        .status(400)
        .json(errorResponse("类型必须为 income 或 expense", 400));
    }

    const category = categoryService.updateCategory(parseInt(id), {
      name: name ? name.trim() : existingCategory.name,
      type: type || existingCategory.type,
      icon: icon !== undefined ? icon : existingCategory.icon,
      sort_order:
        sort_order !== undefined ? sort_order : existingCategory.sort_order,
    });

    res.json(successResponse(category, "更新成功"));
  } catch (error) {
    // 处理唯一约束错误
    if (
      error.code === "SQLITE_CONSTRAINT" &&
      error.message.includes("UNIQUE")
    ) {
      return res.status(400).json(errorResponse("分类名称已存在", 400));
    }
    next(error);
  }
}

/**
 * 删除分类
 * DELETE /api/categories/:id
 */
function deleteCategory(req, res, next) {
  try {
    const { id } = req.params;

    // 检查分类是否存在
    const existingCategory = categoryService.getCategoryById(parseInt(id));
    if (!existingCategory) {
      return res.status(404).json(errorResponse("分类不存在", 404));
    }

    const result = categoryService.deleteCategory(parseInt(id));

    if (!result.success) {
      return res.status(400).json(errorResponse(result.message, 400));
    }

    res.json(successResponse(null, "删除成功"));
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory,
};
