/**
 * 数据库服务模块
 * 使用 better-sqlite3 提供同步 API
 */
const Database = require("better-sqlite3");
const path = require("path");
const fs = require("fs");

// 数据库文件路径
const DB_PATH = path.join(__dirname, "../../database/ledger.db");
const INIT_SQL_PATH = path.join(__dirname, "../../database/init.sql");

// 确保数据库目录存在
const dbDir = path.dirname(DB_PATH);
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// 初始化数据库
let db = null;

/**
 * 获取数据库连接
 * @returns {Database} SQLite 数据库实例
 */
function getDb() {
  if (!db) {
    db = new Database(DB_PATH);
    // 启用外键约束
    db.pragma("foreign_keys = ON");
    // 初始化数据库表
    initDatabase();
  }
  return db;
}

/**
 * 初始化数据库表和默认数据
 */
function initDatabase() {
  const db = getDb();

  // 检查是否已初始化 (通过检查 categories 表是否存在)
  const tableExists = db
    .prepare(
      "SELECT name FROM sqlite_master WHERE type='table' AND name='categories'",
    )
    .get();

  if (!tableExists) {
    console.log("正在初始化数据库...");
    // 读取并执行初始化 SQL
    const initSql = fs.readFileSync(INIT_SQL_PATH, "utf8");
    db.exec(initSql);
    console.log("数据库初始化完成！");
  }
}

/**
 * 关闭数据库连接
 */
function closeDb() {
  if (db) {
    db.close();
    db = null;
    console.log("数据库连接已关闭");
  }
}

/**
 * 重置数据库 (删除所有数据并重新初始化)
 * 仅用于开发/测试环境
 */
function resetDatabase() {
  const db = getDb();

  // 删除所有数据
  db.exec("DELETE FROM bills");
  db.exec("DELETE FROM categories");

  // 重新执行初始化 SQL
  const initSql = fs.readFileSync(INIT_SQL_PATH, "utf8");
  db.exec(initSql);

  console.log("数据库已重置");
}

module.exports = {
  getDb,
  closeDb,
  initDatabase,
  resetDatabase,
};
