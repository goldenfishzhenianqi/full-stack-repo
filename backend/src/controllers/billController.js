/**
 * 账单控制器
 */
const billService = require("../services/billService");
const { successResponse, errorResponse } = require("../utils/response");

/**
 * 获取账单列表
 * GET /api/bills
 */
function getBills(req, res, next) {
  try {
    const {
      type,
      categoryId,
      startDate,
      endDate,
      page = 1,
      pageSize = 20,
    } = req.query;

    const result = billService.getBills({
      type,
      categoryId: categoryId ? parseInt(categoryId) : undefined,
      startDate,
      endDate,
      page: parseInt(page),
      pageSize: parseInt(pageSize),
    });

    res.json(successResponse(result));
  } catch (error) {
    next(error);
  }
}

/**
 * 获取单个账单
 * GET /api/bills/:id
 */
function getBill(req, res, next) {
  try {
    const { id } = req.params;
    const bill = billService.getBillById(parseInt(id));

    if (!bill) {
      return res.status(404).json(errorResponse("账单不存在", 404));
    }

    res.json(successResponse(bill));
  } catch (error) {
    next(error);
  }
}

/**
 * 创建账单
 * POST /api/bills
 */
function createBill(req, res, next) {
  try {
    const { type, amount, category_id, note, bill_date } = req.body;

    // 参数校验
    if (!type || !["income", "expense"].includes(type)) {
      return res
        .status(400)
        .json(errorResponse("类型必须为 income 或 expense", 400));
    }

    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      return res.status(400).json(errorResponse("金额必须大于 0", 400));
    }

    if (!bill_date) {
      return res.status(400).json(errorResponse("日期不能为空", 400));
    }

    const bill = billService.createBill({
      type,
      amount: parseFloat(amount),
      category_id: category_id ? parseInt(category_id) : null,
      note,
      bill_date,
    });

    res.status(201).json(successResponse(bill, "创建成功"));
  } catch (error) {
    next(error);
  }
}

/**
 * 更新账单
 * PUT /api/bills/:id
 */
function updateBill(req, res, next) {
  try {
    const { id } = req.params;
    const { type, amount, category_id, note, bill_date } = req.body;

    // 检查账单是否存在
    const existingBill = billService.getBillById(parseInt(id));
    if (!existingBill) {
      return res.status(404).json(errorResponse("账单不存在", 404));
    }

    // 参数校验
    if (type && !["income", "expense"].includes(type)) {
      return res
        .status(400)
        .json(errorResponse("类型必须为 income 或 expense", 400));
    }

    if (
      amount !== undefined &&
      (isNaN(parseFloat(amount)) || parseFloat(amount) <= 0)
    ) {
      return res.status(400).json(errorResponse("金额必须大于 0", 400));
    }

    if (!bill_date) {
      return res.status(400).json(errorResponse("日期不能为空", 400));
    }

    const bill = billService.updateBill(parseInt(id), {
      type: type || existingBill.type,
      amount: amount ? parseFloat(amount) : existingBill.amount,
      category_id:
        category_id !== undefined
          ? category_id
            ? parseInt(category_id)
            : null
          : existingBill.category_id,
      note: note !== undefined ? note : existingBill.note,
      bill_date,
    });

    res.json(successResponse(bill, "更新成功"));
  } catch (error) {
    next(error);
  }
}

/**
 * 删除账单
 * DELETE /api/bills/:id
 */
function deleteBill(req, res, next) {
  try {
    const { id } = req.params;

    // 检查账单是否存在
    const existingBill = billService.getBillById(parseInt(id));
    if (!existingBill) {
      return res.status(404).json(errorResponse("账单不存在", 404));
    }

    billService.deleteBill(parseInt(id));

    res.json(successResponse(null, "删除成功"));
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getBills,
  getBill,
  createBill,
  updateBill,
  deleteBill,
};
