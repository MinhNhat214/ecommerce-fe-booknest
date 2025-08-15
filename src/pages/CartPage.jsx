import React, { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { useGetCartDetail } from "../features/cart/hooks/useGetCartDetail";
import AddressForm from "../features/Form/components/AddressForm";
import QRPayment from "../features/payment/components/QRPayment";
import useOrder from "../features/order/hooks/useOrder";
import useCartItem from "../features/cartItem/hooks/useCartItem";
import { Modal, Button, Card, Radio, Divider, Spin, Alert, Badge } from "antd";

import { useNavigate } from "react-router-dom";
import SubmitAlert from "../components/UI/SubmitAlert";
import {
  ShoppingCartOutlined,
  CreditCardOutlined,
  TruckOutlined,
  QrcodeOutlined,
} from "@ant-design/icons";
export default function CartPage() {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const userId = useSelector((state) => state.auth.user?.id);
  const { get, loading, result, error } = useGetCartDetail();
  console.log("result", result);
  const [paymentMethod, setPaymentMethod] = useState(1);
  const [addressData, setAddressData] = useState({});
  const [orderId, setOrderId] = useState(null);

  const { create } = useOrder();
  const { deleteItem } = useCartItem();
  const [alert, setAlert] = useState({
    open: false,
    type: "info",
    message: "",
  });

  useEffect(() => {
    if (userId) get(userId);
  }, [userId]);

  const totalCartPrice =
    result?.items?.reduce(
      (sum, item) => sum + item.quantity * item.product.price,
      0
    ) ?? 0;
  const formattedTotal = totalCartPrice.toFixed(2);

  const paymentMethodMap = { 1: "QR", 2: "COD" };
  const { recipient_name, recipient_phone, shipping_address, email, note } =
    addressData;

  const checkoutSubmit = async () => {
    const payment_method = paymentMethodMap[paymentMethod] || "COD";

    const orderData = {
      userId,
      total_amount: formattedTotal,
      status: "pending",
      payment_method,
      recipient_name,
      recipient_phone,
      shipping_address,
      email,
      note,
      items: result?.items.map((item) => ({
        product_id: item.product._id,
        quantity: item.quantity,
        unit_price: item.product.price,
      })),
    };

    if (paymentMethod === 1) {
      const checkout = await create(orderData);
      setOrderId(checkout.order._id);
      setIsModalOpen(true);
      for (const id of result.items.map((item) => item._id)) {
        try {
          await deleteItem(id);
        } catch (error) {
          console.error("Lỗi khi xóa cart item:", id, error);
        }
      }
      setAlert({
        open: true,
        type: "warning",
        message: "Thời gian xác nhận có thể mất vài phút!",
      });
    } else {
      await create(orderData);
      setAlert({
        open: true,
        type: "success",
        message: "Đặt hàng thành công!",
      });
      navigate("/checkoutpage");
    }
  };

  const handleConfirmPayment = () => {
    get(userId);
    navigate("/");
  };

  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      <div
        style={{
          flex: 1,
          background: "#fff",
          padding: "20px",
          borderRadius: "8px",
          width: "50%",
        }}
      >
        <AddressForm onChange={setAddressData} />
        <hr style={{ margin: "5% 0%", color: "#c5c5c5ff"}}/>
        <h3 style={{fontSize: "24px"}}>Phương thức thanh toán</h3>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            marginTop: "10px",
          }}
        >
          {/* COD */}
          <label
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px",
              border:
                paymentMethod === 2 ? "2px solid #007bff" : "1px solid #ccc",
              borderRadius: "6px",
              cursor: "pointer",
              background: paymentMethod === 2 ? "#f0f7ff" : "#fff",
            }}
          >
            <input
              type="radio"
              name="payment"
              value="2"
              checked={paymentMethod === 2}
              onChange={(e) => setPaymentMethod(Number(e.target.value))}
              style={{ accentColor: "#007bff" }}
            />
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "30px" }}>📦</span>
              <span style={{ fontSize: "16px" }}>Thanh toán khi nhận hàng</span>
            </div>
          </label>

          {/* QR */}
          <label
            style={{
              display: "flex",
              alignItems: "center",
              padding: "12px",
              border:
                paymentMethod === 1 ? "2px solid #007bff" : "1px solid #ccc",
              borderRadius: "6px",
              cursor: "pointer",
              background: paymentMethod === 1 ? "#f0f7ff" : "#fff",
            }}
          >
            <input
              type="radio"
              name="payment"
              value="1"
              checked={paymentMethod === 1}
              onChange={(e) => setPaymentMethod(Number(e.target.value))}
              style={{ accentColor: "#007bff"}}
            />
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span style={{ fontSize: "30px" }}>💳</span>
              <span style={{ fontSize: "16px" }}>Quét QR để thanh toán</span>
            </div>
          </label>
        </div>
      </div>

      <div className="lg:col-span-1" style={{ width: "50%" }}>
        <Card
          title={
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span style={{ fontSize: "30px" }}>Giỏ hàng</span>
              </div>
            </div>
          }
          className="shadow-md hover:shadow-lg transition-shadow duration-300 sticky"
        >
          {loading && (
            <div className="text-center py-8">
              <Spin size="large" />
              <p className="mt-3 text-gray-500">Đang tải giỏ hàng...</p>
            </div>
          )}

          {error && (
            <Alert
              message="Lỗi khi tải giỏ hàng"
              type="error"
              showIcon
              className="mb-4"
            />
          )}

          {result?.items?.length > 0 ? (
            <div className="space-y-4">
              {result.items.map((item, index) => (
                <div key={item._id}>
                  <div className="flex gap-4 items-center">
                    <div className="flex-shrink-0" style={{width: "20%"}}>
                      <img
                        src={
                          item.product.primary_image?.image_url ||
                          "load image"
                        }
                        alt={item.product.name}
                        className="object-cover rounded-lg"
                        style={{border: "1px solid #c5c5c5ff"}}
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-gray-800 truncate">
                        {item.product.name}
                      </h4>
                      <div className="text-sm text-gray-500 space-y-1 flex justify-between">
                        <p>
                          Giá:{" "}
                          <span className="font-medium text-blue-600">
                            {item.product.price}
                          </span>
                        </p>
                        <p>
                          Số lượng:{" "}
                          <span className="font-medium">{item.quantity}</span>
                        </p>
                        <button>Xóa</button>
                      </div>
                        <p className="font-semibold text-gray-800">
                          Tổng:
                          {(item.quantity * item.product.price).toFixed(2)}
                        </p>
                    </div>
                  </div>
                  {index < result.items.length - 1 && (
                    <Divider className="my-4" />
                  )}
                </div>
              ))}
            </div>
          ) : (
            !loading && (
              <div className="text-center py-8">
                <ShoppingCartOutlined className="text-6xl text-gray-300 mb-4" />
                <p className="text-gray-500 text-lg">Giỏ hàng trống</p>
                <p className="text-gray-400">Thêm sản phẩm để tiếp tục</p>
              </div>
            )
          )}

          {result?.items?.length > 0 && (
            <>
              <Divider />
              <div className="space-y-3">
                <div className="flex justify-between items-center text-lg">
                  <span className="font-semibold text-gray-700">
                    Tổng cộng:
                  </span>
                  <span className="font-bold text-2xl text-blue-600">
                    {formattedTotal}
                  </span>
                </div>

                <Button
                  type="primary"
                  size="large"
                  block
                  onClick={checkoutSubmit}
                  className="bg-blue-500 hover:bg-blue-600 border-blue-500 hover:border-blue-600 h-12 text-lg font-semibold rounded-lg shadow-md hover:shadow-lg transition-all duration-300"
                  loading={loading}
                >
                  Xác nhận thanh toán
                </Button>
              </div>
            </>
          )}
        </Card>
      </div>

      {/* Modal QR Payment */}
      <Modal
        title="Thanh toán bằng mã QR"
        closable={false}
        maskClosable={false}
        keyboard={false}
        open={isModalOpen}
        footer={null}
        style={{ top: 50 }}
      >
        <QRPayment orderId={orderId} totalAmount={totalCartPrice} />
        <Button
          type="primary"
          size="large"
          block
          onClick={handleConfirmPayment}
        >
          Xác nhận đã thanh toán
        </Button>
      </Modal>

      {/* Thông báo */}
      <SubmitAlert
        open={alert.open}
        type={alert.type}
        message={alert.message}
        reset={() => setAlert((prev) => ({ ...prev, open: false }))}
      />
    </div>
  );
}
