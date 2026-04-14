/**
 * 统计分析页面
 */
import React, { useEffect, useState } from "react";
import {
  Card,
  Row,
  Col,
  Typography,
  DatePicker,
  Select,
  Statistic,
  Empty,
  Tabs,
} from "antd";
import { ArrowUpOutlined, ArrowDownOutlined } from "@ant-design/icons";
import {
  getStatsSummary,
  getStatsByCategory,
  getStatsByMonth,
} from "@/services/stats";
import { formatMoney, getMonthDisplayLabel } from "@/utils/format";
import type { StatsSummary, CategoryStats, MonthStats } from "@/types";
import { PieChartComponent as Pie } from "@/components/Charts/Pie";
import { Column } from "@/components/Charts/Column";
import { LineChartComponent as Line } from "@/components/Charts/Line";
import dayjs from "dayjs";

const { Title } = Typography;
const { RangePicker } = DatePicker;

export default function StatsPage() {
  const [loading, setLoading] = useState(false);
  const [summary, setSummary] = useState<StatsSummary | null>(null);
  const [categoryStats, setCategoryStats] = useState<CategoryStats[]>([]);
  const [monthStats, setMonthStats] = useState<MonthStats[]>([]);
  const [dateRange, setDateRange] = useState<[any, any]>([
    dayjs().startOf("month"),
    dayjs().endOf("month"),
  ]);
  const [chartType, setChartType] = useState<"expense" | "income">("expense");

  // 获取统计数据
  const fetchStats = async () => {
    setLoading(true);
    try {
      const startDate = dateRange[0].format("YYYY-MM-DD");
      const endDate = dateRange[1].format("YYYY-MM-DD");

      // 获取概览
      const summaryData = await getStatsSummary({ startDate, endDate });
      setSummary(summaryData);

      // 获取分类统计
      const categoryData = await getStatsByCategory({
        type: chartType,
        startDate,
        endDate,
      });
      setCategoryStats(categoryData);

      // 获取月份统计
      const monthData = await getStatsByMonth({ months: 12 });
      setMonthStats(monthData);
    } catch (error) {
      console.error("获取统计数据失败:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStats();
  }, [dateRange, chartType]);

  // 日期变化
  const handleDateChange = (dates: any) => {
    if (dates && dates.length === 2) {
      setDateRange(dates);
    }
  };

  return (
    <div className="page-container">
      <Title level={2} style={{ marginBottom: 24 }}>
        统计分析
      </Title>

      {/* 筛选条件 */}
      <Card style={{ marginBottom: 16 }}>
        <Row gutter={16} align="middle">
          <Col>
            <span style={{ marginRight: 8 }}>统计周期:</span>
          </Col>
          <Col>
            <RangePicker
              value={dateRange}
              onChange={handleDateChange}
              style={{ marginBottom: 16 }}
            />
          </Col>
        </Row>
      </Card>

      {/* 统计概览 */}
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={8}>
          <Card loading={loading}>
            <Statistic
              title="总收入"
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
              title="总支出"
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
              title="结余"
              value={(summary?.totalIncome || 0) - (summary?.totalExpense || 0)}
              precision={2}
              suffix="元"
              valueStyle={{ color: "#1890ff" }}
            />
          </Card>
        </Col>
      </Row>

      {/* 图表 */}
      <Row gutter={16}>
        <Col span={12}>
          <Card
            title="分类统计"
            loading={loading}
            style={{ marginBottom: 16 }}
            extra={
              <Select
                value={chartType}
                onChange={setChartType}
                style={{ width: 100 }}
              >
                <Select.Option value="expense">支出</Select.Option>
                <Select.Option value="income">收入</Select.Option>
              </Select>
            }
          >
            {categoryStats.length > 0 ? (
              <Pie
                data={categoryStats.map((item) => ({
                  name: item.name,
                  value: item.total,
                  icon: item.icon,
                  count: item.count,
                }))}
                height={300}
              />
            ) : (
              <Empty description="暂无数据" />
            )}
          </Card>
        </Col>
        <Col span={12}>
          <Card
            title="月度收支趋势"
            loading={loading}
            style={{ marginBottom: 16 }}
          >
            {monthStats.length > 0 ? (
              <Column
                data={monthStats.map((item) => ({
                  month: getMonthDisplayLabel(item.month),
                  income: item.income,
                  expense: item.expense,
                }))}
                height={300}
              />
            ) : (
              <Empty description="暂无数据" />
            )}
          </Card>
        </Col>
      </Row>

      {/* 月度趋势折线图 */}
      <Card title="月度结余趋势" loading={loading} style={{ marginBottom: 16 }}>
        {monthStats.length > 0 ? (
          <Line
            data={monthStats.map((item) => ({
              month: getMonthDisplayLabel(item.month),
              balance: item.balance,
            }))}
            height={250}
          />
        ) : (
          <Empty description="暂无数据" />
        )}
      </Card>
    </div>
  );
}
