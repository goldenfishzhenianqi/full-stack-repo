/**
 * 首页仪表盘
 */
import React, { useEffect, useState } from "react";
import {
  Card,
  Row,
  Col,
  Statistic,
  Table,
  Typography,
  Tag,
  Space,
  Button,
} from "antd";
import {
  PlusOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from "@ant-design/icons";
import { Link, history } from "umi";
import dayjs from "dayjs";
import { getBillList } from "@/services/bill";
import { getStatsSummary } from "@/services/stats";
import { getCategoryList } from "@/services/category";
import { formatMoney, formatDate } from "@/utils/format";
import type { Bill, StatsSummary, Category } from "@/types";
import { PieChartComponent as Pie } from "@/components/Charts/Pie";

const { Title } = Typography;

export default function HomePage() {
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<StatsSummary | null>(null);
  const [recentBills, setRecentBills] = useState<Bill[]>([]);
  const [categoryStats, setCategoryStats] = useState<any[]>([]);

  // 获取本月统计概览
  const fetchSummary = async () => {
    try {
      const startDate = dayjs().startOf("month").format("YYYY-MM-DD");
      const endDate = dayjs().endOf("month").format("YYYY-MM-DD");
      const data = await getStatsSummary({ startDate, endDate });
      setSummary(data);
    } catch (error) {
      console.error("获取统计概览失败:", error);
    }
  };

  // 获取最近账单
  const fetchRecentBills = async () => {
    try {
      const data = await getBillList({ page: 1, pageSize: 10 });
      setRecentBills(data.data);
    } catch (error) {
      console.error("获取最近账单失败:", error);
    }
  };

  // 获取本月分类支出统计
  const fetchCategoryStats = async () => {
    try {
      const startDate = dayjs().startOf("month").format("YYYY-MM-DD");
      const endDate = dayjs().endOf("month").format("YYYY-MM-DD");
      const data = await getStatsByCategory({
        type: "expense",
        startDate,
        endDate,
      });
      setCategoryStats(data);
    } catch (error) {
      console.error("获取分类统计失败:", error);
    }
  };

  useEffect(() => {
    setLoading(true);
    Promise.all([
      fetchSummary(),
      fetchRecentBills(),
      fetchCategoryStats(),
    ]).finally(() => {
      setLoading(false);
    });
  }, []);

  // 账单表格列定义
  const columns = [
    {
      title: "日期",
      dataIndex: "bill_date",
      key: "bill_date",
      render: (text: string) => formatDate(text),
      width: 100,
    },
    {
      title: "类型",
      dataIndex: "type",
      key: "type",
      render: (type: "income" | "expense") => (
        <Tag color={type === "income" ? "green" : "red"}>
          {type === "income" ? "收入" : "支出"}
        </Tag>
      ),
      width: 80,
    },
    {
      title: "分类",
      dataIndex: "category_name",
      key: "category_name",
      render: (text: string, record: Bill) => (
        <Space>
          {record.category_icon}
          {text || "无分类"}
        </Space>
      ),
    },
    {
      title: "备注",
      dataIndex: "note",
      key: "note",
      ellipsis: true,
    },
    {
      title: "金额",
      dataIndex: "amount",
      key: "amount",
      render: (amount: number, record: Bill) => (
        <span
          className={
            record.type === "income" ? "amount-income" : "amount-expense"
          }
        >
          {record.type === "income" ? "+" : "-"}¥{formatMoney(amount)}
        </span>
      ),
      width: 120,
    },
  ];

  return (
    <div className="page-container">
      <div
        style={{
          marginBottom: 24,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Title level={2}>仪表盘</Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => history.push("/bills/create")}
        >
          记一笔
        </Button>
      </div>

      {/* 统计卡片 */}
      <Row gutter={16} style={{ marginBottom: 24 }}>
        <Col span={8}>
          <Card loading={loading}>
            <Statistic
              title="本月收入"
              value={summary?.totalIncome || 0}
              precision={2}
              prefix={<ArrowUpOutlined style={{ color: "#52c41a" }} />}
              suffix="元"
              valueStyle={{ color: "#52c41a" }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card loading={loading}>
            <Statistic
              title="本月支出"
              value={summary?.totalExpense || 0}
              precision={2}
              prefix={<ArrowDownOutlined style={{ color: "#ff4d4f" }} />}
              suffix="元"
              valueStyle={{ color: "#ff4d4f" }}
            />
          </Card>
        </Col>
        <Col span={8}>
          <Card loading={loading}>
            <Statistic
              title="当前结余"
              value={summary?.balance || 0}
              precision={2}
              suffix="元"
              valueStyle={{ color: "#1890ff" }}
            />
          </Card>
        </Col>
      </Row>

      {/* 图表和最近账单 */}
      <Row gutter={16}>
        <Col span={12}>
          <Card
            title="本月支出分类占比"
            loading={loading}
            style={{ marginBottom: 16 }}
          >
            {categoryStats.length > 0 ? (
              <Pie
                data={categoryStats.map((item) => ({
                  name: item.name,
                  value: item.total,
                  icon: item.icon,
                }))}
              />
            ) : (
              <div
                style={{
                  textAlign: "center",
                  padding: "40px 0",
                  color: "#999",
                }}
              >
                暂无数据
              </div>
            )}
          </Card>
        </Col>
        <Col span={12}>
          <Card
            title="最近账单"
            loading={loading}
            style={{ marginBottom: 16 }}
            extra={<Link to="/bills">查看全部</Link>}
          >
            <Table
              rowKey="id"
              columns={columns}
              dataSource={recentBills}
              pagination={false}
              size="small"
              scroll={{ y: 300 }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  );
}
