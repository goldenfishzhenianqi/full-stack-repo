/**
 * 分类管理页面
 */
import React, { useEffect, useState } from "react";
import {
  Card,
  Table,
  Tag,
  Space,
  Button,
  Typography,
  Modal,
  Form,
  Input,
  InputNumber,
  Select,
  message,
} from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import {
  getCategoryList,
  createCategory,
  updateCategory,
  deleteCategory,
} from "@/services/category";
import type { Category } from "@/types";

const { Title } = Typography;

export default function CategoriesPage() {
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [form] = Form.useForm();

  // 获取分类列表
  const fetchCategories = async () => {
    setLoading(true);
    try {
      const data = await getCategoryList();
      setCategories(data);
    } catch (error) {
      console.error("获取分类失败:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  // 打开新增/编辑弹窗
  const handleOpenModal = (category?: Category) => {
    setEditingCategory(category || null);
    if (category) {
      form.setFieldsValue(category);
    } else {
      form.resetFields();
      form.setFieldsValue({ type: "expense", sort_order: 0 });
    }
    setModalVisible(true);
  };

  // 提交表单
  const handleSubmit = async (values: any) => {
    try {
      if (editingCategory) {
        await updateCategory(editingCategory.id, values);
        message.success("更新成功");
      } else {
        await createCategory(values);
        message.success("创建成功");
      }
      setModalVisible(false);
      fetchCategories();
    } catch (error) {
      console.error("操作失败:", error);
    }
  };

  // 删除分类
  const handleDelete = (id: number) => {
    Modal.confirm({
      title: "确认删除",
      content: "确定要删除这个分类吗？如果该分类下有账单，将无法删除。",
      okText: "确认",
      cancelText: "取消",
      okType: "danger",
      onOk: async () => {
        try {
          await deleteCategory(id);
          message.success("删除成功");
          fetchCategories();
        } catch (error: any) {
          message.error(error.message || "删除失败");
        }
      },
    });
  };

  // 表格列定义
  const columns = [
    {
      title: "图标",
      dataIndex: "icon",
      key: "icon",
      width: 60,
      render: (icon: string) => (
        <span style={{ fontSize: 20 }}>{icon || "📝"}</span>
      ),
    },
    {
      title: "分类名称",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "类型",
      dataIndex: "type",
      key: "type",
      width: 100,
      render: (type: "income" | "expense") => (
        <Tag color={type === "income" ? "green" : "red"}>
          {type === "income" ? "收入" : "支出"}
        </Tag>
      ),
    },
    {
      title: "排序",
      dataIndex: "sort_order",
      key: "sort_order",
      width: 80,
    },
    {
      title: "创建时间",
      dataIndex: "created_at",
      key: "created_at",
      width: 180,
      render: (text: string) => new Date(text).toLocaleString("zh-CN"),
    },
    {
      title: "操作",
      key: "action",
      width: 150,
      render: (_: any, record: Category) => (
        <Space>
          <Button
            type="link"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleOpenModal(record)}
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
        <Title level={2}>分类管理</Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => handleOpenModal()}
        >
          新增分类
        </Button>
      </div>

      <Card>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={categories}
          loading={loading}
          pagination={false}
        />
      </Card>

      {/* 新增/编辑弹窗 */}
      <Modal
        title={editingCategory ? "编辑分类" : "新增分类"}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        onOk={() => form.submit()}
        destroyOnClose
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{ type: "expense", sort_order: 0 }}
        >
          <Form.Item
            name="name"
            label="分类名称"
            rules={[
              { required: true, message: "请输入分类名称" },
              { max: 20, message: "分类名称不能超过 20 个字符" },
            ]}
          >
            <Input placeholder="请输入分类名称" />
          </Form.Item>

          <Form.Item
            name="type"
            label="类型"
            rules={[{ required: true, message: "请选择类型" }]}
          >
            <Select>
              <Select.Option value="expense">支出</Select.Option>
              <Select.Option value="income">收入</Select.Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="icon"
            label="图标"
            tooltip="可选，输入 emoji 或其他图标"
          >
            <Input placeholder="请输入图标（可选）" maxLength={10} />
          </Form.Item>

          <Form.Item name="sort_order" label="排序" tooltip="数字越小越靠前">
            <InputNumber min={0} max={999} style={{ width: "100%" }} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
