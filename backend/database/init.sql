-- ============================================
-- 离线记账本 - SQLite 数据库初始化脚本
-- ============================================

-- 启用外键约束
PRAGMA foreign_keys = ON;

-- ============================================
-- 1. 分类表 (categories)
-- ============================================
CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL UNIQUE,           -- 分类名称
    type TEXT NOT NULL CHECK (type IN ('income', 'expense')),  -- 类型：income=收入，expense=支出
    icon TEXT,                           -- 图标 (可选)
    sort_order INTEGER DEFAULT 0,        -- 排序顺序
    created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
);

-- 分类表索引
CREATE INDEX IF NOT EXISTS idx_categories_type ON categories(type);
CREATE INDEX IF NOT EXISTS idx_categories_name ON categories(name);

-- ============================================
-- 2. 账单表 (bills)
-- ============================================
CREATE TABLE IF NOT EXISTS bills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    type TEXT NOT NULL CHECK (type IN ('income', 'expense')),  -- 类型：income=收入，expense=支出
    amount REAL NOT NULL CHECK (amount > 0),  -- 金额 (必须大于 0)
    category_id INTEGER,                   -- 分类 ID (外键)
    note TEXT,                             -- 备注
    bill_date TEXT NOT NULL,               -- 账单日期 (YYYY-MM-DD)
    created_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
    updated_at TEXT NOT NULL DEFAULT (datetime('now', 'localtime')),
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
);

-- 账单表索引
CREATE INDEX IF NOT EXISTS idx_bills_type ON bills(type);
CREATE INDEX IF NOT EXISTS idx_bills_bill_date ON bills(bill_date);
CREATE INDEX IF NOT EXISTS idx_bills_category_id ON bills(category_id);
CREATE INDEX IF NOT EXISTS idx_bills_type_date ON bills(type, bill_date);

-- ============================================
-- 3. 触发器：更新账单时自动更新 updated_at
-- ============================================
CREATE TRIGGER IF NOT EXISTS update_bills_updated_at 
AFTER UPDATE ON bills
BEGIN
    UPDATE bills SET updated_at = datetime('now', 'localtime') WHERE id = NEW.id;
END;

-- ============================================
-- 4. 初始化默认分类数据
-- ============================================

-- 支出类分类
INSERT OR IGNORE INTO categories (name, type, icon, sort_order) VALUES 
    ('餐饮', 'expense', '🍜', 1),
    ('交通', 'expense', '🚗', 2),
    ('购物', 'expense', '🛍️', 3),
    ('住房', 'expense', '🏠', 4),
    ('娱乐', 'expense', '🎮', 5),
    ('医疗', 'expense', '🏥', 6),
    ('教育', 'expense', '📚', 7),
    ('通讯', 'expense', '📱', 8),
    ('人情往来', 'expense', '🎁', 9),
    ('其他支出', 'expense', '📝', 10);

-- 收入类分类
INSERT OR IGNORE INTO categories (name, type, icon, sort_order) VALUES 
    ('工资', 'income', '💰', 1),
    ('奖金', 'income', '🏆', 2),
    ('理财', 'income', '📈', 3),
    ('兼职', 'income', '💼', 4),
    ('其他收入', 'income', '📝', 5);

-- ============================================
-- 5. 初始化示例账单数据 (可选，用于测试)
-- ============================================
-- 取消下面注释可插入测试数据
/*
INSERT INTO bills (type, amount, category_id, note, bill_date) VALUES 
    ('expense', 35.50, 1, '午餐', date('now')),
    ('expense', 5.00, 2, '地铁', date('now')),
    ('expense', 199.00, 3, '买衣服', date('now', '-1 day')),
    ('income', 8000.00, 1, '3 月工资', date('now', '-5 days')),
    ('expense', 88.00, 5, '看电影', date('now', '-2 days'));
*/