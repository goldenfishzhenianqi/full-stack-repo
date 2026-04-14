/**
 * 新增账单页面
 */
import React from "react";
import { Card, Form, Button, Typography, message, Space } from "antd";
import { history } from "umi";
import { createBill } from "@/services/bill";
import BillForm from "@/components/BillForm";
import type { BillCreateParams } from "@/types";
import dayjs from "dayjs";

const { Title } = Typography;

export default function CreateBillPage() {
  const [form] = Form.useForm();

  const handleSubmit = async (values: any) => {
    try {
      const data: BillCreateParams = {
        type: values.type,
        amount: values.amount,
        category_id: values.category_id,
        note: values.note,
        bill_date: dayjs(values.bill_date).format("YYYY-MM-DD"),
      };

      await createBill(data);
      message.success("创建成功");
      history.push("/bills");
    } catch (error) {
      console.error("创建失败:", error);
    }
  };

  const handleCancel = () => {
    history.back();
  };

  return (
    <div className="page-container">
      <Title level={2} style={{ marginBottom: 24 }}>
        新增账单
      </Title>

      <Card>
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            type: "expense",
            bill_date: dayjs(),
          }}
        >
          <BillForm />

          <Form.Item style={{ marginTop: 24 }}>
            <Space>
              <Button type="primary" htmlType="submit" size="large">
                保存
              </Button>
              <Button onClick={handleCancel} size="large">
                取消
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
}
