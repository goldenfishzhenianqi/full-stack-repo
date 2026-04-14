/**
 * 统计业务逻辑服务
 */
const { getDb } = require("./database");

/**
 * 获取统计概览
 * @param {Object} options - 查询选项
 * @param {string} options.startDate - 开始日期 (YYYY-MM-DD)
 * @param {string} options.endDate - 结束日期 (YYYY-MM-DD)
 * @returns {Object} 统计数据
 */
function getSummary({ startDate, endDate } = {}) {
  const db = getDb();

  const conditions = [];
  const params = [];

  if (startDate) {
    conditions.push("bill_date >= ?");
    params.push(startDate);
  }

  if (endDate) {
    conditions.push("bill_date <= ?");
    params.push(endDate);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  // 总收入
  const incomeQuery = `
        SELECT COALESCE(SUM(amount), 0) as total 
        FROM bills 
        WHERE type = 'income' ${whereClause ? "AND " + conditions.join(" AND ") : ""}
    `;
  const { total: totalIncome } = db.prepare(incomeQuery).get(...params);

  // 总支出
  const expenseQuery = `
        SELECT COALESCE(SUM(amount), 0) as total 
        FROM bills 
        WHERE type = 'expense' ${whereClause ? "AND " + conditions.join(" AND ") : ""}
    `;
  const { total: totalExpense } = db.prepare(expenseQuery).get(...params);

  // 总结余 (所有收入 - 所有支出，不考虑日期范围)
  const balanceQuery = `
        SELECT 
            COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) as income,
            COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) as expense
        FROM bills
    `;
  const { income: totalAllIncome, expense: totalAllExpense } = db
    .prepare(balanceQuery)
    .get();
  const balance = totalAllIncome - totalAllExpense;

  return {
    totalIncome: parseFloat(totalIncome.toFixed(2)),
    totalExpense: parseFloat(totalExpense.toFixed(2)),
    balance: parseFloat(balance.toFixed(2)),
    period: {
      startDate: startDate || "全部",
      endDate: endDate || "全部",
    },
  };
}

/**
 * 按分类统计
 * @param {Object} options - 查询选项
 * @param {string} options.type - 类型 (income/expense)
 * @param {string} options.startDate - 开始日期
 * @param {string} options.endDate - 结束日期
 * @returns {Array} 分类统计数据
 */
function getByCategory({ type = "expense", startDate, endDate } = {}) {
  const db = getDb();

  const conditions = ["b.type = ?"];
  const params = [type];

  if (startDate) {
    conditions.push("b.bill_date >= ?");
    params.push(startDate);
  }

  if (endDate) {
    conditions.push("b.bill_date <= ?");
    params.push(endDate);
  }

  const query = `
        SELECT 
            c.id,
            c.name,
            c.icon,
            c.type,
            COALESCE(SUM(b.amount), 0) as total,
            COUNT(b.id) as count
        FROM categories c
        LEFT JOIN bills b ON c.id = b.category_id AND ${conditions.join(" AND ")}
        WHERE c.type = ?
        GROUP BY c.id, c.name, c.icon, c.type
        HAVING total > 0
        ORDER BY total DESC
    `;

  return db.prepare(query).all(...params, type);
}

/**
 * 按月份统计
 * @param {Object} options - 查询选项
 * @param {string} options.type - 类型 (income/expense/all)
 * @param {number} options.months - 统计最近几个月
 * @returns {Array} 月份统计数据
 */
function getByMonth({ type = "all", months = 12 } = {}) {
  const db = getDb();

  let typeCondition = "";
  if (type !== "all") {
    typeCondition = `WHERE type = '${type}'`;
  }

  const query = `
        SELECT 
            strftime('%Y-%m', bill_date) as month,
            COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) as income,
            COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) as expense
        FROM bills
        ${typeCondition}
        GROUP BY strftime('%Y-%m', bill_date)
        ORDER BY month DESC
        LIMIT ?
    `;

  const result = db.prepare(query).all(months);

  // 反转数组，使最近的月份在后面 (图表显示从左到右)
  return result.reverse().map((item) => ({
    month: item.month,
    income: parseFloat(item.income.toFixed(2)),
    expense: parseFloat(item.expense.toFixed(2)),
    balance: parseFloat((item.income - item.expense).toFixed(2)),
  }));
}

/**
 * 获取每日趋势
 * @param {Object} options - 查询选项
 * @param {string} options.startDate - 开始日期
 * @param {string} options.endDate - 结束日期
 * @returns {Array} 每日统计数据
 */
function getDailyTrend({ startDate, endDate } = {}) {
  const db = getDb();

  const conditions = [];
  const params = [];

  if (startDate) {
    conditions.push("bill_date >= ?");
    params.push(startDate);
  }

  if (endDate) {
    conditions.push("bill_date <= ?");
    params.push(endDate);
  }

  const whereClause =
    conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";

  const query = `
        SELECT 
            bill_date as date,
            COALESCE(SUM(CASE WHEN type = 'income' THEN amount ELSE 0 END), 0) as income,
            COALESCE(SUM(CASE WHEN type = 'expense' THEN amount ELSE 0 END), 0) as expense
        FROM bills
        ${whereClause}
        GROUP BY bill_date
        ORDER BY bill_date
    `;

  return db.prepare(query).all(...params);
}

module.exports = {
  getSummary,
  getByCategory,
  getByMonth,
  getDailyTrend,
};
