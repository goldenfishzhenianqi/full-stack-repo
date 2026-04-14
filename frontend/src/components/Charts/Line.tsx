/**
 * 折线图组件
 */
import React from "react";
import {
  LineChart,
  Line as RechartsLine,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface LineDataItem {
  month: string;
  balance: number;
}

interface LineProps {
  data: LineDataItem[];
  height?: number;
}

const renderTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const value = payload[0].value;
    return (
      <div
        style={{
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          padding: "10px 15px",
          borderRadius: "4px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
        }}
      >
        <p style={{ margin: 0, fontWeight: 600 }}>{label}</p>
        <p
          style={{
            margin: "5px 0 0",
            color: value >= 0 ? "#52c41a" : "#ff4d4f",
          }}
        >
          结余：¥{value.toFixed(2)}
        </p>
      </div>
    );
  }
  return null;
};

export function LineChartComponent({ data, height = 250 }: LineProps) {
  // 计算 y 轴范围
  const values = data.map((item) => item.balance);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const padding = (max - min) * 0.1 || 100;

  return (
    <ResponsiveContainer width="100%" height={height}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
        <YAxis
          domain={[min - padding, max + padding]}
          tickFormatter={(value) => `¥${value}`}
          tick={{ fontSize: 12 }}
        />
        <Tooltip content={renderTooltip} />
        <Legend />
        <RechartsLine
          type="monotone"
          dataKey="balance"
          name="结余"
          stroke="#1890ff"
          strokeWidth={2}
          dot={{ r: 4 }}
          activeDot={{ r: 6 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
