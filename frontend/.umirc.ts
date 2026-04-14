import { defineConfig } from "umi";

export default defineConfig({
  title: "记账本",
  npmClient: "npm",

  // 路由配置
  routes: [
    {
      path: "/",
      // component: "@/layouts/index",
      // layout: false,
      routes: [
        { path: "/", component: "index", name: "首页" },
        { path: "/bills", component: "bills/index", name: "账单管理" },
        { path: "/bills/create", component: "bills/create", name: "新增账单" },
        { path: "/bills/edit", component: "bills/edit", name: "编辑账单" },
        {
          path: "/categories",
          component: "categories/index",
          name: "分类管理",
        },
        { path: "/stats", component: "stats/index", name: "统计分析" },
      ],
    },
  ],

  // 代理配置 (开发环境)
  proxy: {
    "/api": {
      target: "http://127.0.0.1:3000",
      changeOrigin: true,
    },
  },

  // 插件配置
  plugins: ["@umijs/plugins/dist/antd"],

  // Ant Design 配置
  antd: {},

  // 编译配置
  targets: {
    chrome: 80,
  },

  // 其他配置
  fastRefresh: true,
  hash: true,
});
