/**
 * 账单列表页面
 */
import React, { useEffect, useState } from "react";
import {
  Card,
  Table,
  Tag,
  Space,
  Button,
  Typography,
  Form,
  Input,
  Select,
  DatePicker,
  Row,
  Col,
  Modal,
  message,
} from "antd";
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  FilterOutlined,
} from "@ant-design/icons";
import { history } from "umi";
import dayjs from "dayjs";
import { getBillList, deleteBill } from "@/services/bill";
import { getCategoryList } from "@/services/category";
import { formatMoney, formatDate } from "@/utils/format";
import type { Bill, BillListParams, Category } from "@/types";

const { Title } = Typography;
const { RangePicker } = DatePicker;

export default function BillsPage() {
  const [loading, setLoading] = useState(false);
  const [bills, setBills] = useState<Bill[]>([]);
  const [total, setTotal] = useState(0);
  const [categories, setCategories] = useState<Category[]>([]);
  const [form] = Form.useForm();
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 20,
  });

  // 获取分类列表
  const fetchCategories = async () => {
    try {
      const data = await getCategoryList();
      setCategories(data);
    } catch (error) {
      console.error("获取分类失败:", error);
    }
  };

  // 获取账单列表
  const fetchBills = async (params: BillListParams = {}) => {
    setLoading(true);
    try {
      const data = await getBillList({
        ...params,
        page: pagination.current,
        pageSize: pagination.pageSize,
      });
      setBills(data.data);
      setTotal(data.total);
    } catch (error) {
      console.error("获取账单列表失败:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    const values = form.getFieldsValue();
    const queryParams: BillListParams = {};

    if (values.type) queryParams.type = values.type;
    if (values.categoryId) queryParams.categoryId = values.categoryId;
    if (values.dateRange && values.dateRange.length === 2) {
      queryParams.startDate = values.dateRange[0].format("YYYY-MM-DD");
      queryParams.endDate = values.dateRange[1].format("YYYY-MM-DD");
    }

    fetchBills(queryParams);
  }, [pagination.current, pagination.pageSize]);

  // 搜索
  const handleSearch = () => {
    setPagination({ ...pagination, current: 1 });
    const values = form.getFieldsValue();
    const queryParams: BillListParams = {};

    if (values.type) queryParams.type = values.type;
    if (values.categoryId) queryParams.categoryId = values.categoryId;
    if (values.dateRange && values.dateRange.length === 2) {
      queryParams.startDate = values.dateRange[0].format("YYYY-MM-DD");
      queryParams.endDate = values.dateRange[1].format("YYYY-MM-DD");
    }

    fetchBills(queryParams);
  };

  // 重置
  const handleReset = () => {
    form.resetFields();
    setPagination({ ...pagination, current: 1 });
    fetchBills({ page: 1, pageSize: pagination.pageSize });
  };

  // 删除账单
  const handleDelete = (id: number) => {
    Modal.confirm({
      title: "确认删除",
      content: "确定要删除这条账单吗？删除后无法恢复。",
      okText: "确认",
      cancelText: "取消",
      okType: "danger",
      onOk: async () => {
        try {
          await deleteBill(id);
          message.success("删除成功");
          fetchBills();
        } catch (error) {
          console.error("删除失败:", error);
        }
      },
    });
  };

  // 表格列定义
  const columns = [
    {
      title: "日期",
      dataIndex: "bill_date",
      key: "bill_date",
      render: (text: string) => formatDate(text),
      width: 180,
      sorter: (a: Bill, b: Bill) => a.bill_date.localeCompare(b.bill_date),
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
      width: 150,
      filters: [
        { text: "收入", value: "income" },
        { text: "支出", value: "expense" },
      ],
      onFilter: (value: any, record: Bill) => record.type === value,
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
      width: 150,
      sorter: (a: Bill, b: Bill) => a.amount - b.amount,
    },
    {
      title: "操作",
      key: "action",
      width: 180,
      render: (_: any, record: Bill) => (
        <Space>
          <Button
            type="link"
            size="small"
            icon={<EditOutlined />}
            onClick={() => history.push(`/bills/edit?id=${record.id}`)}
          >
            编辑
          </Button>
          <Button
            type="link"
            size="small"
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDelete(record.id)}
          >
            删除
          </Button>
        </Space>
      ),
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
        <Title level={2}>账单管理</Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => history.push("/bills/create")}
        >
          新增账单
        </Button>
      </div>

      <Card style={{ marginBottom: 16 }}>
        <Form form={form} layout="inline">
          <Row gutter={16}>
            <Col>
              <Form.Item name="type" label="类型">
                <Select placeholder="全部" allowClear style={{ width: 120 }}>
                  <Select.Option value="income">收入</Select.Option>
                  <Select.Option value="expense">支出</Select.Option>
                </Select>
              </Form.Item>
            </Col>
            <Col>
              <Form.Item name="categoryId" label="分类">
                <Select placeholder="全部" allowClear style={{ width: 150 }}>
                  {categories.map((cat) => (
                    <Select.Option key={cat.id} value={cat.id}>
                      {cat.icon} {cat.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col>
              <Form.Item name="dateRange" label="日期范围">
                <RangePicker />
              </Form.Item>
            </Col>
            <Col>
              <Space>
                <Button
                  type="primary"
                  icon={<FilterOutlined />}
                  onClick={handleSearch}
                >
                  筛选
                </Button>
                <Button onClick={handleReset}>重置</Button>
              </Space>
            </Col>
          </Row>
        </Form>
      </Card>

      <Card>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={bills}
          loading={loading}
          pagination={{
            current: pagination.current,
            pageSize: pagination.pageSize,
            total: total,
            showSizeChanger: true,
            showTotal: (total) => `共 ${total} 条`,
            onChange: (page, pageSize) => {
              setPagination({ current: page, pageSize: pageSize || 20 });
            },
          }}
        />
      </Card>
    </div>
  );
}
