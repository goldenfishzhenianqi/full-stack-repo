/**
 * 账单表单组件
 */
import React, { useEffect, useState } from "react";
import {
  Form,
  Input,
  InputNumber,
  Select,
  DatePicker,
  Radio,
  Space,
} from "antd";
import { getCategoryList } from "@/services/category";
import type { Category, BillType } from "@/types";
import dayjs from "dayjs";

interface BillFormProps {
  initialValues?: {
    type?: BillType;
    amount?: number;
    category_id?: number;
    note?: string;
    bill_date?: string;
  };
}

export default function BillForm({ initialValues }: BillFormProps) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [billType, setBillType] = useState<BillType>(
    initialValues?.type || "expense",
  );

  // 获取分类列表
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await getCategoryList({ type: billType });
        setCategories(data);
      } catch (error) {
        console.error("获取分类失败:", error);
      }
    };
    fetchCategories();
  }, [billType]);

  return (
    <>
      <Form.Item
        name="type"
        label="类型"
        rules={[{ required: true, message: "请选择类型" }]}
      >
        <Radio.Group
          buttonStyle="solid"
          onChange={(e) => setBillType(e.target.value)}
        >
          <Radio.Button value="expense">支出</Radio.Button>
          <Radio.Button value="income">收入</Radio.Button>
        </Radio.Group>
      </Form.Item>

      <Form.Item
        name="amount"
        label="金额"
        rules={[
          { required: true, message: "请输入金额" },
          { type: "number", min: 0.01, message: "金额必须大于 0" },
        ]}
      >
        <InputNumber
          placeholder="请输入金额"
          min={0.01}
          max={999999999}
          precision={2}
          style={{ width: "100%" }}
          prefix="¥"
        />
      </Form.Item>

      <Form.Item
        name="category_id"
        label="分类"
        rules={[{ required: true, message: "请选择分类" }]}
      >
        <Select placeholder="请选择分类" showSearch allowClear>
          {categories.map((cat) => (
            <Select.Option key={cat.id} value={cat.id}>
              {cat.icon} {cat.name}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>

      <Form.Item
        name="bill_date"
        label="日期"
        rules={[{ required: true, message: "请选择日期" }]}
        initialValue={dayjs()}
      >
        <DatePicker style={{ width: "100%" }} />
      </Form.Item>

      <Form.Item name="note" label="备注">
        <Input.TextArea
          placeholder="请输入备注（可选）"
          rows={3}
          showCount
          maxLength={200}
        />
      </Form.Item>
    </>
  );
}
