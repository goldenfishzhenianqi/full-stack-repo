/**
 * 账单业务逻辑服务
 */
const { getDb } = require("./database");

/**
 * 获取账单列表 (支持分页和筛选)
 * @param {Object} options - 查询选项
 * @param {string} options.type - 类型筛选 (income/expense)
 * @param {number} options.categoryId - 分类 ID 筛选
 * @param {string} options.startDate - 开始日期 (YYYY-MM-DD)
 * @param {string} options.endDate - 结束日期 (YYYY-MM-DD)
 * @param {number} options.page - 页码 (从 1 开始)
 * @param {number} options.pageSize - 每页数量
 * @returns {Object} { data, total, page, pageSize }
 */
function getBills({
  type,
  categoryId,
  startDate,
  endDate,
  page = 1,
  pageSize = 20,
} = {}) {
  const db = getDb();

  // 构建查询条件
  const conditions = [];
  const params = [];

  if (type) {
    conditions.push("type = ?");
    params.push(type);
  }

  if (categoryId) {
    conditions.push("category_id = ?");
    params.push(categoryId);
  }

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

  // 查询总数
  const countQuery = `SELECT COUNT(*) as total FROM bills ${whereClause}`;
  const { total } = db.prepare(countQuery).get(...params);

  // 查询数据 (带分页和关联分类信息)
  const offset = (page - 1) * pageSize;
  const dataQuery = `
        SELECT 
            b.id,
            b.type,
            b.amount,
            b.category_id,
            c.name as category_name,
            c.icon as category_icon,
            b.note,
            b.bill_date,
            b.created_at,
            b.updated_at
        FROM bills b
        LEFT JOIN categories c ON b.category_id = c.id
        ${whereClause}
        ORDER BY b.bill_date DESC, b.id DESC
        LIMIT ? OFFSET ?
    `;

  const data = db.prepare(dataQuery).all(...params, pageSize, offset);

  return {
    data,
    total,
    page,
    pageSize,
  };
}

/**
 * 根据 ID 获取账单
 * @param {number} id - 账单 ID
 * @returns {Object|null} 账单对象
 */
function getBillById(id) {
  const db = getDb();

  const query = `
        SELECT 
            b.id,
            b.type,
            b.amount,
            b.category_id,
            c.name as category_name,
            c.icon as category_icon,
            b.note,
            b.bill_date,
            b.created_at,
            b.updated_at
        FROM bills b
        LEFT JOIN categories c ON b.category_id = c.id
        WHERE b.id = ?
    `;

  return db.prepare(query).get(id);
}

/**
 * 创建账单
 * @param {Object} billData - 账单数据
 * @param {string} billData.type - 类型 (income/expense)
 * @param {number} billData.amount - 金额
 * @param {number} billData.category_id - 分类 ID
 * @param {string} billData.note - 备注
 * @param {string} billData.bill_date - 账单日期
 * @returns {Object} 创建的账单 (含 ID)
 */
function createBill({ type, amount, category_id, note, bill_date }) {
  const db = getDb();

  const query = `
        INSERT INTO bills (type, amount, category_id, note, bill_date, created_at, updated_at)
        VALUES (?, ?, ?, ?, ?, datetime('now', 'localtime'), datetime('now', 'localtime'))
    `;

  const result = db
    .prepare(query)
    .run(type, amount, category_id || null, note || null, bill_date);

  return getBillById(result.lastInsertRowid);
}

/**
 * 更新账单
 * @param {number} id - 账单 ID
 * @param {Object} billData - 账单数据
 * @returns {Object|null} 更新后的账单
 */
function updateBill(id, { type, amount, category_id, note, bill_date }) {
  const db = getDb();

  const query = `
        UPDATE bills 
        SET 
            type = ?,
            amount = ?,
            category_id = ?,
            note = ?,
            bill_date = ?,
            updated_at = datetime('now', 'localtime')
        WHERE id = ?
    `;

  db.prepare(query).run(
    type,
    amount,
    category_id || null,
    note || null,
    bill_date,
    id,
  );

  return getBillById(id);
}

/**
 * 删除账单
 * @param {number} id - 账单 ID
 * @returns {boolean} 是否删除成功
 */
function deleteBill(id) {
  const db = getDb();

  const query = "DELETE FROM bills WHERE id = ?";
  const result = db.prepare(query).run(id);

  return result.changes > 0;
}

module.exports = {
  getBills,
  getBillById,
  createBill,
  updateBill,
  deleteBill,
};
