import React from "react";
import { Table, Button, Space, Popconfirm, message, Tabs } from "antd";
import Create from "../../product/components/Create";
import { useGetAll } from "../../product/hooks/useGetAll";
import { useGetAll as useGetAllCategories } from "../../category/hooks/useGetAll";
export default function Products() {
  const { products } = useGetAll();
  const handleEdit = (record) => {
    console.log("Edit product:", record);
    message.info(`Sửa sản phẩm: ${record.name}`);
  };

  const handleDelete = (record) => {
    console.log("Delete product:", record);
    message.success(`Đã xóa sản phẩm: ${record.name}`);
  };

  const columns = [
    {
      title: "Tên sản phẩm",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Giá",
      dataIndex: "price",
      key: "price",
      render: (price) => `${price.toLocaleString()}₫`,
    },
    {
      title: "Danh mục",
      dataIndex: "category_id",
      key: "category",
    },
    {
      title: "Tồn kho",
      dataIndex: "stock_quantity",
      key: "stock_quantity",
    },
    {
      title: "Hành động",
      key: "action",
      render: (_, record) => (
        <Space>
          <Button type="primary" onClick={() => handleEdit(record)}>
            Sửa
          </Button>
          <Popconfirm
            title="Bạn có chắc chắn muốn xoá?"
            onConfirm={() => handleDelete(record)}
            okText="Xoá"
            cancelText="Huỷ"
          >
            <Button danger>Xoá</Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
  <Tabs
    type="card"
    items={[
      {
        label: "Quản lý sản phẩm",
        key: "1",
        children: (
          <Table
            dataSource={products}
            columns={columns}
            rowKey="_id"
            bordered
          />
        ),
      },
      {
        label: "Tạo sản phẩm",
        key: "2",
        children: <Create />,
      },
    ]}
  />
</div>

  );
}
