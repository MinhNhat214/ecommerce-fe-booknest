import React, { useEffect, useState } from "react";
import { Table, Button, Tag, message } from "antd";
import useGetAllWithOrderItem from "../../order/hooks/useGetAllWithOrderItem";
import useUpdate from "../../order/hooks/useUpdate";

export default function OrderCheckoutPending() {
  const { getAll, loading: loadingGet } = useGetAllWithOrderItem();
  const { update, loading: loadingUpdate, result } = useUpdate();

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const data = await getAll("pending");
      if (data) {
        setOrders(data);
      }
    };
    fetchData();
  }, []);

  const handleApprove = async (id) => {
    try {
      await update({ id, updates: { status: "done" } });
      message.success("Duyệt đơn hàng thành công");
      const data = await getAll("pending");
      if (data) setOrders(data);
    } catch (err) {
      message.error("Lỗi duyệt đơn hàng");
    }
  };

  const columns = [
    {
      title: "Mã đơn hàng",
      dataIndex: "_id",
      key: "_id",
      style: { width: "10%" },
    },
    {
      title: "Người nhận",
      dataIndex: "recipient_name",
      key: "recipient_name",
      render: (value) => value || "Không rõ",
    },
    {
      title: "Ngày đặt",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (value) => new Date(value).toLocaleDateString("vi-VN"),
    },
    {
      title: "Tổng tiền (VND)",
      dataIndex: "total",
      key: "total",
      render: (value) => value?.toLocaleString("vi-VN") || 0,
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (status) =>
        status === "pending" ? (
          <Tag color="orange">Đang chờ</Tag>
        ) : (
          <Tag color="green">Đã duyệt</Tag>
        ),
    },
    {
      title: "Thao tác",
      key: "action",
      render: (_, record) =>
        record.status === "pending" ? (
          <Button
            type="primary"
            loading={loadingUpdate}
            onClick={() => handleApprove(record._id)}
          >
            Duyệt
          </Button>
        ) : (
          <span className="text-gray-400 italic">Đã xử lý</span>
        ),
    },
  ];

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4">Quản lý đơn hàng</h2>
      <Table
        columns={columns}
        dataSource={orders}
        rowKey={(record) => record._id}
        loading={loadingGet}
        pagination={false}
      />
    </div>
  );
}
