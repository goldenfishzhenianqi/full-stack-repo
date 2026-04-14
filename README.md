# 离线记账本

一个运行在本地的个人记账应用，支持收入/支出记录、分类管理、账单筛选和统计分析。

## 技术栈

- **前端**: Umi 4 + React 18 + TypeScript + Ant Design 5 + Recharts
- **后端**: Node.js + Express
- **数据库**: SQLite (better-sqlite3)

## 功能特性

- ✅ 收入/支出记录
- ✅ 分类管理（内置常用分类）
- ✅ 账单列表查看与筛选
- ✅ 账单编辑与删除
- ✅ 月度统计概览
- ✅ 分类支出占比图
- ✅ 月度收支趋势图
- ✅ 数据持久化到本地 SQLite

## 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm >= 7.0.0

### 安装步骤

#### 1. 安装后端依赖

```bash
cd backend
npm install
```

#### 2. 安装前端依赖

```bash
cd frontend
npm install
```

### 启动服务

#### 方式一：分别启动（推荐）

**终端 1 - 启动后端服务:**

```bash
cd backend
npm run dev
```

后端服务将运行在 http://localhost:3000

**终端 2 - 启动前端开发服务器:**

```bash
cd frontend
npm run dev
```

前端应用将运行在 http://localhost:8000

#### 方式二：使用启动脚本

```bash
# macOS/Linux
chmod +x scripts/start-all.sh
./scripts/start-all.sh
```

## 项目结构

```
offline-ledger/
├── backend/                 # 后端目录
│   ├── src/
│   │   ├── controllers/    # 控制器
│   │   ├── services/       # 业务逻辑
│   │   ├── routes/         # 路由
│   │   ├── middlewares/    # 中间件
│   │   └── utils/          # 工具函数
│   ├── database/           # 数据库文件
│   └── package.json
├── frontend/               # 前端目录
│   ├── src/
│   │   ├── pages/         # 页面
│   │   ├── components/    # 组件
│   │   ├── services/      # API 调用
│   │   ├── utils/         # 工具函数
│   │   └── types/         # 类型定义
│   └── package.json
├── scripts/               # 脚本目录
└── README.md
```

## API 接口文档

### 账单接口

| 方法   | 路径           | 描述         |
| ------ | -------------- | ------------ |
| GET    | /api/bills     | 获取账单列表 |
| GET    | /api/bills/:id | 获取账单详情 |
| POST   | /api/bills     | 创建账单     |
| PUT    | /api/bills/:id | 更新账单     |
| DELETE | /api/bills/:id | 删除账单     |

**查询参数:**

- `type`: 类型筛选 (income/expense)
- `categoryId`: 分类 ID
- `startDate`: 开始日期 (YYYY-MM-DD)
- `endDate`: 结束日期 (YYYY-MM-DD)
- `page`: 页码 (默认 1)
- `pageSize`: 每页数量 (默认 20)

### 分类接口

| 方法   | 路径                | 描述         |
| ------ | ------------------- | ------------ |
| GET    | /api/categories     | 获取分类列表 |
| GET    | /api/categories/:id | 获取分类详情 |
| POST   | /api/categories     | 创建分类     |
| PUT    | /api/categories/:id | 更新分类     |
| DELETE | /api/categories/:id | 删除分类     |

**查询参数:**

- `type`: 类型筛选 (income/expense)

### 统计接口

| 方法 | 路径                   | 描述       |
| ---- | ---------------------- | ---------- |
| GET  | /api/stats/summary     | 统计概览   |
| GET  | /api/stats/by-category | 按分类统计 |
| GET  | /api/stats/by-month    | 按月份统计 |
| GET  | /api/stats/daily-trend | 每日趋势   |

## 默认分类

### 支出分类

餐饮 🍜、交通 🚗、购物 🛍️、住房 🏠、娱乐 🎮、医疗 🏥、教育 📚、通讯 📱、人情往来 🎁、其他支出 📝

### 收入分类

工资 💰、奖金 🏆、理财 📈、兼职 💼、其他收入 📝

## 数据库

数据库文件位于 `backend/database/ledger.db`

### 数据备份

直接复制 `ledger.db` 文件即可备份所有数据。

### 重置数据

删除 `ledger.db` 文件，重启后端服务会自动重新初始化。

## 开发说明

### 前端开发

```bash
cd frontend
npm run dev      # 开发模式
npm run build    # 构建生产版本
```

### 后端开发

```bash
cd backend
npm run dev      # 开发模式 (nodemon 热重载)
npm start        # 生产模式
```

## 后续扩展建议

- [ ] 导出 Excel/CSV
- [ ] 预算管理
- [ ] 定期账单（循环收支）
- [ ] 数据导入导出
- [ ] 多账本支持
- [ ] 图表分析增强
- [ ] 搜索功能
- [ ] 标签系统

## License

MIT
