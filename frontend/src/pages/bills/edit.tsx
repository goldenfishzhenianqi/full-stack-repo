/**
 * 编辑账单页面
 */
import React, { useEffect, useState } from "react";
import { Card, Form, Button, Typography, message, Space, Spin } from "antd";
import { history, useSearchParams } from "umi";
import { getBillDetail, updateBill } from "@/services/bill";
import BillForm from "@/components/BillForm";
import type { BillCreateParams } from "@/types";
import dayjs from "dayjs";

const { Title } = Typography;

export default function EditBillPage() {
  const [searchParams] = useSearchParams();
  const [form] = Form.useForm();
  const [loading, setLoading] = useState(false);
  const billId = searchParams.get("id");

  // 获取账单详情
  useEffect(() => {
    const fetchBillDetail = async () => {
      if (!billId) return;

      setLoading(true);
      try {
        const data = await getBillDetail(parseInt(billId));
        form.setFieldsValue({
          type: data.type,
          amount: data.amount,
          category_id: data.category_id,
          note: data.note,
          bill_date: dayjs(data.bill_date),
        });
      } catch (error) {
        console.error("获取账单详情失败:", error);
        message.error("获取账单详情失败");
      } finally {
        setLoading(false);
      }
    };

    fetchBillDetail();
  }, [billId, form]);

  const handleSubmit = async (values: any) => {
    if (!billId) return;

    try {
      const data: BillCreateParams = {
        type: values.type,
        amount: values.amount,
        category_id: values.category_id,
        note: values.note,
        bill_date: dayjs(values.bill_date).format("YYYY-MM-DD"),
      };

      await updateBill(parseInt(billId), data);
      message.success("更新成功");
      history.push("/bills");
    } catch (error) {
      console.error("更新失败:", error);
    }
  };

  const handleCancel = () => {
    history.back();
  };

  if (!billId) {
    return (
      <div className="page-container">
        <Typography.Text type="danger">账单 ID 不能为空</Typography.Text>
      </div>
    );
  }

  return (
    <div className="page-container">
      <Title level={2} style={{ marginBottom: 24 }}>
        编辑账单
      </Title>

      <Card>
        {loading ? (
          <div style={{ textAlign: "center", padding: 40 }}>
            <Spin size="large" />
          </div>
        ) : (
          <Form form={form} layout="vertical" onFinish={handleSubmit}>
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
        )}
      </Card>
    </div>
  );
}
