/**
 * 饼图组件
 */
import React from "react";
import {
  PieChart,
  Pie as RechartsPie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

interface PieDataItem {
  name: string;
  value: number;
  icon?: string | null;
  count?: number;
}

interface PieProps {
  data: PieDataItem[];
  height?: number;
}

// 颜色 palette
const COLORS = [
  "#1890ff",
  "#52c41a",
  "#faad14",
  "#f5222d",
  "#722ed1",
  "#13c2c2",
  "#eb2f96",
  "#fa8c16",
  "#a0d911",
  "#2f54eb",
  "#1890ff",
  "#52c41a",
];

export function PieChartComponent({ data, height = 300 }: PieProps) {
  const renderTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div
          style={{
            backgroundColor: "rgba(255, 255, 255, 0.95)",
            padding: "10px 15px",
            borderRadius: "4px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.15)",
          }}
        >
          <p style={{ margin: 0, fontWeight: 600 }}>
            {data.icon} {data.name}
          </p>
          <p style={{ margin: "5px 0 0", color: "#666" }}>
            金额：¥{data.value.toFixed(2)}
          </p>
          {data.count !== undefined && (
            <p style={{ margin: "3px 0 0", color: "#999", fontSize: 12 }}>
              笔数：{data.count}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <ResponsiveContainer width="100%" height={height}>
      <PieChart>
        <RechartsPie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          paddingAngle={2}
          dataKey="value"
          label={({ name, icon, percent }) =>
            `${icon || ""} ${name} ${(percent * 100).toFixed(0)}%`
          }
          labelLine={{ stroke: "#ddd" }}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </RechartsPie>
        <Tooltip content={renderTooltip} />
      </PieChart>
    </ResponsiveContainer>
  );
}
