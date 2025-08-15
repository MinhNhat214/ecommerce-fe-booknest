import { useState } from "react";
import { Menu, Layout } from "antd";
import Products from "../features/admin/components/Products";
import OrderCheckoutDone from "../features/admin/components/OrderCheckoutDone";
import OrderCheckoutPending from "../features/admin/components/OrderCheckoutPending";

const { Sider, Content } = Layout;

export default function AdminPage() {
  const [selectedKey, setSelectedKey] = useState("1");

  const items = [
    {
      key: "grp",
      label: "Danh mục",
      type: "group",
      children: [
        { key: "1", label: "Sản phẩm" },
        { key: "2", label: "Duyệt đơn hàng" },
        { key: "3", label: "Đơn đã duyệt" },
      ],
    },
  ];

  const renderComponent = () => {
    switch (selectedKey) {
      case "1":
        return <Products />;
      case "2":
        return <OrderCheckoutPending />;
      case "3":
        return <OrderCheckoutDone />;
      default:
        return <div>Chọn một mục bên trái</div>;
    }
  };

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider width={256}>
        <Menu
          style={{ height: "100%" }}
          mode="inline"
          items={items}
          selectedKeys={[selectedKey]}
          onClick={({ key }) => setSelectedKey(key)}
        />
      </Sider>
      <Layout>
        <Content
          style={{ margin: "16px", padding: "16px", background: "#fff" }}
        >
          {renderComponent()}
        </Content>
      </Layout>
    </Layout>
  );
}
