/**
 * 全局布局
 */
import React from "react";
import { Layout, Menu } from "antd";
import {
  DashboardOutlined,
  UnorderedListOutlined,
  PlusCircleOutlined,
  AppstoreOutlined,
  BarChartOutlined,
} from "@ant-design/icons";
import { useNavigate, useLocation, Outlet } from "umi";

const { Header, Sider, Content } = Layout;

export default function GlobalLayout() {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: "/",
      icon: <DashboardOutlined />,
      label: "首页",
    },
    {
      key: "/bills",
      icon: <UnorderedListOutlined />,
      label: "账单管理",
    },
    {
      key: "/bills/create",
      icon: <PlusCircleOutlined />,
      label: "新增账单",
    },
    {
      key: "/categories",
      icon: <AppstoreOutlined />,
      label: "分类管理",
    },
    {
      key: "/stats",
      icon: <BarChartOutlined />,
      label: "统计分析",
    },
  ];

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        width={200}
        theme="light"
        style={{ borderRight: "1px solid #f0f0f0" }}
      >
        <div
          style={{
            height: 64,
            display: "flex",
            alignItems: "center",
            // justifyContent: "center",
            paddingLeft: 24,
            borderBottom: "1px solid #f0f0f0",
          }}
        >
          <h2 style={{ margin: 0, fontSize: 18 }}>💰 记账本</h2>
        </div>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
          style={{ borderRight: 0 }}
        />
      </Sider>
      <Layout>
        <Header
          style={{
            background: "#fff",
            borderBottom: "1px solid #f0f0f0",
            padding: "0 24px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 16, fontWeight: 500 }}>
            {menuItems.find((item) => item.key === location.pathname)?.label ||
              "记账本"}
          </span>
        </Header>
        <Content style={{ margin: 0 }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
