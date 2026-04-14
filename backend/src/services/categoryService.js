/**
 * 分类业务逻辑服务
 */
const { getDb } = require("./database");

/**
 * 获取分类列表
 * @param {Object} options - 查询选项
 * @param {string} options.type - 类型筛选 (income/expense)
 * @returns {Array} 分类列表
 */
function getCategories({ type } = {}) {
  const db = getDb();

  let query = "SELECT * FROM categories";
  const params = [];

  if (type) {
    query += " WHERE type = ?";
    params.push(type);
  }

  query += " ORDER BY sort_order, id";

  return db.prepare(query).all(...params);
}

/**
 * 根据 ID 获取分类
 * @param {number} id - 分类 ID
 * @returns {Object|null} 分类对象
 */
function getCategoryById(id) {
  const db = getDb();

  const query = "SELECT * FROM categories WHERE id = ?";
  return db.prepare(query).get(id);
}

/**
 * 创建分类
 * @param {Object} categoryData - 分类数据
 * @param {string} categoryData.name - 分类名称
 * @param {string} categoryData.type - 类型 (income/expense)
 * @param {string} categoryData.icon - 图标
 * @param {number} categoryData.sort_order - 排序顺序
 * @returns {Object} 创建的分类 (含 ID)
 */
function createCategory({ name, type, icon, sort_order = 0 }) {
  const db = getDb();

  const query = `
        INSERT INTO categories (name, type, icon, sort_order, created_at)
        VALUES (?, ?, ?, ?, datetime('now', 'localtime'))
    `;

  const result = db.prepare(query).run(name, type, icon || null, sort_order);

  return getCategoryById(result.lastInsertRowid);
}

/**
 * 更新分类
 * @param {number} id - 分类 ID
 * @param {Object} categoryData - 分类数据
 * @returns {Object|null} 更新后的分类
 */
function updateCategory(id, { name, type, icon, sort_order }) {
  const db = getDb();

  const query = `
        UPDATE categories 
        SET 
            name = ?,
            type = ?,
            icon = ?,
            sort_order = ?
        WHERE id = ?
    `;

  db.prepare(query).run(name, type, icon || null, sort_order || 0, id);

  return getCategoryById(id);
}

/**
 * 删除分类
 * @param {number} id - 分类 ID
 * @returns {Object} { success: boolean, message: string }
 */
function deleteCategory(id) {
  const db = getDb();

  // 检查是否有账单使用该分类
  const billCount = db
    .prepare("SELECT COUNT(*) as count FROM bills WHERE category_id = ?")
    .get(id);

  if (billCount.count > 0) {
    return {
      success: false,
      message: `无法删除分类：该分类下还有 ${billCount.count} 条账单，请先删除或转移这些账单`,
    };
  }

  const query = "DELETE FROM categories WHERE id = ?";
  const result = db.prepare(query).run(id);

  return {
    success: result.changes > 0,
    message: result.changes > 0 ? "删除成功" : "分类不存在",
  };
}

module.exports = {
  getCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory,
};
