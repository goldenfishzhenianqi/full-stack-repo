/**
 * 柱状图组件
 */
import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface ColumnDataItem {
  month: string;
  income: number;
  expense: number;
}

interface ColumnProps {
  data: ColumnDataItem[];
  height?: number;
}

const renderTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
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
        {payload.map((p: any, index: number) => (
          <p key={index} style={{ margin: "5px 0 0", color: p.color }}>
            {p.name}: ¥{p.value.toFixed(2)}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function Column({ data, height = 300 }: ColumnProps) {
  return (
    <ResponsiveContainer width="100%" height={height}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="month" tick={{ fontSize: 12 }} />
        <YAxis tickFormatter={(value) => `¥${value}`} tick={{ fontSize: 12 }} />
        <Tooltip content={renderTooltip} />
        <Legend />
        <Bar
          dataKey="income"
          name="收入"
          fill="#52c41a"
          radius={[4, 4, 0, 0]}
        />
        <Bar
          dataKey="expense"
          name="支出"
          fill="#ff4d4f"
          radius={[4, 4, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
